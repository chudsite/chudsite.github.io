// sticky nav active state
const links = [...document.querySelectorAll('.toc a')];
const sections = links
  .map(a => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(s => io.observe(s));

// checklist persistence
const KEY = 'dachshund-mtl-checklist-v1';
const boxes = [...document.querySelectorAll('.checkgrid input[type=checkbox]')];

let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }

boxes.forEach(b => {
  if (saved[b.dataset.k]) b.checked = true;
  b.addEventListener('change', () => {
    saved[b.dataset.k] = b.checked;
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
  });
});

const reset = document.getElementById('reset');
if (reset) {
  reset.addEventListener('click', () => {
    saved = {};
    boxes.forEach(b => (b.checked = false));
    try { localStorage.removeItem(KEY); } catch (e) {}
  });
}
