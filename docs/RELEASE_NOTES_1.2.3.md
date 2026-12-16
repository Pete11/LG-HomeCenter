# LG Home Center 1.2.3 — smoother dock focus

## Changes

- Increased the dock-card focus transition from the previous short transition to 245 ms using an eased cubic-bezier curve, so the outgoing and incoming cards animate more fluidly when navigating with the Magic Remote.
- Increased the selected card's vertical lift to 8 px (from 2 px) for a clearer, more noticeable focus state.
- Preserved the in-card focus outline, the original 16:9 neon artwork, and the pre-rendered reflection behavior.
- No application logic or existing launcher functionality was changed.

## Application identity

- Application ID: `com.homecenter.launcher`
- Version: `1.2.3`
- Installing the 1.2.3 IPK updates the existing Home Center installation.

## Validation

GitHub Actions validates the source and packages the IPK. Visual confirmation is recommended on the LG C2 while navigating quickly in both directions with the Magic Remote.
