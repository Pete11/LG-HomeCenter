#!/usr/bin/env node
/*
 * Pre-renders mirrored, progressively blurred and faded reflections from the
 * seven final WebP card artworks into app/assets/dock/reflections/*.webp.
 *
 * The TV only loads static WebP files. No reflection canvas, blur bands, or
 * alpha-mask calculations run on the TV at launch.
 *
 * Usage:
 *   npm install --no-save playwright sharp
 *   npx playwright install chromium
 *   node tools/build-reflections.js
 *
 * Before rebuilding after artwork changes, run:
 *   node tools/prepare-dock-artwork.js --artwork-only
 * Then run this generator and finish with:
 *   node tools/prepare-dock-artwork.js --reflections-only
 * This keeps the outside of both cards and reflections transparent.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const sharp = require('sharp');

const DOCK_DIR = path.join(__dirname, '..', 'app', 'assets', 'dock');
const ART_DIR = path.join(DOCK_DIR, 'artwork');
const OUT_DIR = path.join(DOCK_DIR, 'reflections');
const NAMES = ['stremio', 'youtube', 'live-channels', 'nuvio', 'homebrew', 'glasshouse', 'apps'];
const OUT_W = 640, OUT_H = 360;
const BLUR_BANDS = [.0625,.125,.1875,.25,.3125,.375,.4375,.50,.5625,.625,.6875,.75,.8125,.875,.9375,1]
  .map((end, i) => ({ end, blur: [.10,.32,.65,1.10,1.75,2.60,3.80,5.20,7.00,9.00,11.50,14.50,17.80,21.30,25.00,28.50][i] }));
const FADE = [[0,.68],[.08,.46],[.20,.25],[.36,.12],[.54,.05],[.72,.015],[.88,.002],[1,0]];

async function main() {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const name of NAMES) {
    const sourcePath = path.join(ART_DIR, name + '.webp');
    if (!fs.existsSync(sourcePath)) throw new Error('Missing card artwork: ' + sourcePath);
    const bytes = fs.readFileSync(sourcePath);
    const dataUrl = 'data:image/webp;base64,' + bytes.toString('base64');
    const png = await page.evaluate(async ({ dataUrl, bands, fade, bake }) => {
      const img = new Image();
      img.src = dataUrl;
      await img.decode();
      const width = 960, height = 540;
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      const context = canvas.getContext('2d');
      const mirrored = document.createElement('canvas'); mirrored.width = width; mirrored.height = height;
      const mc = mirrored.getContext('2d');
      mc.translate(0, height); mc.scale(1, -1); mc.drawImage(img, 0, 0, width, height);
      let start = 0;
      for (const band of bands) {
        const y0 = Math.floor(start * height), y1 = Math.ceil(band.end * height);
        context.save(); context.beginPath(); context.rect(0, y0, width, Math.max(1, y1 - y0)); context.clip();
        context.filter = 'blur(' + band.blur + 'px)';
        context.drawImage(mirrored, 0, 0, width, height);
        context.restore(); start = band.end;
      }
      context.filter = 'none';
      context.globalCompositeOperation = 'destination-in';
      const g = context.createLinearGradient(0, 0, 0, height);
      fade.forEach(([stop, a]) => g.addColorStop(stop, 'rgba(255,255,255,' + a + ')'));
      context.fillStyle = g; context.fillRect(0, 0, width, height);
      const finalCanvas = document.createElement('canvas'); finalCanvas.width = width; finalCanvas.height = height;
      const fc = finalCanvas.getContext('2d');
      fc.filter = 'blur(' + bake.blur + 'px) brightness(' + bake.brightness + ') saturate(' + bake.saturate + ')';
      fc.drawImage(canvas, 0, 0);
      return finalCanvas.toDataURL('image/png').split(',')[1];
    }, { dataUrl, bands: BLUR_BANDS, fade: FADE, bake: { blur: (1.1 * 960 / 252.5).toFixed(2), brightness: 0.78, saturate: 1.12 } });
    const out = path.join(OUT_DIR, name + '.webp');
    await sharp(Buffer.from(png, 'base64')).resize(OUT_W, OUT_H, { kernel: 'lanczos3' })
      .webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(out);
    console.log(name + '.webp', fs.statSync(out).size + ' bytes');
  }
  await browser.close();
}
main().catch(error => { console.error(error); process.exit(1); });
