/**
 * Initialize infinite marquee carousels.
 * Clones the track content to create a seamless loop.
 */
export function initMarquees() {
  document.querySelectorAll('.marquee').forEach(marquee => {
    const track = marquee.querySelector('.marquee__track');
    if (!track) return;

    // Clone children for seamless infinite scroll
    const children = Array.from(track.children);
    children.forEach(child => {
      const clone = child.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    // Set speed from data attribute
    const speed = marquee.dataset.speed || 35;
    track.style.setProperty('--marquee-duration', `${speed}s`);
  });
}

/**
 * Initialize navigable carousels with prev/next buttons.
 * Uses native CSS scroll-snap for smooth behavior.
 */
export function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel__track');
    const prevBtn = carousel.querySelector('.carousel__prev');
    const nextBtn = carousel.querySelector('.carousel__next');

    if (!track) return;

    const getSlideWidth = () => {
      const slide = track.querySelector('.carousel__slide');
      if (!slide) return 300;
      return slide.offsetWidth + parseInt(getComputedStyle(track).gap || '0');
    };

    nextBtn?.addEventListener('click', () => {
      track.scrollBy({ left: getSlideWidth(), behavior: 'smooth' });
    });

    prevBtn?.addEventListener('click', () => {
      track.scrollBy({ left: -getSlideWidth(), behavior: 'smooth' });
    });
  });
}
