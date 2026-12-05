(() => {
  const root = document.documentElement;
  if (!CSS.supports('zoom', '1')) return;
  let previousWidth = 0;
  function fitDesktop() {
    const width = root.clientWidth;
    if (!width) return;
    const scale = width / 1440;
    root.style.setProperty('--live-height', root.clientHeight / scale + 'px');
    if (width === previousWidth) return;
    previousWidth = width;
    root.style.setProperty('--scale', scale);
    root.dataset.desktop = '';
  }
  fitDesktop();
  new ResizeObserver(fitDesktop).observe(root);
  window.addEventListener('resize', fitDesktop);
})();
