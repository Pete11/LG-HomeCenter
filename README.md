# LG Home Center v1.1.11

Complete source project for the LG webOS Home Center launcher.

## Changes in v1.1.11
- Reduced always-on glass blur and overlay blur for lower rendering cost on webOS TV.
- Kept card shadows static and removed expensive shadow/filter transitions during Magic Remote navigation.
- Cached date/time formatters.
- Reduced TV input polling to 15 seconds and network polling to 60 seconds.
- Avoided overlapping network service requests.
- Paused background refreshes and slideshow timers while the app is hidden, then refreshed state on return.
- Preserved the current design, 37-wallpaper library, input picker and remote navigation.

Keep the currently installed version until IPK 1.1.11 is built and verified on the TV.

Run `PUBLISH_TO_GITHUB.ps1` from Windows PowerShell to sync the project with the local Git repository and publish it to GitHub.
