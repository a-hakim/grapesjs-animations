import animations, { anchorPlacements, easings } from './animations';

export default (editor) => {
  // Helper to get animation options for the select trait
  const animationOptions = animations.map(a => ({ id: a.id, name: a.label }));
  const anchorOptions = anchorPlacements.map(a => ({ id: a.id, name: a.label }));
  const easingOptions = easings.map(e => ({ id: e.id, name: e.label }));

  // Helper to sync classes and attributes
  const updateAnimation = (component) => {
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
  };

  // Custom button trait type for replay
  editor.TraitManager.addType('swa-button', {
    noLabel: true,
    createInput({ trait }) {
      const el = document.createElement('button');
      el.textContent = trait.get('text') || trait.get('label');
      el.className = 'gjs-btn gjs-btn-prim';
      el.style.width = '100%';
      el.style.marginBottom = '10px';
      el.addEventListener('click', () => {
        const command = trait.get('command');
        if (command) editor.runCommand(command);
      });
      return el;
    }
  });

  // Add traits to selected components
  editor.on('component:selected', (model) => {
    const currentTraits = model.get('traits');
    // Check if we already have the Animation trait
    if (currentTraits.where({ name: 'data-swa' }).length) return;

    model.get('traits').add([
      // Animation Selection
      {
        type: 'select',
        label: 'Animation',
        name: 'data-swa',
        options: animationOptions,
        category: 'Animation',
      },
      // Duration
      {
        type: 'number',
        label: 'Duration (ms)',
        name: 'data-swa-duration',
        placeholder: '600',
        min: 0,
        category: 'Animation',
      },
      // Delay
      {
        type: 'number',
        label: 'Delay (ms)',
        name: 'data-swa-delay',
        placeholder: '0',
        min: 0,
        category: 'Animation',
      },
      // Offset
      {
        type: 'number',
        label: 'Offset (px)',
        name: 'data-swa-offset',
        placeholder: '120',
        min: 0,
        category: 'Animation',
      },
      // Easing
      {
        type: 'select',
        label: 'Easing',
        name: 'data-swa-easing',
        options: easingOptions,
        category: 'Animation',
      },
      // Anchor Placement
      {
        type: 'select',
        label: 'Anchor',
        name: 'data-swa-anchor-placement',
        options: anchorOptions,
        category: 'Animation',
      },
      // Once
      {
        type: 'checkbox',
        label: 'Play Once',
        name: 'data-swa-once',
        valueTrue: 'true',
        valueFalse: 'false',
        category: 'Animation',
      },
      // Mirror
      {
        type: 'checkbox',
        label: 'Mirror',
        name: 'data-swa-mirror',
        valueTrue: 'true',
        valueFalse: 'false',
        category: 'Animation',
      },
      // Replay Button
      {
        type: 'swa-button',
        label: 'Replay Animation',
        text: 'Replay',
        command: 'swa-replay',
        category: 'Animation',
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
