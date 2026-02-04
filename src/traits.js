import animations, { anchorPlacements, easings } from './animations';

export default (editor) => {
  // Helper to get animation options for the select trait
  const animationOptions = animations.map(a => ({ id: a.id, name: a.label }));
  const anchorOptions = anchorPlacements.map(a => ({ id: a.id, name: a.label }));
  const easingOptions = easings.map(e => ({ id: e.id, name: e.label }));

  // Helper to sync classes and attributes
  let timeout;
  const updateAnimation = (component) => {
    if (timeout) clearTimeout(timeout);
    
    timeout = setTimeout(() => {
      const attrs = component.get('attributes');
      const anim = attrs['data-swa'];
      
      // Remove all existing sw-* animation classes
      const classes = component.getClasses();
      const newClasses = classes.filter(c => !c.startsWith('sw-'));
      
      if (anim) {
        newClasses.push(`sw-${anim}`);
      }
      
      component.setClass(newClasses);
      
      // Trigger replay
      editor.runCommand('swa-replay', { component });
    }, 50); // Small debounce to catch multiple attribute changes
  };

  // Custom buttons trait type for replay and clear
  editor.TraitManager.addType('swa-buttons', {
    noLabel: true,
    createInput() {
      const el = document.createElement('div');
      el.style.display = 'flex';
      el.style.gap = '5px';
      el.style.marginBottom = '10px';

      const btnReplay = document.createElement('button');
      btnReplay.innerHTML = 'Replay';
      btnReplay.className = 'gjs-btn-prim';
      btnReplay.style.width = '100%';
      btnReplay.style.flex = '1';
      btnReplay.style.cursor = 'pointer';
      btnReplay.addEventListener('click', () => editor.runCommand('swa-replay'));

      const btnClear = document.createElement('button');
      btnClear.innerHTML = 'Clear';
      btnClear.className = 'gjs-btn-prim'; // Or maybe a different class if available
      btnClear.style.width = '100%';
      btnClear.style.flex = '1';
      btnClear.style.cursor = 'pointer';
      btnClear.style.backgroundColor = '#d9534f'; // red-ish to indicate destructive/clear action
      btnClear.addEventListener('click', () => editor.runCommand('swa-clear'));

      el.appendChild(btnReplay);
      el.appendChild(btnClear);
      return el;
    }
  });

  // Add traits to selected components
  editor.on('component:selected', (model) => {
    const currentTraits = model.get('traits');
    // Check if we already have the Animation trait
    if (currentTraits.where({ name: 'data-swa' }).length) return;

    const animationCategory = { id: 'animation', label: 'Animation', open: false };

    model.get('traits').add([
      // Animation Selection
      {
        type: 'select',
        label: 'Animation',
        name: 'data-swa',
        options: animationOptions,
        category: animationCategory,
      },
      // Duration
      {
        type: 'number',
        label: 'Duration (ms)',
        name: 'data-swa-duration',
        placeholder: '600',
        min: 0,
        category: animationCategory,
      },
      // Delay
      {
        type: 'number',
        label: 'Delay (ms)',
        name: 'data-swa-delay',
        placeholder: '0',
        min: 0,
        category: animationCategory,
      },
      // Offset
      {
        type: 'number',
        label: 'Offset (px)',
        name: 'data-swa-offset',
        placeholder: '120',
        min: 0,
        category: animationCategory,
      },
      // Easing
      {
        type: 'select',
        label: 'Easing',
        name: 'data-swa-easing',
        options: easingOptions,
        category: animationCategory,
      },
      // Anchor Placement
      {
        type: 'select',
        label: 'Anchor',
        name: 'data-swa-anchor-placement',
        options: anchorOptions,
        category: animationCategory,
      },
      // Once
      {
        type: 'checkbox',
        label: 'Play Once',
        name: 'data-swa-once',
        valueTrue: 'true',
        valueFalse: 'false',
        category: animationCategory,
      },
      // Mirror
      {
        type: 'checkbox',
        label: 'Mirror',
        name: 'data-swa-mirror',
        valueTrue: 'true',
        valueFalse: 'false',
        category: animationCategory,
      },
      // Replay & Clear Buttons
      {
        type: 'swa-buttons',
        category: animationCategory,
      }
    ]);
  });
  
  // Handle attribute changes
  editor.on('component:update:attributes', (model) => {
    const changed = model.changed.attributes;
    if (changed && (
      'data-swa' in changed || 
      'data-swa-duration' in changed || 
      'data-swa-delay' in changed ||
      'data-swa-offset' in changed ||
      'data-swa-easing' in changed
    )) {
      updateAnimation(model);
    }
  });
};
