(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const hero = document.querySelector('.hero');
  const heroImage = hero.querySelector('.hero-photo');
  const heroCopy = hero.querySelector('.hero-copy');
  const cards = [...document.querySelectorAll('.feature')];

  const viewer = document.querySelector('.photo-viewer');
  if (typeof viewer.showModal === 'function') {
    const viewerImage = viewer.querySelector('.photo-viewer-image');

    for (const card of cards) {
      card.setAttribute('aria-haspopup', 'dialog');
      card.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        viewerImage.alt = card.querySelector('img').alt;
        viewerImage.src = card.href;
        card.focus({preventScroll:true});
        viewer.showModal();
        event.preventDefault();
      });
    }

    viewer.querySelector('.photo-viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }


  const clamp = number => Math.min(1, Math.max(0, number));
  function smooth(number) {
    const t = clamp(number);
    return t * t * (3 - 2 * t);
  }

  if (motion.matches && scrollY < 32) {
    document.documentElement.classList.add('motion-ready');
  }

  let pending = 0;
  function draw() {
    pending = 0;
    if (!motion.matches) return;
    const viewport = window.innerHeight;
    const heroHeight = hero.getBoundingClientRect().height;
    const cardBounds = cards.map(card => card.getBoundingClientRect());
    const heroProgress = clamp(scrollY / heroHeight);

    heroImage.style.setProperty('--photo-pan', (-3 - heroProgress * 7).toFixed(2) + '%');
    heroImage.style.setProperty('--photo-scale', (1 + heroProgress * .06).toFixed(3));
    heroCopy.style.setProperty('--copy-y', (heroProgress * -36).toFixed(1) + 'px');

    for (const [index, card] of cards.entries()) {
      const bounds = cardBounds[index];
      const distance = Math.min(viewport * .38, bounds.height * .9);
      const progress = smooth((viewport - bounds.top) / distance);
      card.style.setProperty('--photo-mask', ((1 - progress) * 92).toFixed(2) + '%');
      card.style.setProperty('--tile-shift', ((1 - progress) * 30).toFixed(1) + 'px');
      card.style.setProperty('--tile-opacity', (.55 + progress * .45).toFixed(3));
    }
  }

  function queueDraw() {
    if (!pending && motion.matches) pending = requestAnimationFrame(draw);
  }

  window.addEventListener('scroll', queueDraw, {passive:true});
  window.addEventListener('resize', queueDraw);
  window.addEventListener('pageshow', queueDraw);
  motion.addEventListener('change', () => {
    if (motion.matches) {
      queueDraw();
    } else {
      heroImage.removeAttribute('style');
      heroCopy.removeAttribute('style');
    }
  });
  document.fonts.ready.then(queueDraw);
  draw();
})();
