# LG Home Center 1.2.2 — transparent rounded neon cards

## Changes

- Removed the rectangular black canvas outside the seven rounded neon card silhouettes.
- Preserved the dark OLED-colored panel inside each card. The preparation step removes only near-black pixels connected to the image's outside edges, rather than applying a global black color key.
- Applied the same exterior transparency to all seven pre-rendered reflections, preventing black rectangular reflection corners on light wallpapers.
- Kept the original 16:9 layout, card order, artwork colors, shortcut actions, Magic Remote navigation and all existing launcher features.
- Kept the pre-rendered reflection approach; no reflection generation or blur processing is performed on the TV.

## Build-time asset preparation

When replacing any dock artwork, run:

```bash
node tools/prepare-dock-artwork.js --artwork-only
node tools/build-reflections.js
node tools/prepare-dock-artwork.js --reflections-only
```

The scripts use `sharp`; the reflection generator also uses Playwright and Chromium. The output files are static WebP images with alpha transparency and are loaded directly by webOS at runtime.

## Application identity

- Application ID: `com.homecenter.launcher`
- Version: `1.2.2`
- Installing the 1.2.2 IPK updates/replaces the existing 1.2.1/1.1.30 installation rather than installing a second launcher.

## Validation

GitHub Actions validates the source and packages the IPK. Visual confirmation is still required on the LG C2, including both dark and light wallpapers.
