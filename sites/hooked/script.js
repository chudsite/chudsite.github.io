/* Hooked — landing page interactions */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- nav shadow + mobile menu ---------- */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 12);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

const burger = document.getElementById('burger');
const navLinks = $('.nav-links');
function closeMenu() {
  navLinks?.classList.remove('is-open');
  burger?.setAttribute('aria-expanded', 'false');
}
burger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
navLinks?.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-inner')) closeMenu();
});

/* ---------- scroll reveal ---------- */
const observer = ('IntersectionObserver' in window && !reduce)
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 })
  : null;
$$('.reveal').forEach((el) => (observer ? observer.observe(el) : el.classList.add('in')));

/* ---------- abbreviation marquee ---------- */
const ABBR = [
  ['sc', 'single crochet'], ['dc', 'double crochet'], ['hdc', 'half double'],
  ['tr', 'treble'], ['ch', 'chain'], ['sl st', 'slip stitch'],
  ['FLO', 'front loops only'], ['BLO', 'back loops only'], ['yo', 'yarn over'],
  ['sk', 'skip'], ['rep', 'repeat'], ['tch', 'turning chain'],
  ['fpdc', 'front post dc'], ['bpdc', 'back post dc'], ['2tog', 'decrease'],
];
const track = document.getElementById('marquee');
if (track) {
  const row = ABBR.map(([a, n]) => `<span class="mq"><b>${a}</b><i></i>${n}</span>`).join('');
  track.innerHTML = row + row;
}

/* ---------- stitch tooltips ---------- */
const DEFS = {
  ch:   ['chain', 'Yarn over, pull the yarn through the loop on your hook. One chain made.', 'UK: ch — the same'],
  dc:   ['double crochet', 'Yarn over, insert hook, pull up a loop. [Yarn over, pull through 2 loops] twice.', 'UK: tr (treble crochet)'],
  hdc:  ['half double crochet', 'Yarn over, insert hook, pull up a loop. Yarn over, pull through all 3 loops.', 'UK: htr (half treble)'],
  sc:   ['single crochet', 'Insert hook, pull up a loop. Yarn over, pull through both loops on the hook.', 'UK: dc (double crochet)'],
  slst: ['slip stitch', 'Insert hook, yarn over, pull through the stitch and the loop on your hook.', 'UK: ss (slip stitch)'],
  blo:  ['back loops only', 'Work each stitch into the back loop of the stitch below, leaving the front loop free.', 'UK: same wording'],
  flo:  ['front loops only', 'Work each stitch into the front loop only — creates a ridge on the back.', 'UK: same wording'],
  yo:   ['yarn over', 'Wrap the working yarn over your hook from back to front.', 'UK: yrh (yarn round hook)'],
  tr:   ['treble crochet', 'Yarn over twice, insert hook, pull up a loop. [Yarn over, pull through 2] three times.', 'UK: dtr (double treble)'],
};

const card = document.getElementById('stitchCard');
const tip = document.getElementById('tip');
const tipK = document.getElementById('tipK');
const tipN = document.getElementById('tipN');
const tipD = document.getElementById('tipD');
const tipR = document.getElementById('tipR');
let region = 'US';
let hideTimer;

function showTip(btn) {
  const def = DEFS[btn.dataset.k];
  if (!def || !tip) return;
  clearTimeout(hideTimer);
  tipK.textContent = btn.dataset.k === 'slst' ? 'sl st' : btn.dataset.k.toUpperCase();
  tipN.textContent = def[0];
  tipD.textContent = def[1];
  tipR.textContent = region === 'US'
    ? def[2]
    : 'Crocheting in UK terms · ' + def[2].replace('UK: ', '');

  const cr = card.getBoundingClientRect();
  const br = btn.getBoundingClientRect();
  const x = br.left - cr.left + br.width / 2;
  const y = br.top - cr.top;
  const half = tip.offsetWidth / 2;
  const clamped = Math.max(half + 8, Math.min(cr.width - half - 8, x));
  tip.style.left = clamped + 'px';
  tip.style.top = y + 'px';
  tip.classList.add('is-on');
  tip.setAttribute('aria-hidden', 'false');
}

function hideTip(delay = 90) {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    tip?.classList.remove('is-on');
    tip?.setAttribute('aria-hidden', 'true');
  }, delay);
}

$$('.st').forEach((btn) => {
  btn.addEventListener('mouseenter', () => showTip(btn));
  btn.addEventListener('focus', () => showTip(btn));
  btn.addEventListener('mouseleave', () => hideTip());
  btn.addEventListener('blur', () => hideTip());
  btn.addEventListener('touchstart', (e) => { e.preventDefault(); showTip(btn); }, { passive: false });
});

$$('.seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    $$('.seg-btn').forEach((x) => x.classList.remove('is-active'));
    btn.classList.add('is-active');
    region = btn.dataset.region;
  });
});
card?.addEventListener('mouseleave', () => hideTip(160));

/* ---------- library filters ---------- */
$$('.chip[data-filter]').forEach((chip) => {
  chip.addEventListener('click', () => {
    $$('.chip[data-filter]').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    const filter = chip.dataset.filter;
    $$('.pcard').forEach((c) => {
      const show = filter === 'all' || c.dataset.status === filter;
      c.classList.toggle('is-hidden', !show);
    });
  });
});

/* ---------- row counter ---------- */
const GOAL = 34;
let row = 12;
const rowNum = document.getElementById('rowNum');
const ringFg = document.getElementById('ringFg');
const ringPct = document.getElementById('ringPct');
const CIRC = 2 * Math.PI * 52;

function paintCounter(bumpEl) {
  if (!rowNum) return;
  rowNum.textContent = row;
  const pct = Math.min(1, row / GOAL);
  ringFg.style.strokeDashoffset = CIRC * (1 - pct);
  ringPct.textContent = Math.round(pct * 100) + '%';
  if (bumpEl && !reduce) {
    bumpEl.classList.remove('bump');
    void bumpEl.offsetWidth;
    bumpEl.classList.add('bump');
  }
}
paintCounter();

$('#plus')?.addEventListener('click', () => { row = Math.min(99, row + 1); paintCounter(rowNum); });
$('#minus')?.addEventListener('click', () => { row = Math.max(0, row - 1); paintCounter(rowNum); });
$('#reset')?.addEventListener('click', () => { row = 0; paintCounter(rowNum); });

/* ---------- hero tilt ---------- */
const tilt = document.getElementById('tilt');
if (tilt && !reduce && window.matchMedia('(hover: hover)').matches) {
  const mock = $('.mock', tilt);
  tilt.addEventListener('pointermove', (e) => {
    const r = tilt.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mock.style.transform = `rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-2px)`;
  });
  tilt.addEventListener('pointerleave', () => { mock.style.transform = ''; });
}

/* ---------- smooth anchor offset ---------- */
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - 74;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  });
});

/* ---------- esc closes tooltip ---------- */
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTip(0); });
