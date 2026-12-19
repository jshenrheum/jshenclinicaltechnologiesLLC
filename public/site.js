(() => {
  // Slim bar fades in once the hero has scrolled away.
  const bar = document.querySelector('.topbar'), hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
  }

  // Gentle reveal as sections enter the screen.
  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('in'));
  }

  // Ecosystem rows: titles first, three lines on tap. Nothing moves sideways.
  document.querySelectorAll('[data-acc] button').forEach(btn => btn.addEventListener('click', () => {
    const row = btn.parentElement, open = !row.classList.contains('open');
    row.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }));
})();
