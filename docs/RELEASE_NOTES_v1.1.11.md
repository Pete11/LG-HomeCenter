# LG Home Center 1.1.11 — Performance Optimization

- Reduced the dock glass blur default to 10 px and capped the saved setting at 12 px so older 16–24 px values do not force expensive full-area blur.
- Reduced continuously visible top-control blur and modal/menu backdrop blur while retaining the glass appearance.
- Removed animated card shadow and filter changes from Magic Remote focus transitions. Card shadows remain visible; focus is indicated by a separate outline and a short transform/border transition.
- Cached date/time formatters instead of constructing `Intl.DateTimeFormat` objects every second.
- Reduced External Input Manager polling from every 5 seconds to every 15 seconds and network-status polling from every 30 seconds to every 60 seconds.
- Prevented overlapping network-status service requests.
- Paused clock, weather refresh, slideshow and system-status polling while the app document is hidden; refreshed state when it becomes visible again.
- Preserved the current launcher layout, wallpaper collection, card shadows, inputs, and Magic Remote navigation.

This release is a performance-oriented source update. Actual frame-rate and input-latency improvements must be confirmed on the target LG TV after installing the built IPK.
