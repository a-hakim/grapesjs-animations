/**
 * SenangWebs Animations (SWA) Registry
 * Complete list of supported animations organized by category
 * @see https://github.com/a-hakim/senangwebs-animations
 */

const animations = [
    { id: '', label: 'None', category: '' },
    
    // Fade animations
    { id: 'fade', label: 'Fade', category: 'Fade' },
    { id: 'fade-up', label: 'Fade Up', category: 'Fade' },
    { id: 'fade-down', label: 'Fade Down', category: 'Fade' },
    { id: 'fade-left', label: 'Fade Left', category: 'Fade' },
    { id: 'fade-right', label: 'Fade Right', category: 'Fade' },
    { id: 'fade-up-left', label: 'Fade Up Left', category: 'Fade' },
    { id: 'fade-up-right', label: 'Fade Up Right', category: 'Fade' },
    { id: 'fade-down-left', label: 'Fade Down Left', category: 'Fade' },
    { id: 'fade-down-right', label: 'Fade Down Right', category: 'Fade' },
    
    // Flip animations
    { id: 'flip-up', label: 'Flip Up', category: 'Flip' },
    { id: 'flip-down', label: 'Flip Down', category: 'Flip' },
    { id: 'flip-left', label: 'Flip Left', category: 'Flip' },
    { id: 'flip-right', label: 'Flip Right', category: 'Flip' },
    
    // Zoom animations
    { id: 'zoom-in', label: 'Zoom In', category: 'Zoom' },
    { id: 'zoom-out', label: 'Zoom Out', category: 'Zoom' },
    
    // Slide animations
    { id: 'slide-up', label: 'Slide Up', category: 'Slide' },
    { id: 'slide-down', label: 'Slide Down', category: 'Slide' },
    { id: 'slide-left', label: 'Slide Left', category: 'Slide' },
    { id: 'slide-right', label: 'Slide Right', category: 'Slide' },
    { id: 'slide-up-left', label: 'Slide Up Left', category: 'Slide' },
    { id: 'slide-up-right', label: 'Slide Up Right', category: 'Slide' },
    { id: 'slide-down-left', label: 'Slide Down Left', category: 'Slide' },
    { id: 'slide-down-right', label: 'Slide Down Right', category: 'Slide' },
    
    // Bounce animations
    { id: 'bounce-in', label: 'Bounce In', category: 'Bounce' },
    { id: 'bounce-out', label: 'Bounce Out', category: 'Bounce' }
];

/**
 * Anchor placement options for animation triggers
 */
export const anchorPlacements = [
    { id: 'top-bottom', label: 'Top-Bottom (default)' },
    { id: 'top-center', label: 'Top-Center' },
    { id: 'top-top', label: 'Top-Top' },
    { id: 'center-bottom', label: 'Center-Bottom' },
    { id: 'center-center', label: 'Center-Center' },
    { id: 'center-top', label: 'Center-Top' },
    { id: 'bottom-bottom', label: 'Bottom-Bottom' },
    { id: 'bottom-center', label: 'Bottom-Center' },
    { id: 'bottom-top', label: 'Bottom-Top' }
];

/**
 * Easing options for animations
 */
export const easings = [
    { id: 'ease', label: 'Ease' },
    { id: 'ease-in', label: 'Ease In' },
    { id: 'ease-out', label: 'Ease Out' },
    { id: 'ease-in-out', label: 'Ease In Out' },
    { id: 'linear', label: 'Linear' }
];

export default animations;
