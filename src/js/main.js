import '../css/main.css';
import { initVideoPlayer } from './video-player.js';
import { initMarquees, initCarousels } from './carousel.js';
import { initScrollAnimations, initNavScroll } from './scroll-animations.js';
import { initSmoothScroll } from './smooth-scroll.js';
import { initOutletsGrid } from './outlets-grid.js';

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initVideoPlayer();
  initMarquees();
  initCarousels();
  initScrollAnimations();
  initNavScroll();
  initSmoothScroll();
  initOutletsGrid();
});
