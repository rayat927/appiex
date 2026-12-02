// Adds the shared Lenis + GSAP motion script to every public HTML page served by
// the catch-all route. App-style pages with their own scroll containers are skipped.
const SKIP = new Set(['admin', 'login', 'profile']);
export const MOTION_TAG = '<script defer src="/scripts/appiex-motion.js?v=20261203"></script>';

export function installMotion(html, slug = []) {
  const first = (Array.isArray(slug) ? slug[0] : slug) || 'index';
  if (SKIP.has(String(first).replace(/\.html$/, ''))) return html;
  if (typeof html !== 'string' || html.includes('/scripts/appiex-motion.js')) return html;
  const i = html.lastIndexOf('</body>');
  if (i < 0) return html;
  return html.slice(0, i) + MOTION_TAG + html.slice(i);
}
