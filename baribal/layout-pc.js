(() => {
  if (!CSS.supports('zoom', '1')) return;
  const root = document.documentElement;
  let previousWidth = 0;
  function fit() {
    const width = root.clientWidth;
    if (!width || width === previousWidth) return;
    previousWidth = width;
    root.style.setProperty('--desktop-scale', String(width / 1440));
    root.dataset.desktopScale = '';
  }
  fit();
  new ResizeObserver(fit).observe(root);
  window.addEventListener('resize', fit);
})();
