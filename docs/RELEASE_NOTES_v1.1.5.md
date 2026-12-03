# LG Home Center v1.1.5

## Fixes

- Replaced the assumed `com.webos.app.quickinputpicker` launch with a real input selector backed by `com.webos.service.eim/getAllInputStatus`.
- Lists the TV's reported HDMI/AV inputs and provides a Live TV entry.
- Switches sources using `com.webos.applicationManager/launch` with the exact app ID and parameters returned by the input manager.
- Added Magic Remote arrow/OK navigation and BACK-to-close behavior to the input selector.
- Displays a visible error/status message if the Homebrew root bridge or External Input Manager is unavailable.
- Corrected the workflow grep check for the CSS `-webkit-text-stroke` property.

## Notes

The input list is read at runtime from the television. Available inputs and signal state vary by connected devices and TV firmware. Live TV is added as an application entry because the EIM list does not report it as an external input.
