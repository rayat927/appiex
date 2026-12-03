/* Appiex Universal Smooth Scroll & GSAP ScrollTrigger Engine (Home & All Pages)
 * Uses native display refresh rate autoRaf, quartic ease-out glide,
 * GSAP ScrollTrigger synchronization, and reduced-motion accessibility.
 */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactView = window.matchMedia('(max-width: 650px)');
  let instance = null;
  let gsapInitialized = false;

  function initGsapScrollAnimations() {
    if (gsapInitialized || reduceMotion.matches) return;
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

    gsapInitialized = true;
    try {
      window.gsap.registerPlugin(window.ScrollTrigger);
      if (instance) {
        instance.on('scroll', window.ScrollTrigger.update);
      }

      const revealSelectors = [
        '.apx-solution-card',
        '.apx-work-item',
        '.apx-hub-grid > a',
        '.project-card-wrapper',
        '.service-card',
        '.case-study-card',
        '.blog-card',
        '.team-card',
        'main > section:not(#home):not(#home-logo-section)'
      ];

      const targets = [];
      revealSelectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => {
          if (!el.closest('#home') && !el.dataset.apxGsapBound) {
            el.dataset.apxGsapBound = '1';
            targets.push(el);
          }
        });
      });

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Keep anything already in or above the viewport immediately visible
        if (rect.top < window.innerHeight * 0.92) return;

        window.gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true
            }
          }
        );
      });

      window.ScrollTrigger.refresh();
    } catch (_) {}
  }

  function mount() {
    if (reduceMotion.matches) return null;
    if (!instance && typeof window.Lenis === 'function') {
      document.documentElement.classList.add('lenis', 'lenis-smooth');

      instance = new window.Lenis({
        autoRaf: true,
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        syncTouch: false,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
        anchors: {
          offset: compactView.matches ? -70 : -85
        },
        prevent: (node) => Boolean(
          node && node.closest && (
            node.closest('[data-lenis-prevent]') ||
            node.closest('#rafsan-mobile-drawer') ||
            node.closest('.rafsan-mobile-drawer') ||
            node.closest('#product-details-modal') ||
            node.closest('dialog')
          )
        )
      });

      window.lenis = instance;
    }

    initGsapScrollAnimations();
    return instance;
  }

  function unmount() {
    if (!instance) return;
    try {
      instance.destroy();
    } catch (_) {}
    instance = null;
    window.lenis = null;
    document.documentElement.classList.remove('lenis', 'lenis-smooth');
  }

  function onMotionChange() {
    unmount();
    if (!reduceMotion.matches) mount();
  }

  reduceMotion.addEventListener('change', onMotionChange);

  // Global initializers for external callers (instant-nav, modals, SPA switches)
  window.initHomeLenis = function() {
    if (instance && gsapInitialized) return instance;
    if (typeof window.Lenis === 'undefined') {
      setTimeout(window.initHomeLenis, 30);
      return null;
    }
    return mount();
  };
  window.initLenis = window.initHomeLenis;

  function boot() {
    mount();
    if (!gsapInitialized && !reduceMotion.matches) {
      let tries = 0;
      const timer = setInterval(() => {
        tries++;
        mount();
        if ((instance && gsapInitialized) || tries > 40) clearInterval(timer);
      }, 50);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('load', () => {
    mount();
    if (typeof window.ScrollTrigger !== 'undefined') {
      try { window.ScrollTrigger.refresh(); } catch (_) {}
    }
  }, { once: true });

  window.addEventListener('pagehide', () => {
    reduceMotion.removeEventListener('change', onMotionChange);
    unmount();
  }, { once: true });
})();
