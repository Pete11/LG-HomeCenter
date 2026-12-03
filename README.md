# LG Home Center v1.1.7

Settings sidebar navigation fix for the wallpaper gallery.

- Pressing LEFT while a wallpaper card is focused now returns focus to the active tab in the Settings sidebar.
- Pressing RIGHT from the Settings sidebar continues into the settings page using the existing navigation behavior.
- UP, DOWN and RIGHT retain spatial navigation between wallpaper cards; OK applies the focused wallpaper.
- The active TV input label, input picker, wallpaper catalog, slideshow and existing launcher settings from v1.1.6 are preserved.

Publish with `PUBLISH_TO_GITHUB.ps1`, then run the GitHub Actions workflow “Build and publish Homebrew IPK”.

Keep the currently installed version until IPK 1.1.7 is built and verified on the TV.
