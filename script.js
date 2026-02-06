/* ============================================
   PACK LEADER DOGS — Interactions & Animations
   ============================================ */

(function () {
  'use strict';

  // --- Navigation scroll behavior ---
  const nav = document.getElementById('nav');

  function handleNavScroll() {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // --- Mobile menu toggle ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', function () {
      const isOpen = navLinks.style.display === 'flex';
      navLinks.style.display = isOpen ? 'none' : 'flex';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(255,255,255,0.98)';
      navLinks.style.backdropFilter = 'blur(20px)';
      navLinks.style.flexDirection = 'column';
      navLinks.style.padding = '2rem';
      navLinks.style.gap = '1.5rem';
      navLinks.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
      navLinks.style.borderRadius = '0 0 16px 16px';

      // Update link colors for mobile menu
      const links = navLinks.querySelectorAll('a');
      links.forEach(function (link) {
        link.style.color = '#0a0a0a';
      });
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 1024) {
          navLinks.style.display = 'none';
        }
      });
    });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = nav.offsetHeight + 20;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // --- Intersection Observer for reveal animations ---
  var revealElements = document.querySelectorAll('.reveal, .stagger-children');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // --- Parallax effect on hero (subtle) ---
  var heroContent = document.querySelector('.hero-content');
  var heroScroll = document.querySelector('.hero-scroll');

  window.addEventListener(
    'scroll',
    function () {
      var scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        var opacity = 1 - scrolled / (window.innerHeight * 0.7);
        var translate = scrolled * 0.3;
        if (heroContent) {
          heroContent.style.transform = 'translateY(' + translate + 'px)';
          heroContent.style.opacity = Math.max(0, opacity);
        }
        if (heroScroll) {
          heroScroll.style.opacity = Math.max(0, 1 - scrolled / 300);
        }
      }
    },
    { passive: true }
  );

  // --- Counter animation for about badge ---
  var badge = document.querySelector('.about-badge-number');
  if (badge) {
    var animated = false;
    var badgeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !animated) {
            animated = true;
            animateCounter(badge, 0, 15, 1500);
            badgeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    badgeObserver.observe(badge);
  }

  function animateCounter(el, start, end, duration) {
    var startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      var current = Math.floor(start + (end - start) * eased);
      el.textContent = current + '+';
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  // --- Service card hover sound-like interaction (visual pulse) ---
  document.querySelectorAll('.service-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
  });

  // --- Preloader (fade out body overlay) ---
  window.addEventListener('load', function () {
    document.body.style.opacity = '1';
    // Trigger hero animations after load
    var heroLabel = document.querySelector('.hero-label');
    var heroHeading = document.querySelector('.hero-content .heading-xl');
    var heroSub = document.querySelector('.hero-content .subheading');
    var heroBtns = document.querySelector('.hero .btn-group');

    var heroEls = [heroLabel, heroHeading, heroSub, heroBtns];
    heroEls.forEach(function (el, i) {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition =
          'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        el.style.transitionDelay = 0.3 + i * 0.15 + 's';

        setTimeout(function () {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 100);
      }
    });
  });
})();
