import loadTraits from './traits';
import loadCommands from './commands';
import en from './locale/en';

export default (editor, opts = {}) => {
  const options = { ...{
    i18n: {},
    // default options
  },  ...opts };

  // Load Traits
  loadTraits(editor, options);

  // Load Commands
  loadCommands(editor, options);

  // Load i18n files
  editor.I18n && editor.I18n.addMessages({
      en,
      ...options.i18n,
  });

  // Inject SWA CSS into canvas
  editor.on('load', () => {
      const style = document.createElement('style');
      style.id = 'swa-animations-css';
      style.innerHTML = `
/* SenangWebs Animations (SWA) - Canvas Styles */
/* @see https://github.com/a-hakim/senangwebs-animations */

/* Base Animation Settings */
[data-swa] {
  animation-duration: 600ms;
  animation-fill-mode: both;
  animation-timing-function: ease-out;
}

/* ==========================================================================
   FADE ANIMATIONS
   ========================================================================== */

@keyframes sw-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
.sw-fade { animation-name: sw-fade; }

@keyframes sw-fade-up {
  from { opacity: 0; transform: translate3d(0, 40px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-up { animation-name: sw-fade-up; }

@keyframes sw-fade-down {
  from { opacity: 0; transform: translate3d(0, -40px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-down { animation-name: sw-fade-down; }

@keyframes sw-fade-left {
  from { opacity: 0; transform: translate3d(-40px, 0, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-left { animation-name: sw-fade-left; }

@keyframes sw-fade-right {
  from { opacity: 0; transform: translate3d(40px, 0, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-right { animation-name: sw-fade-right; }

@keyframes sw-fade-up-left {
  from { opacity: 0; transform: translate3d(-40px, 40px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-up-left { animation-name: sw-fade-up-left; }

@keyframes sw-fade-up-right {
  from { opacity: 0; transform: translate3d(40px, 40px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-up-right { animation-name: sw-fade-up-right; }

@keyframes sw-fade-down-left {
  from { opacity: 0; transform: translate3d(-40px, -40px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-down-left { animation-name: sw-fade-down-left; }

@keyframes sw-fade-down-right {
  from { opacity: 0; transform: translate3d(40px, -40px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.sw-fade-down-right { animation-name: sw-fade-down-right; }

/* ==========================================================================
   FLIP ANIMATIONS
   ========================================================================== */

@keyframes sw-flip-up {
  from { opacity: 0; transform: perspective(2500px) rotateX(-100deg); }
  to { opacity: 1; transform: perspective(2500px) rotateX(0); }
}
.sw-flip-up { animation-name: sw-flip-up; backface-visibility: hidden; }

@keyframes sw-flip-down {
  from { opacity: 0; transform: perspective(2500px) rotateX(100deg); }
  to { opacity: 1; transform: perspective(2500px) rotateX(0); }
}
.sw-flip-down { animation-name: sw-flip-down; backface-visibility: hidden; }

@keyframes sw-flip-left {
  from { opacity: 0; transform: perspective(2500px) rotateY(100deg); }
  to { opacity: 1; transform: perspective(2500px) rotateY(0); }
}
.sw-flip-left { animation-name: sw-flip-left; backface-visibility: hidden; }

@keyframes sw-flip-right {
  from { opacity: 0; transform: perspective(2500px) rotateY(-100deg); }
  to { opacity: 1; transform: perspective(2500px) rotateY(0); }
}
.sw-flip-right { animation-name: sw-flip-right; backface-visibility: hidden; }

/* ==========================================================================
   ZOOM ANIMATIONS
   ========================================================================== */

@keyframes sw-zoom-in {
  from { opacity: 0; transform: scale3d(0.3, 0.3, 0.3); }
  50% { opacity: 1; }
  to { transform: scale3d(1, 1, 1); }
}
.sw-zoom-in { animation-name: sw-zoom-in; }

@keyframes sw-zoom-out {
  from { opacity: 0; transform: scale3d(1.3, 1.3, 1.3); }
  50% { opacity: 1; }
  to { transform: scale3d(1, 1, 1); }
}
.sw-zoom-out { animation-name: sw-zoom-out; }

/* ==========================================================================
   SLIDE ANIMATIONS
   ========================================================================== */

@keyframes sw-slide-up {
  from { transform: translate3d(0, 100%, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-up { animation-name: sw-slide-up; }

@keyframes sw-slide-down {
  from { transform: translate3d(0, -100%, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-down { animation-name: sw-slide-down; }

@keyframes sw-slide-left {
  from { transform: translate3d(-100%, 0, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-left { animation-name: sw-slide-left; }

@keyframes sw-slide-right {
  from { transform: translate3d(100%, 0, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-right { animation-name: sw-slide-right; }

@keyframes sw-slide-up-left {
  from { transform: translate3d(-100%, 100%, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-up-left { animation-name: sw-slide-up-left; }

@keyframes sw-slide-up-right {
  from { transform: translate3d(100%, 100%, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-up-right { animation-name: sw-slide-up-right; }

@keyframes sw-slide-down-left {
  from { transform: translate3d(-100%, -100%, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-down-left { animation-name: sw-slide-down-left; }

@keyframes sw-slide-down-right {
  from { transform: translate3d(100%, -100%, 0); visibility: visible; }
  to { transform: translate3d(0, 0, 0); }
}
.sw-slide-down-right { animation-name: sw-slide-down-right; }

/* ==========================================================================
   BOUNCE ANIMATIONS
   ========================================================================== */

@keyframes sw-bounce-in {
  from, 20%, 40%, 60%, 80%, to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% { opacity: 0; transform: scale3d(0.3, 0.3, 0.3); }
  20% { transform: scale3d(1.1, 1.1, 1.1); }
  40% { transform: scale3d(0.9, 0.9, 0.9); }
  60% { opacity: 1; transform: scale3d(1.03, 1.03, 1.03); }
  80% { transform: scale3d(0.97, 0.97, 0.97); }
  to { opacity: 1; transform: scale3d(1, 1, 1); }
}
.sw-bounce-in { animation-name: sw-bounce-in; }

@keyframes sw-bounce-out {
  from { opacity: 0; transform: scale3d(1.3, 1.3, 1.3); }
  20% { transform: scale3d(0.9, 0.9, 0.9); }
  50%, 55% { opacity: 1; transform: scale3d(1.1, 1.1, 1.1); }
  to { opacity: 1; transform: scale3d(1, 1, 1); }
}
.sw-bounce-out { animation-name: sw-bounce-out; }
      `;
      
      // Inject into canvas
      const canvasBody = editor.Canvas.getBody();
      if (canvasBody && !canvasBody.querySelector('#swa-animations-css')) {
        canvasBody.appendChild(style);
      }
  });
};