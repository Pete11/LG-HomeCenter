# LG Home Center 1.2.5 — experimental video wallpaper

## Design

- Video wallpaper is optional and disabled by default.
- Only one MP4 clip is stored at a time.
- Import limits: 30 seconds, 1920 × 1080 maximum, 30 MB maximum, landscape orientation.
- Recommended source: H.264/AVC video in an MP4 container, encoded at 24 or 30 fps.
- Playback is muted and loops continuously.
- The HTML video element has no source until the feature is enabled. No video is decoded while the option is off.
- Playback is paused while Settings, Forecast, App Library, TV Inputs or the screensaver is visible, and while the application is in the background.
- The existing static wallpaper remains the fallback.
- The image wallpaper slideshow is suspended while video wallpaper is enabled.

## Performance note

LG's webOS TV 25 specification lists H.264 1920 × 1080 playback up to 60p for all models. This media-format support does not guarantee that simultaneous video composition and launcher animation will be smooth on every TV. The option therefore remains experimental and must be tested on the target LG C2. Disable it immediately if navigation, clock/weather updates or animations become less responsive.

## Application identity

- Application ID: `com.homecenter.launcher`
- Version: `1.2.5`
- Installing the IPK updates the existing Home Center app.
