# LG Home Center 1.2.1 — Neon artwork and pre-rendered reflections

## Test build

This is a parallel test build. The production application ID remains
`com.homecenter.launcher`; `tools/build-side-by-side.js` creates the installable
test package as `com.homecenter.launcher.next` with title `Home Center (Next)`.

## Changes

- Replaced the seven home-screen card assets with the supplied high-resolution
  WebP artwork (Stremio, YouTube, Live Channels, Nuvio, Homebrew Channel,
  Glasshouse, Apps).
- Kept the original 16:9 card layout and existing navigation/actions.
- Generated all seven mirrored reflection WebPs before installation. Blur
  bands, alpha fade, brightness and saturation are baked into the files.
- Removed the legacy CSS saturation/contrast treatment from the final artwork
  render so the supplied colors are preserved.
- Kept the 1.2.0 performance changes for wallpaper optimization, minute-based
  clock updates, reduced pointer timer resets, wallpaper decode-before-swap,
  and visibility-aware timers.

## Runtime performance

The TV loads the final artwork and reflection files as static images. It does
not create canvases or perform reflection blur/fade processing at launcher
startup. The small canvas used by the app-library icon-color helper remains
unrelated to dock reflections.

## Validation

GitHub Actions validates all seven artwork WebPs and all seven reflection
WebPs, then builds a parallel `Home Center (Next)` IPK artifact for installation
alongside the stable 1.1.30 application. A successful CI build is not a
substitute for visual and functional testing on the LG C2.
