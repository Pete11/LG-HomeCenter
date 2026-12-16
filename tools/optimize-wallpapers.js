#!/usr/bin/env node
/*
 * Shrinks the bundled wallpapers so the IPK is smaller and the TV decodes less pixel data.
 * The launcher UI is laid out at 1920x1080 and the wallpaper sits under a dark shade, so
 * 2560 px wide (1.5x the UI grid) is visually indistinguishable from 4K but ~45% fewer pixels.
 *
 * Rules: never upscale, never overwrite a file with a bigger one, keep file names (so saved
 * settings and the movie catalog keep working), keep aspect ratio.
 *
 * Usage:  npm install --no-save sharp
 *         node tools/optimize-wallpapers.js [--max-width 2560] [--quality 85]
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const arg = (name, fallback) => { const i = process.argv.indexOf('--' + name); return i > 0 ? Number(process.argv[i + 1]) : fallback; };
const MAX_WIDTH = arg('max-width', 2560);
const QUALITY = arg('quality', 85);
const ROOT = path.join(__dirname, '..', 'app', 'assets', 'wallpapers');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'thumbs' ? [] : walk(full);
    return /\.jpe?g$/i.test(entry.name) && !/-thumb\.jpe?g$/i.test(entry.name) ? [full] : [];
  });
}

(async () => {
  let before = 0, after = 0;
  for (const file of walk(ROOT)) {
    const original = fs.readFileSync(file);
    const meta = await sharp(original).metadata();
    let pipeline = sharp(original).rotate();
    if (meta.width > MAX_WIDTH) pipeline = pipeline.resize({ width: MAX_WIDTH, kernel: 'lanczos3' });
    const output = await pipeline.jpeg({ quality: QUALITY, mozjpeg: true, progressive: false, chromaSubsampling: '4:2:0' }).toBuffer();
    before += original.length;
    if (output.length < original.length * 0.9) {
      fs.writeFileSync(file, output); after += output.length;
      console.log('optimized', path.basename(file).slice(0, 48).padEnd(48), (original.length / 1024 | 0) + 'KB ->', (output.length / 1024 | 0) + 'KB');
    } else {
      after += original.length;
    }
  }
  console.log('total', (before / 1e6).toFixed(1) + ' MB ->', (after / 1e6).toFixed(1) + ' MB');
})();
