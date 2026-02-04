# Agent.md

## Project Overview
**GrapesJS Animations** is a plugin for [GrapesJS](https://grapesjs.com/) that integrates [SenangWebs Animations (SWA)](https://github.com/a-hakim/senangwebs-animations). It allows users to declaratively apply and configure scroll animations on components via the GrapesJS Traits panel.

## Tech Stack
- **Core**: JavaScript (ES6+), CSS3
- **Framework**: GrapesJS
- **Tooling**: `grapesjs-cli` (Rollup-based)
- **Animation System**: SenangWebs Animations (SWA)

## Project Structure
- `src/` - Source code
  - `index.js` - Plugin entry point and CSS injection logic
  - `traits.js` - Animation traits definition and attribute syncing
  - `commands.js` - Custom GrapesJS commands (replay, stop, reset)
  - `animations.js` - Centralized animation registry and options
  - `blocks.js` - Custom blocks (if any)
  - `locale/` - Internationalization files
- `dist/` - Compiled plugin (generated)
- `plan.md` - Technical implementation plan and specification

## Operational Rules
- **Standard**: Always follow the [SenangWebs Animations (SWA)](https://github.com/a-hakim/senangwebs-animations) specification.
- **Attributes**: Use the `data-swa-*` prefix for all animation-related attributes.
- **Classes**: Use the `sw-*` prefix for animation classes (e.g., `sw-fade-up`).
- **Traits**: Ensure traits are dynamically added to components upon selection if not already present.
- **Preview**: Maintain an in-editor preview mechanism using CSS keyframes injected into the canvas.
- **Zero-Dependency Export**: Exported HTML must contain all necessary data attributes and classes to work with SWA standalone.

## Common Commands
- `npm start` - Start the development server with live reload.
- `npm run build` - Build the plugin for production.
- `npm version patch` - Bump version and tag (via `npm run bump`).

## Key Workflows
### Adding a New Animation
1.  Add the animation ID and label to `src/animations.js`.
2.  Add the corresponding CSS keyframes and utility class to the `style.innerHTML` string in `src/index.js`.
3.  Update labels if necessary in `src/locale/en.js`.

### Modifying Traits
1.  Update the trait definition in `src/traits.js`.
2.  Ensure the `updateAnimation` helper in `src/traits.js` correctly handles the new/modified attribute.
3.  If a preview change is required, update the corresponding command in `src/commands.js`.
