/* Card images: a spinner holds the picture's space until it has loaded. */
(() => {
  for (const img of document.querySelectorAll('.post-list-card-media img')) {
    if (img.complete && img.naturalWidth) continue;
    const box = img.closest('.post-list-card-media');
    box.classList.add('is-loading');
    const done = () => box.classList.remove('is-loading');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
})();
/* Navigation progress: a thin bar at the top while the next same-origin page loads. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  const bar = document.createElement('div');
  bar.className = 'nav-progress'; bar.setAttribute('aria-hidden', 'true');
  bar.append(document.createElement('span'));
  document.body.append(bar);
  let timer = 0;
  const start = () => { clearTimeout(timer); root.classList.remove('nav-progress-done'); root.classList.add('is-navigating'); };
  const finish = () => { root.classList.add('nav-progress-done'); timer = setTimeout(() => root.classList.remove('is-navigating', 'nav-progress-done'), 260); };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== '_self') return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || link.hasAttribute('download')) return;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    start();
  });
  addEventListener('pagehide', finish);
  addEventListener('pageshow', () => { root.classList.remove('is-navigating', 'nav-progress-done'); });
  // Lazy demo frames show a spinner until their document loads.
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-demo-load]');
    if (!button) return;
    const host = button.closest('[data-demo]')?.querySelector('[data-demo-frame]');
    if (!host || host.querySelector('iframe')) return;
    host.classList.add('is-loading');
    const watch = new MutationObserver(() => {
      const frame = host.querySelector('iframe');
      if (!frame) return;
      watch.disconnect();
      frame.addEventListener('load', () => host.classList.remove('is-loading'), { once: true });
      setTimeout(() => host.classList.remove('is-loading'), 15000);
    });
    watch.observe(host, { childList: true });
  }, true);
})();