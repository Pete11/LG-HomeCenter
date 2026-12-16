#!/usr/bin/env node
/*
 * Builds a SECOND, independent copy of Home Center that installs next to the one you already use:
 *   id    com.homecenter.launcher.next   (your current com.homecenter.launcher is untouched)
 *   title Home Center (Next)
 * Settings are stored per app id, so the test copy starts clean and cannot overwrite your current setup.
 * It still appears in Home Chooser, so you can switch between both and go back at any time.
 *
 * Prerequisites: run build-ipk.ps1 once (it downloads the official webOSTV.js) and have `ares-package` installed.
 * Usage: node tools/build-side-by-side.js
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const appDir = path.join(root, 'app');
const libraryFile = path.join(appDir, 'webOSTVjs-1.2.13', 'webOSTV.js');
if (!fs.existsSync(libraryFile)) {
  console.error('webOSTV.js is missing. Run build-ipk.ps1 once (it downloads the official LG library), then retry.');
  process.exit(1);
}
const work = path.join(root, 'dist', 'side-by-side-app');
fs.rmSync(work, { recursive: true, force: true });
fs.cpSync(appDir, work, { recursive: true });
const infoPath = path.join(work, 'appinfo.json');
const info = JSON.parse(fs.readFileSync(infoPath, 'utf8'));
info.id = 'com.homecenter.launcher.next';
info.title = 'Home Center (Next)';
fs.writeFileSync(infoPath, JSON.stringify(info, null, 2) + '\n');
const out = path.join(root, 'dist');
const result = spawnSync('ares-package', [work, '-o', out], { stdio: 'inherit', shell: true });
if (result.status !== 0) process.exit(result.status || 1);
console.log('\nDone: install dist/' + info.id + '_' + info.version + '_all.ipk next to your current version.');
