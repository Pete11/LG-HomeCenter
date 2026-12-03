# LG Home Center v1.1.6

## Active TV input

- The Inputs control in the top bar now displays the active TV source label returned by webOS External Input Manager, for example HDMI 1 or HDMI 2.
- The active source is refreshed at startup, every five seconds, when the app regains focus, and when the input picker is opened.
- Since External Input Manager lists external sources rather than Live TV, the top bar displays Live TV when no external source is marked active.
- Selecting a source updates the top-bar label immediately after the Application Manager accepts the launch request; subsequent EIM refreshes keep it synchronized.

## Wallpaper Magic Remote navigation

- Arrow-key navigation inside the wallpaper gallery now uses the visible grid positions rather than the page's sequential DOM order.
- UP/DOWN move between the nearest cards in adjacent rows; LEFT/RIGHT move between neighboring cards in the same row.
- Added a stronger keyboard focus outline so the selected wallpaper is visible without a pointer.
- OK continues to activate the focused wallpaper card.

## Preserved

- Existing input picker and source switching.
- The full bundled wallpaper collection, slideshow, and settings.
