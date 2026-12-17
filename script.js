const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', (e) => {
  const chosen = e.target.closest('button');
  if (!chosen) return;
  filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === chosen));
  const f = chosen.dataset.f;
  document.querySelectorAll('.card').forEach((card) => {
    card.hidden = f !== 'all' && !card.dataset.c.split(' ').includes(f);
  });
});

// Types each role once, then rests on the first one
const typed = document.getElementById('typed');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const roles = ['Game Developer', 'Security Learner', 'Web Developer'];
  let r = 0, n = 0;
  const step = () => {
    typed.textContent = roles[r].slice(0, ++n);
    if (n < roles[r].length) return setTimeout(step, 60);
    if (++r < roles.length) { n = 0; setTimeout(step, 700); }
  };
  step();
}
