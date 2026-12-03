# LG Home Center v1.1.6

Active TV input and wallpaper Magic Remote navigation update.

- The top Inputs control now displays the active source label, such as HDMI 1, HDMI 2, HDMI 3, HDMI 4 or Live TV.
- Active source status is refreshed on startup, every five seconds, and when the app regains focus.
- The wallpaper gallery now uses two-dimensional directional navigation based on the actual card positions, so UP/DOWN moves between grid rows instead of following DOM order.
- Wallpaper keyboard focus is more visible. OK selects the focused wallpaper; pointer selection remains available.
- Existing input switching, wallpaper catalog, slideshow and launcher settings are preserved.

Publish with `PUBLISH_TO_GITHUB.ps1`, then run the GitHub Actions workflow “Build and publish Homebrew IPK”.

Keep the currently installed version until IPK 1.1.6 is built and verified on the TV.
