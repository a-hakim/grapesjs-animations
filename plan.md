# GrapesJS × SenangWebs Animations

## Traits-Based Plugin Implementation Plan

---

## Objective

Develop a GrapesJS plugin that integrates **senangwebs-animations** (https://github.com/a-hakim/senangwebs-animations) using the **Traits panel** as the primary control surface, enabling users to declaratively apply and configure animations on components with live preview and clean export output.

---

## Core Design Principles

* Traits-driven configuration (component-centric)
* Declarative animation via classes + data attributes
* No inline styles or per-component JS
* Editor preview matches production output
* Clean, framework-agnostic HTML export

---

## Component Animation Model

### Stored on Component

Animation settings are stored as **attributes** on the component model (SWA-compliant):

* `data-swa` — animation name
* `data-swa-duration` — duration in ms
* `data-swa-delay` — delay in ms
* `data-swa-offset` — offset in px from viewport
* `data-swa-easing` — easing function
* `data-swa-once` — boolean, play once
* `data-swa-mirror` — boolean, mirror on scroll back
* `data-swa-anchor-placement` — anchor point for trigger

### Generated Classes

Each animated component automatically receives:

* `sw-{animation-name}` (e.g., `sw-fade-up`)

Previous animation classes must be removed before applying a new one.

---

## Traits Definition

### Trait Set (Injected Dynamically)

Traits are added to **all selectable components**.

#### Animation Traits

1. **Animation**
   * Type: `select`
   * Values populated from animation registry (22 animations)
   * Empty value = no animation

2. **Duration**
   * Type: `number`
   * Unit: `ms`
   * Default: `600`

3. **Delay**
   * Type: `number`
   * Unit: `ms`
   * Default: `0`

4. **Offset**
   * Type: `number`
   * Unit: `px`
   * Default: `120`

5. **Easing**
   * Type: `select`
   * Options: `ease`, `ease-in`, `ease-out`, `ease-in-out`, `linear`

6. **Anchor Placement**
   * Type: `select`
   * Options: `top-bottom`, `top-center`, `top-top`, `center-bottom`, `center-center`, `center-top`, `bottom-bottom`, `bottom-center`, `bottom-top`

7. **Play Once**
   * Type: `checkbox`
   * Default: `true`

8. **Mirror**
   * Type: `checkbox`
   * Default: `false`

---

## Animation Registry

Centralized registry defining available animations:

### Fade (9)
`fade`, `fade-up`, `fade-down`, `fade-left`, `fade-right`, `fade-up-left`, `fade-up-right`, `fade-down-left`, `fade-down-right`

### Flip (4)
`flip-up`, `flip-down`, `flip-left`, `flip-right`

### Zoom (2)
`zoom-in`, `zoom-out`

### Slide (8)
`slide-up`, `slide-down`, `slide-left`, `slide-right`, `slide-up-left`, `slide-up-right`, `slide-down-left`, `slide-down-right`

### Bounce (2)
`bounce-in`, `bounce-out`

---

## GrapesJS Commands

* `swa-replay` — Replays animation on currently selected component
* `swa-stop` — Stops animation (reset to initial state)
* `swa-reset` — Reset animation (show final state)

---

## Export Output

```html
<div 
  data-swa="fade-up" 
  data-swa-duration="800" 
  data-swa-delay="200"
  data-swa-offset="150"
  data-swa-easing="ease-in-out"
  data-swa-once="true"
  class="sw-fade-up"
>
  Content
</div>
```

---

## Non-Goals

* No timeline editor
* No keyframe generation
* No per-component JS injection
* No runtime dependency on GrapesJS
* No group animations (future enhancement)

---

## Success Criteria

* Animations preview instantly in editor
* Trait changes are reversible (undo/redo)
* Exported markup is clean and portable
* Animations work identically outside GrapesJS