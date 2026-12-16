#!/usr/bin/env node
/*
 * Removes only the near-black pixels connected to the outside of each supplied
 * dock image. The dark OLED panel inside the neon outline is therefore kept.
 * This produces a real alpha channel: cards remain rounded on light wallpapers,
 * and no rectangular black image canvas is visible.
 *
 * Usage:
 *   node tools/prepare-dock-artwork.js
 *   node tools/prepare-dock-artwork.js --artwork-only
 *   node tools/prepare-dock-artwork.js --reflections-only
 *
 * Requires the same `sharp` dependency used by build-reflections.js.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..', 'app', 'assets', 'dock');
const ART_DIR = path.join(ROOT, 'artwork');
const REFLECTION_DIR = path.join(ROOT, 'reflections');
const NAMES = ['stremio', 'youtube', 'live-channels', 'nuvio', 'homebrew', 'glasshouse', 'apps'];
const BLACK_THRESHOLD = 24;

function isOutsideBlack(data, pixel) {
  const i = pixel * 4;
  return data[i + 3] > 0 && Math.max(data[i], data[i + 1], data[i + 2]) <= BLACK_THRESHOLD;
}

function floodFillExterior(data, width, height, file) {
  const total = width * height;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const add = (pixel) => {
    if (!visited[pixel] && isOutsideBlack(data, pixel)) {
      visited[pixel] = 1;
      queue[tail++] = pixel;
    }
  };

  // Seed the flood fill from every edge. Eight-way adjacency also closes
  // tiny diagonal gaps created by WebP compression at rounded corners.
  for (let x = 0; x < width; x++) {
    add(x);
    add((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    add(y * width);
    add(y * width + width - 1);
  }

  while (head < tail) {
    const pixel = queue[head++];
    const x = pixel % width;
    const y = (pixel / width) | 0;
    for (let dy = -1; dy <= 1; dy++) {
      const ny = y + dy;
      if (ny < 0 || ny >= height) continue;
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = x + dx;
        if (nx < 0 || nx >= width) continue;
        add(ny * width + nx);
      }
    }
  }

  if (tail === 0) {
    console.log(path.basename(file) + ': already transparent or no outside black found');
    return 0;
  }

  for (let q = 0; q < tail; q++) {
    const i = queue[q] * 4;
    data[i] = 0;
    data[i + 1] = 0;
    data[i + 2] = 0;
    data[i + 3] = 0;
  }
  return tail;
}

async function processFile(file) {
  if (!fs.existsSync(file)) throw new Error('Missing dock asset: ' + file);
  const decoded = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data, info } = decoded;
  const removed = floodFillExterior(data, info.width, info.height, file);
  const temp = file + '.alpha-tmp.webp';
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(temp);
  fs.renameSync(temp, file);
  console.log(`${path.relative(ROOT, file)}: ${info.width}x${info.height}, cleared ${removed.toLocaleString()} exterior pixels`);
}

async function main() {
  const artworkOnly = process.argv.includes('--artwork-only');
  const reflectionsOnly = process.argv.includes('--reflections-only');
  if (!reflectionsOnly) {
    for (const name of NAMES) await processFile(path.join(ART_DIR, name + '.webp'));
  }
  if (!artworkOnly) {
    for (const name of NAMES) await processFile(path.join(REFLECTION_DIR, name + '.webp'));
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
