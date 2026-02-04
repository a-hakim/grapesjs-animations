# GrapesJS Animations

A GrapesJS plugin that integrates [SenangWebs Animations (SWA)](https://github.com/a-hakim/senangwebs-animations) to provide smooth, customizable scroll animations for your components.

![GrapesJS Animations](https://raw.githubusercontent.com/a-hakim/grapesjs-animations/master/preview.png)

---

## Features

- **Traits-Driven**: Configure animations directly from the GrapesJS Traits panel.
- **SWA Compliant**: Uses standard `data-swa-*` attributes for seamless integration.
- **22+ Animations**: Includes Fade, Flip, Zoom, Slide, and Bounce variants.
- **Live Preview**: Instantly preview animations in the editor canvas.
- **Zero-Dependency Export**: Works standalone with the SWA library in production.

---

## Available Animations

### Fade
`fade`, `fade-up`, `fade-down`, `fade-left`, `fade-right`, `fade-up-left`, `fade-up-right`, `fade-down-left`, `fade-down-right`

### Flip
`flip-up`, `flip-down`, `flip-left`, `flip-right`

### Zoom
`zoom-in`, `zoom-out`

### Slide
`slide-up`, `slide-down`, `slide-left`, `slide-right`, `slide-up-left`, `slide-up-right`, `slide-down-left`, `slide-down-right`

### Bounce
`bounce-in`, `bounce-out`

---

## Configuration & Attributes

Settings are stored as declarative data attributes on your components:

| Trait / Attribute | Description | Default |
|-------------------|-------------|---------|
| `data-swa` | Animation type (e.g., `fade-up`) | - |
| `data-swa-duration` | Animation duration in milliseconds | `600` |
| `data-swa-delay` | Delay before starting animation (ms) | `0` |
| `data-swa-offset` | Offset from viewport before trigger (px) | `120` |
| `data-swa-easing` | Easing function (e.g., `ease-out`, `linear`) | `ease-out` |
| `data-swa-anchor-placement` | Trigger anchor point (e.g., `top-bottom`) | `top-bottom` |
| `data-swa-once` | If true, animation only occurs once | `true` |
| `data-swa-mirror` | Repeat animation when scrolling back up | `false` |

---

## Installation

### CDN
```html
<link href="https://unpkg.com/grapesjs/dist/css/grapes.min.css" rel="stylesheet">
<script src="https://unpkg.com/grapesjs"></script>
<script src="https://unpkg.com/grapesjs-animations"></script>
```

### NPM
```sh
npm i grapesjs-animations
```

---

## Usage

### Simple Setup
```js
const editor = grapesjs.init({
  container: '#gjs',
  plugins: ['grapesjs-animations'],
});
```

### Modern Integration
```js
import grapesjs from 'grapesjs';
import plugin from 'grapesjs-animations';

const editor = grapesjs.init({
  container : '#gjs',
  plugins: [plugin],
});
```

---

## Development

1. **Clone the repository**:
   ```sh
   git clone https://github.com/a-hakim/grapesjs-animations.git
   cd grapesjs-animations
   ```

2. **Install dependencies**:
   ```sh
   npm i
   ```

3. **Start dev server**:
   ```sh
   npm start
   ```

4. **Build source**:
   ```sh
   npm run build
   ```

---

## License

MIT
