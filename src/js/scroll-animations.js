/**
 * Scroll-triggered reveal animations using IntersectionObserver.
 * Adds '.is-visible' class when elements enter the viewport.
 */
export function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-animate], [data-animate-stagger]');

  if (!animatedElements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  animatedElements.forEach(el => observer.observe(el));
}

/**
 * Sticky nav background on scroll.
 */
export function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const handleScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}
