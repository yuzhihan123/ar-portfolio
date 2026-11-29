// Resolve site-root paths to document-relative references, independent of deployment prefix.
export function sitePath(path = '') {
  const base = globalThis.__portfolioRoot ?? document.querySelector('meta[name="portfolio-root"]').content;
  return base + path.replace(/^\//, '');
}
