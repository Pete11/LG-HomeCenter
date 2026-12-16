# LG Home Center v1.2.0

Complete source project for the LG webOS Home Center launcher.

## Changes in v1.2.0
- Pre-rendered dock reflections (no canvas work at launch), smaller wallpapers (IPK about 15.8 MB), once-per-minute clock, throttled idle timer, fixed first-start wallpaper bug. See `docs/RELEASE_NOTES_v1.2.0.md`.

## Tools (optional, Node.js)
- `node tools/build-reflections.js` - regenerates reflections after a dock SVG changes (needs `playwright` and `sharp`).
- `node tools/optimize-wallpapers.js` - resizes bundled wallpapers (needs `sharp`).
- `node tools/build-side-by-side.js` - builds a separate `.next` app that installs next to the current one.

Run `PUBLISH_TO_GITHUB.ps1` from Windows PowerShell to publish to GitHub.
