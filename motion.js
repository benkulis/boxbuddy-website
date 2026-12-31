// Home page motion. Without this script, or with "reduce motion" on, everything simply shows in its final state.
(() => {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anim');

  // Headings and cards rise in once
  const reveal = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.landing h2, .screen, .feat').forEach((el) => reveal.observe(el));

  // Feature pictures play when they come into view, and rewind once they are fully out of it
  const play = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (intersectionRatio >= 0.5) target.classList.add('play');
      else if (!isIntersecting && target.classList.contains('play')) {
        target.classList.remove('play');
        target.getAnimations({ subtree: true }).forEach((a) => { a.currentTime = 0; });
      }
    }
  }, { threshold: [0, 0.5] });
  document.querySelectorAll('.stops, .route, .art').forEach((el) => play.observe(el));
})();
