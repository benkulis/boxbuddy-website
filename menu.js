// Mobile menu: on narrow screens the nav links collapse behind one button.
// Without JS the old fallback stays (only Support is shown), see the html:not(.js) rule in styles.css.
(() => {
  document.documentElement.classList.add('js');
  const btn = document.querySelector('.menu-btn');
  if (!btn) return;
  const bar = btn.closest('.bar');
  const set = (open) => {
    bar.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); btn.focus(); }
  });
  document.addEventListener('click', (e) => { if (!bar.contains(e.target)) set(false); });
  bar.querySelectorAll('nav.site a').forEach((a) => a.addEventListener('click', () => set(false)));
  matchMedia('(min-width: 721px)').addEventListener('change', (e) => { if (e.matches) set(false); });
})();
