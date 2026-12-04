# LG Home Center 1.1.10

## Card-level floating depth
- Removed text shadows and drop shadows from category/app symbols, image icons, and labels inside dock cards.
- Applied layered cast shadows directly to `.category-tile` and `.app-tile`.
- Kept the selection rim separate from the cast shadow.
- Let card shadows extend outside the glass panel while retaining rounded panel pseudo-elements.
- Retained separate dark-glass and light-glass shadow values.

No app-launch, wallpaper, input-detection, or directional-navigation behavior was changed in this release.
