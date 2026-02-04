export default (editor) => {
  /**
   * Replay animation on selected element
   * Works by toggling the animation name to force a re-trigger
   */
  editor.Commands.add('swa-replay', {
    run(editor, sender, options = {}) {
      const component = options.component || editor.getSelected();
      if (!component) return;

      const el = component.getEl();
      if (!el) return;

      const attrs = component.get('attributes');
      const animation = attrs['data-swa'];
      if (!animation) return;

      const duration = attrs['data-swa-duration'] || '600';
      const delay = attrs['data-swa-delay'] || '0';
      const easing = attrs['data-swa-easing'] || 'ease-out';

      // 1. Reset state: remove class and disable animation
      el.classList.remove(`sw-${animation}`);
      el.style.animation = 'none';
      el.style.opacity = '1';
      el.style.transform = 'none';

      // 2. Wait for a frame to ensure the reset is painted
      requestAnimationFrame(() => {
        // 3. Force a reflow
        void el.offsetWidth;

        // 4. Re-apply animation
        requestAnimationFrame(() => {
          el.classList.add(`sw-${animation}`);
          el.style.animation = '';
          el.style.animationDuration = `${duration}ms`;
          el.style.animationDelay = `${delay}ms`;
          el.style.animationTimingFunction = easing;
          el.style.animationFillMode = 'both';
        });
      });
    }
  });

  /**
   * Stop animation on selected element (reset to initial state)
   */
  editor.Commands.add('swa-stop', {
    run(editor, sender, options = {}) {
      const component = options.component || editor.getSelected();
      if (!component) return;

      const el = component.getEl();
      if (!el) return;

      // Stop animation
      el.style.animationName = 'none';
      el.style.animationPlayState = 'paused';
    }
  });

  /**
   * Reset animation (play and immediately show final state)
   */
  editor.Commands.add('swa-reset', {
    run(editor, sender, options = {}) {
      const component = options.component || editor.getSelected();
      if (!component) return;

      const el = component.getEl();
      if (!el) return;

      // Force to end state
      el.style.animationName = 'none';
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  });

  /**
   * Clear all animation attributes and classes from the component
   */
  editor.Commands.add('swa-clear', {
    run(editor, sender, options = {}) {
      const component = options.component || editor.getSelected();
      if (!component) return;

      // Remove all data-swa-* attributes
      const attrs = component.getAttributes();
      const newAttrs = { ...attrs };
      let hasChanged = false;

      Object.keys(newAttrs).forEach(key => {
        if (key === 'data-swa' || key.startsWith('data-swa-')) {
          delete newAttrs[key];
          hasChanged = true;
        }
      });

      if (hasChanged) {
        component.setAttributes(newAttrs);
      }

      // Remove all sw-* classes
      const classes = component.getClasses();
      const newClasses = classes.filter(c => !c.startsWith('sw-'));
      if (classes.length !== newClasses.length) {
        component.setClass(newClasses);
      }

      // Reset inline styles that might have been set by replay
      const el = component.getEl();
      if (el) {
        el.style.animation = '';
        el.style.animationDuration = '';
        el.style.animationDelay = '';
        el.style.animationTimingFunction = '';
        el.style.animationFillMode = '';
        el.style.opacity = '';
        el.style.transform = '';
      }
    }
  });
};
