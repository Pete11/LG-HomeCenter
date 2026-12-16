# LG Home Center 1.2.4 — personal wallpaper import

## Changes

- Restored the personal wallpaper tools in Settings > General.
- Added a visible multi-file import action, import progress/status, image gallery, refresh control and clear-library action.
- Reused the existing image validation and IndexedDB storage code; imported images remain in the app's local library after the USB drive is removed, provided app data is retained.
- Imported images can be applied individually or selected as the Personal / All source for the wallpaper slideshow.
- The file picker is provided by webOS. USB visibility depends on the installed TV firmware and must be confirmed on the device.

## Application identity

- Application ID: `com.homecenter.launcher`
- Version: `1.2.4`
- Installing the 1.2.4 IPK updates the existing Home Center installation.

## Validation

GitHub Actions validates the app source and creates the IPK. On the LG C2, test the Import images button and confirm the file picker can browse the USB drive before importing the 37 JPG files.
