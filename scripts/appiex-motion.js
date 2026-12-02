/* Appiex site-wide motion: Lenis smooth scroll + GSAP ScrollTrigger reveals.
 * Injected on every page by src/lib/appiex-motion.mjs. Safe to run on pages that
 * already ship their own Lenis/GSAP: it never creates a second Lenis instance and
 * only adds reveals on pages where it had to load GSAP itself.
 * Respects prefers-reduced-motion. Content stays visible if any script fails.
 */
(() => {
  'use strict';
  if (window.__appiexMotion) return;
  window.__appiexMotion = true;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const GSAP = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
  const ST = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js';
  const LENIS = '/scripts/vendor/lenis.min.js';
  const LENIS_CSS = '/styles/vendor/lenis.css';

  const load = (src) => new Promise((resolve, reject) => {
    if (document.querySelector(`script[src^="${src}"]`) && !src.includes('ScrollTrigger')) {
      // Already requested by the page; wait for it to finish.
      const t0 = Date.now();
      const poll = () => {
        if ((src === LENIS && window.Lenis) || (src === GSAP && window.gsap)) return resolve();
        if (Date.now() - t0 > 6000) return reject(new Error('timeout ' + src));
        setTimeout(poll, 60);
      };
      return poll();
    }
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = () => resolve(); s.onerror = () => reject(new Error('load ' + src));
    document.head.appendChild(s);
  });

  const hasLenis = () => Boolean(window.lenis) || document.documentElement.classList.contains('lenis');

  async function ensureLenis() {
    if (hasLenis()) return window.lenis || null;
    if (!document.querySelector('link[href^="' + LENIS_CSS + '"]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = LENIS_CSS;
      document.head.appendChild(l);
    }
    if (typeof window.Lenis !== 'function') await load(LENIS);
    if (hasLenis() || typeof window.Lenis !== 'function') return window.lenis || null;
    const compact = window.matchMedia('(max-width: 650px)').matches;
    const instance = new window.Lenis({
      autoRaf: true,
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: compact ? -70 : -85 },
      prevent: (node) => Boolean(node && node.closest && (
        node.closest('[data-lenis-prevent]') || node.closest('dialog') ||
        node.closest('#rafsan-mobile-drawer') || node.closest('.rafsan-mobile-drawer') ||
        node.closest('.cyber-menu-overlay')
      ))
    });
    window.lenis = instance;
    return instance;
  }

  async function ensureGsap() {
    const hadGsap = typeof window.gsap !== 'undefined';
    if (!hadGsap) await load(GSAP);
    if (typeof window.ScrollTrigger === 'undefined') await load(ST);
    if (window.gsap && window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    return { hadGsap };
  }

  function reveal() {
    const { gsap } = window;
    const vh = window.innerHeight;
    const targets = Array.from(document.querySelectorAll(
      'main section, body > section, .appiex-buyer-guides, article.abg-card, [data-appiex-reveal]'
    )).filter((el) => {
      if (el.closest('header, nav, footer, dialog, [data-no-reveal]')) return false;
      if (el.parentElement && el.parentElement.closest('[data-appiex-revealed]')) return false;
      const r = el.getBoundingClientRect();
      return r.height > 40 && r.top > vh * 0.9; // never hide what is already on screen
    });
    targets.forEach((el) => {
      el.setAttribute('data-appiex-revealed', '');
      gsap.from(el, {
        autoAlpha: 0, y: 48, duration: 0.9, ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  }

  async function start() {
    let lenis = null, hadGsap = true;
    try { lenis = await ensureLenis(); } catch (_) {}
    try { ({ hadGsap } = await ensureGsap()); } catch (_) { return; }
    const ST_ = window.ScrollTrigger;
    if (lenis && ST_ && !lenis.__appiexST) {
      lenis.on('scroll', ST_.update);
      lenis.__appiexST = true;
    }
    // Pages with their own GSAP choreography keep it; we only add reveals elsewhere.
    if (!hadGsap && window.gsap && ST_) {
      try { reveal(); ST_.refresh(); } catch (_) {}
    }
  }

  const go = () => setTimeout(start, 250);
  if (document.readyState === 'complete') go();
  else window.addEventListener('load', go, { once: true });
})();
