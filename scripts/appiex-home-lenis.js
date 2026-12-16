/* Appiex 120Hz Smooth Scroll & GSAP ScrollTrigger Engine (Home & All Pages)
 * Syncs Lenis directly into GSAP's native RAF ticker (gsap.ticker.lagSmoothing(0))
 * so Lenis and ScrollTrigger share one unified high-refresh-rate frame loop.
 */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactView = window.matchMedia('(max-width: 650px)');
  let instance = null;
  let gsapInitialized = false;
  let tickerBound = false;

  function rafTick(time) {
    if (instance) instance.raf(time * 1000);
  }

  function initGsapScrollAnimations() {
    if (reduceMotion.matches) return;
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

    if (!gsapInitialized) {
      gsapInitialized = true;
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);
        window.gsap.ticker.lagSmoothing(0);

        if (instance) {
          instance.on('scroll', window.ScrollTrigger.update);
          if (!tickerBound) {
            tickerBound = true;
            // Switch Lenis from internal RAF to GSAP's single unified ticker for 120Hz sync
            if (typeof instance.stop === 'function' && instance.options) {
              instance.options.autoRaf = false;
            }
            window.gsap.ticker.add(rafTick);
          }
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
          'main > section:not(#home):not(#home-logo-section):not(#refer)'
        ];

        const targets = [];
        revealSelectors.forEach((sel) => {
          document.querySelectorAll(sel).forEach((el) => {
            if (!el.closest('#home') && !el.closest('#refer') && !el.dataset.apxGsapBound) {
              el.dataset.apxGsapBound = '1';
              targets.push(el);
            }
          });
        });

        targets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92) return;

          window.gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true
              }
            }
          );
        });

        window.ScrollTrigger.refresh();
      } catch (_) {}
    }
  }

  function mount() {
    if (reduceMotion.matches) return null;
    const isTouchDevice = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (!isTouchDevice && !instance && typeof window.Lenis === 'function') {
      document.documentElement.classList.add('lenis', 'lenis-smooth');

      const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
      instance = new window.Lenis({
        autoRaf: !hasGsap,
        duration: 0.85,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        wheelMultiplier: 1.05,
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
    if (tickerBound && typeof window.gsap !== 'undefined') {
      try { window.gsap.ticker.remove(rafTick); } catch (_) {}
      tickerBound = false;
    }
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

  window.addEventListener('pageshow', (event) => {
    if (event.persisted || !instance) {
      gsapInitialized = false;
      boot();
    }
    if (typeof window.ScrollTrigger !== 'undefined') {
      try { window.ScrollTrigger.refresh(); } catch (_) {}
    }
  });

  window.addEventListener('pagehide', () => {
    unmount();
  });
})();
