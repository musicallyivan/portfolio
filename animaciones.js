(() => {
  const grid = document.getElementById('projects-grid');
  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'scroll-bar' }));
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }, { passive: true });
  if (!grid) return;

  // Luz que sigue al cursor
  grid.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.repo-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });

  // Las tarjetas aparecen al llegar a ellas (también tras filtrar o buscar)
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.replace('oculta', 'visible');
    io.unobserve(en.target);
  }));
  const watch = () => grid.querySelectorAll('.repo-card:not(.oculta):not(.visible)').forEach((c) => {
    c.classList.add('oculta');
    io.observe(c);
  });
  new MutationObserver(watch).observe(grid, { childList: true });
  watch();
})();
