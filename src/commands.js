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

      // Get current animation values from attributes
      const attrs = component.get('attributes');
      const duration = attrs['data-swa-duration'] || '600';
      const delay = attrs['data-swa-delay'] || '0';
      const easing = attrs['data-swa-easing'] || 'ease-out';

      // Apply inline styles for preview
      el.style.animationDuration = `${duration}ms`;
      el.style.animationDelay = `${delay}ms`;
      el.style.animationTimingFunction = easing;

      // Reset animation by toggling animation-name
      el.style.animationName = 'none';
      
      // Force reflow
      void el.offsetWidth;
      
      // Allow CSS to take over again
      el.style.animationName = '';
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
};
