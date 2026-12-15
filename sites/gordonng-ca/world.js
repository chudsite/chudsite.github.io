(() => {
'use strict';

const PAL = {k:'#2a1d14',w:'#f3e6d0',r:'#c8553d',b:'#8a5a36',y:'#f2c14e',g:'#9fd0ae',G:'#4f8a63',s:'#cfd5da',a:'#9aa0a6',h:'#e86a8a',l:'#5b8fb9',o:'#e8893a'};
const SPR = {
home:[".....kk.....","....krrk....","...krrrrk...","..krrrrrrk..",".krrrrrrrrk.","kkkkkkkkkkkk",".kwwwwwwwwk.",".kwwkkwwwwk.",".kwwkkwwywk.",".kwwkkwwwwk.",".kkkkkkkkkk.","............"],
chess:["....kkkk....","...kwwwwk...","...kwwwwk...","....kkkk....","....kwwk....","...kwwwwk...","....kwwk....","....kwwk....","...kwwwwk...","..kwwwwwwk..","..kkkkkkkk..","............"],
childhood:[".....kk.....","....kllk....","...kllllk...","..kllllllk..",".kllllllllk.","kkkkkkkkkkkk",".kwwwwwwwwk.",".kwwhhwhhwk.",".kwhhhhhhwk.",".kwwwhhhwwk.",".kwwwwhwwwk.",".kkkkkkkkkk."],
dumpling:["............","............",".....kk.....","....kwwk....","...kwwwwk...","..kwwswswk..",".kwwwwwwwwk.",".kwwwwwwwwk.",".kswwwwwwsk.","..kkkkkkkk..",".kbbbbbbbbk.","..kkkkkkkk.."],
office:["...kkkkkk...","...kllllk...","...klslsk...","...kllllk...","..kkkkkkkk..","..kllllllk..","..klslslsk..","..kllllllk..","..klslslsk..","..kllllllk..","..kllkkllk..","..kkkkkkkk.."],
school:[".....kk.....",".....kyk....",".....kk.....",".....k......","...kkkkkk...","..krrrrrrk..",".krrrrrrrrk.","kkkkkkkkkkkk",".kwwkwwkwwk.",".kwwkwwkwwk.",".kwwwkkwwwk.",".kkkkkkkkkk."],
book:["............",".kkkkkkkkkk.","kGGGGkkGGGGk","kGwwwGGwwwGk","kGwwwGGwwwGk","kGwwwGGwwwGk","kGwwwGGwwwGk","kGwwwGGwwwGk","kGGGGGGGGGGk",".kkkkkkkkkk.","............","............"],
sun:[".....yy.....","..y..yy..y..","...y....y...","....kkkk....","yy.kooook.yy","yy.kooyok.yy","...koooyk...","....kkkk....","...y....y...","..y..yy..y..",".....yy.....","............"],
flag:["..k.........","..kkkkkkkkk.","..kwkwkwkwk.","..kkwkwkwkk.","..kwkwkwkwk.","..kkkkkkkkk.","..k.........","..k.........","..k.........","..k.........",".kkk........","............"],
tree:["....kkkk....","..kkGGgGkk..",".kGGGGGgGGk.",".kGGgGGGGGk.","kGGGGGGgGGGk","kGgGGGGGGGGk",".kGGGGGGgGk.","..kkGGGGkk..","....kbbk....","....kbbk....","...kkbbkk...","............"],
ball:["............","....kkkk....","..kkwwwwkk..","..kwwkkwwk..",".kwwkkkkwwk.",".kkwwkkwwkk.",".kwwwwwwwwk.",".kwkwwwwkwk.","..kkwwwwkk..","..kkkkkkkk..","....kkkk....","............"],
star:[".....kk.....","....kyyk....","...kyyyyk...","kkkkyyyykkkk","kyyyyyyyyyyk",".kyyyyyyyyk.","..kyyyyyyk..","..kyyyyyyk..",".kyyykkyyyk.",".kyk....kyk.",".kk......kk.","............"]
};

function spriteSvg(name, size) {
  const rows = SPR[name] || SPR.star;
  const cols = Math.max(...rows.map(r => r.length));
  let rects = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.') { x++; continue; }
      let e = x;
      while (e < row.length && row[e] === ch) e++;
      rects += '<rect x="' + x + '" y="' + y + '" width="' + (e - x) + '" height="1" fill="' + (PAL[ch] || '#fff') + '"/>';
      x = e;
    }
  });
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + cols + ' ' + rows.length + '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + rects + '</svg>';
}

function drawSprite(ctx, name, x, y, px) {
  const rows = SPR[name] || SPR.star;
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      const ch = row[rx];
      if (ch === '.') continue;
      ctx.fillStyle = PAL[ch] || '#fff';
      ctx.fillRect(x + rx * px, y + ry * px, px + 0.4, px + 0.4);
    }
  });
}

const PLACES = [
  { id:'home', name:'My Bedroom', icon:'childhood', roof:'#5b8fb9', x:12, y:14, era:'Childhood', blurb:'Where computers and maths first clicked, starting with a project on binary and logic gates.' },
  { id:'school', name:'School', icon:'school', roof:'#b5523b', x:34, y:14, era:'Childhood', blurb:'Middle school science fair project in Python, TensorFlow and Keras: neural networks for cancer diagnosis. First place at the Vancouver Island Regional Science Fair.' },
  { id:'soccer', name:'Soccer Pitch', icon:'ball', roof:'#d8cbb4', x:21, y:14, era:'Childhood', blurb:'Weekends on the pitch. Nothing builds stamina like chasing a ball across wet grass.' },
  { id:'track', name:'Sprint Track', icon:'flag', roof:'#b5523b', x:56, y:14, era:'Teen years', blurb:'A laser-gate sprint timing system on ESP32 microcontrollers in C++, calibrated against a constant-velocity rotary chopper test until splits were millisecond-accurate.' },
  { id:'donmee', name:'Don Mee', icon:'dumpling', roof:'#c0392b', x:72, y:14, era:'Teen years', blurb:"Host at Don Mee, a dim sum restaurant in Victoria's Chinatown, for six years. Favourites: char siu bao, chicken feet, egg tarts." },
  { id:'solasia', name:'Solasia Sunless', icon:'sun', roof:'#e8893a', x:104, y:14, era:'Now', blurb:'Co-designed and built the booking website for a spray tan studio, plus an AI education web app for learning neural networks and a laser sprint timer.' },
  { id:'library', name:'Leanpub Library', icon:'book', roof:'#4f8a63', x:124, y:14, era:'Now', blurb:'Full-stack co-op, then part-time. Sole engineer on Leanpub Studio and the native Discourse replacement; helped ship Leanpub V3 in React/Remix, TypeScript and Rails/GraphQL.' },
  { id:'shopify', name:'Shopify', icon:'office', roof:'#6e9d4f', x:142, y:14, era:'Now', blurb:'Software engineer intern on Pixels and Data Sharing, in Montreal. Built, deployed and fully rolled out a pixel restoration project in the Rails monolith in 3 weeks.' },
  { id:'chess', name:'Park Chess', icon:'chess', roof:'#d8cbb4', x:151, y:21, era:'Since childhood', blurb:'Play gordonng.ca at 8, at 15, and now (about 1500). Scotch Gambit as White, French Advance as Black.' }
];

const TILE = 16, WORLD_W = 160, WORLD_H = 32;
const START = { x: 14.5, y: 20.2 };

function hash(x, y, s) {
  let n = (0x165667b1 * x + 0x27d4eb2f * y + 0x7fffffff * (s || 0)) | 0;
  n = Math.imul(n ^ (n >>> 13), 0x4bf19f61);
  return ((n ^ (n >>> 16)) >>> 0) / 0x100000000;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------------- intro ---------------- */
function initIntro() {
  const intro = document.getElementById('intro');
  const scene = document.getElementById('introScene');
  if (!intro || !scene) return;
  const pbar = document.getElementById('pbar');
  const label = document.getElementById('pbarLabel');
  const enterBtn = document.getElementById('enterBtn');
  const introLoad = document.getElementById('introLoad');
  const title = document.getElementById('ptTitle');
  const content = document.getElementById('introContent');
  for (let i = 0; i < 20; i++) pbar.appendChild(document.createElement('span'));
  const segs = Array.from(pbar.children);
  const ctx = scene.getContext('2d');
  const SW = 320, SH = 180;
  scene.width = SW; scene.height = SH;
  ctx.imageSmoothingEnabled = false;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stars = [];
  for (let i = 0; i < 70; i++) stars.push({ x: hash(i,1,3)*SW, y: hash(i,2,3)*95, p: hash(i,3,3)*6.28, s: hash(i,4,3) > .8 ? 2 : 1 });
  const houses = [];
  for (let i = 0; i < 9; i++) houses.push({ x: 10 + i*34 + (hash(i,5,1)*10-5), w: 22 + Math.floor(hash(i,6,1)*12), h: 16 + Math.floor(hash(i,7,1)*12), roof: i%3===0 ? '#5b8fb9' : i%3===1 ? '#b5523b' : '#4f8a63' });
  const trees = [];
  for (let i = 0; i < 28; i++) trees.push({ x: hash(i,8,1)*SW, s: 6 + Math.floor(hash(i,9,1)*8) });
  const t0 = performance.now();

  function drawScene(now) {
    const t = reduce ? 0 : (now - t0) / 1000;
    const g = ctx.createLinearGradient(0, 0, 0, SH);
    g.addColorStop(0, '#0d0a17'); g.addColorStop(.55, '#241636'); g.addColorStop(.8, '#3a2238'); g.addColorStop(1, '#1b1410');
    ctx.fillStyle = g; ctx.fillRect(0, 0, SW, SH);
    for (const s of stars) {
      const a = .35 + .55 * Math.abs(Math.sin(t * .7 + s.p));
      ctx.fillStyle = 'rgba(243,230,208,' + a.toFixed(2) + ')';
      ctx.fillRect(Math.floor(s.x), Math.floor(s.y), s.s, s.s);
    }
    ctx.fillStyle = '#f3e6d0'; ctx.fillRect(252, 22, 16, 16);
    ctx.fillStyle = '#241636'; ctx.fillRect(258, 20, 12, 14);
    ctx.fillStyle = '#1d1430';
    for (let x = 0; x < SW; x++) {
      const y = 110 + Math.round(Math.sin(x * .045) * 8 + Math.sin(x * .11) * 3);
      ctx.fillRect(x, y, 1, SH - y);
    }
    for (const h of houses) {
      const base = 142;
      ctx.fillStyle = '#2a1d14'; ctx.fillRect(h.x, base - h.h, h.w, h.h);
      ctx.fillStyle = h.roof;
      for (let i = 0; i < Math.ceil(h.h / 2); i++) ctx.fillRect(h.x - 2 + i, base - h.h - 8 + i * 2, h.w + 4 - i * 2, 2);
      ctx.fillStyle = '#ffd36b';
      if (Math.sin(t * 1.5 + h.x) > -.7) {
        ctx.fillRect(h.x + 4, base - h.h + 5, 4, 4);
        if (h.w > 26) ctx.fillRect(h.x + h.w - 8, base - h.h + 5, 4, 4);
      }
      ctx.fillStyle = '#f2a65a'; ctx.fillRect(h.x + Math.floor(h.w / 2) - 1, base - 5, 3, 5);
    }
    ctx.fillStyle = '#1b1410'; ctx.fillRect(0, 142, SW, SH - 142);
    ctx.fillStyle = '#2b2014'; ctx.fillRect(0, 145, SW, SH - 145);
    for (const tr of trees) {
      const base = 146 + Math.floor(hash(tr.x, 2, 5) * 24);
      ctx.fillStyle = '#2a1d14'; ctx.fillRect(Math.floor(tr.x), base - tr.s, 2, tr.s);
      ctx.fillStyle = '#2f5a3f'; ctx.fillRect(Math.floor(tr.x) - Math.floor(tr.s / 3), base - tr.s - Math.floor(tr.s / 2), tr.s, Math.floor(tr.s / 2) + 2);
      ctx.fillStyle = '#4f8a63'; ctx.fillRect(Math.floor(tr.x) - Math.floor(tr.s / 4), base - tr.s - Math.floor(tr.s / 2) + 1, Math.floor(tr.s / 2), Math.max(1, Math.floor(tr.s / 3)));
    }
    ctx.fillStyle = '#16324a'; ctx.fillRect(34, 152, 92, 28);
    for (let i = 0; i < 14; i++) {
      const rx = 36 + ((i * 17 + Math.floor(t * 18)) % 88);
      const ry = 156 + (i * 7) % 22;
      ctx.fillStyle = (i % 3 === 0) ? 'rgba(255,211,107,.55)' : 'rgba(169,210,230,.35)';
      ctx.fillRect(rx, ry, 4, 1);
    }
    for (let i = 0; i < 12; i++) {
      const fx = (hash(i, 11, 1) * SW + Math.sin(t * .5 + i) * 14 + SW) % SW;
      const fy = 110 + hash(i, 12, 1) * 60 + Math.cos(t * .8 + i * 2) * 6;
      const a = .3 + .6 * Math.abs(Math.sin(t * 2 + i));
      ctx.fillStyle = 'rgba(255,224,138,' + a.toFixed(2) + ')';
      ctx.fillRect(Math.floor(fx), Math.floor(fy), 2, 2);
    }
    ctx.fillStyle = 'rgba(13,10,23,.35)'; ctx.fillRect(0, SH - 26, SW, 26);
    if (!reduce) requestAnimationFrame(drawScene);
  }
  requestAnimationFrame(drawScene);

  const labels = ['planting trees…', 'painting houses…', 'waking the townsfolk…', 'hanging the lanterns…', 'almost there…'];
  let step = 0;
  const total = 20;
  const timer = setInterval(() => {
    const on = Math.min(total, step + 1);
    segs.forEach((s, i) => { s.className = i < on ? 'on' : (i === on ? 'next' : ''); });
    if (step === 0) content.classList.add('titled');
    if (step < total) {
      label.textContent = labels[Math.min(labels.length - 1, Math.floor(step / 4))];
      step++;
    } else {
      clearInterval(timer);
      segs.forEach(s => { s.className = 'on'; });
      label.textContent = 'ready!';
      title.classList.add('pt-done');
      introLoad.style.transition = 'opacity .4s';
      introLoad.style.opacity = '0';
      enterBtn.disabled = false;
      enterBtn.removeAttribute('aria-disabled');
      enterBtn.textContent = 'Enter the world';
    }
  }, 120);

  let entered = false;
  function enter() {
    if (entered) return;
    entered = true;
    intro.style.setProperty('--ix', '50%');
    intro.style.setProperty('--iy', '50%');
    intro.classList.add('intro-exit');
    document.getElementById('game').hidden = false;
    startGame();
    setTimeout(() => { intro.style.display = 'none'; document.body.classList.remove('no-bounce'); }, 960);
  }
  enterBtn.addEventListener('click', enter);
  document.getElementById('introGear').addEventListener('click', () => {
    const cur = document.documentElement.dataset.motion === 'reduce';
    document.documentElement.dataset.motion = cur ? 'full' : 'reduce';
    alert('Motion: ' + (cur ? 'full' : 'reduced'));
  });
}

/* ---------------- game ---------------- */
let gameStarted = false;
let state = null;

function loadProgress() {
  try {
    const raw = localStorage.getItem('gordonng-world-v1');
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        return {
          xp: Math.max(0, p.xp | 0),
          visited: Array.isArray(p.visited) ? p.visited.filter(id => PLACES.some(pl => pl.id === id)) : [],
          badges: p.badges || {}
        };
      }
    }
  } catch (e) {}
  return { xp: 0, visited: [], badges: {} };
}
function saveProgress() {
  try { localStorage.setItem('gordonng-world-v1', JSON.stringify(state.progress)); } catch (e) {}
}
function levelInfo(xp) {
  let level = 1, rem = Math.max(0, xp);
  while (rem >= 60 + 40 * level && level < 99) { rem -= 60 + 40 * level; level++; }
  return { level, into: rem, need: 60 + 40 * level };
}

function startGame() {
  if (gameStarted) return;
  gameStarted = true;
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const promptEl = document.getElementById('prompt');
  const promptText = document.getElementById('promptText');
  const lvNum = document.getElementById('lvNum');
  const lvFill = document.getElementById('lvFill');
  const lvText = document.getElementById('lvText');
  const mapBackdrop = document.getElementById('mapBackdrop');
  const mapPlaces = document.getElementById('mapPlaces');
  const mapProgress = document.getElementById('mapProgress');
  const mapArea = document.getElementById('mapArea');
  const placeBackdrop = document.getElementById('placeBackdrop');
  const hint = document.getElementById('controlsHint');

  state = {
    progress: loadProgress(),
    player: { x: START.x, y: START.y, dir: 'down', moving: false, anim: 0 },
    target: null,
    keys: new Set(),
    camX: 0, camY: 0,
    near: null,
    paused: false
  };

  const view = { w: 1, h: 1, dpr: Math.min(window.devicePixelRatio || 1, 2), scale: 3 };
  function resize() {
    const rect = canvas.getBoundingClientRect();
    view.w = Math.max(1, rect.width); view.h = Math.max(1, rect.height);
    canvas.width = Math.max(1, Math.floor(view.w * view.dpr));
    canvas.height = Math.max(1, Math.floor(view.h * view.dpr));
    view.scale = Math.max(2, Math.min(3.2, view.h / 270));
  }
  window.addEventListener('resize', resize);
  resize();

  const buildings = PLACES.map(p => Object.assign({}, p, { w: 5, h: 4 }));
  const decor = [];
  for (let i = 0; i < 60; i++) {
    const x = 3 + Math.floor(hash(i, 21, 7) * (WORLD_W - 6));
    const y = 5 + Math.floor(hash(i, 22, 7) * 24);
    const clash = buildings.some(b => x >= b.x - 1 && x < b.x + b.w + 1 && y >= b.y - 1 && y < b.y + b.h + 2);
    const special = (x >= 19 && x <= 32 && y >= 21 && y <= 29) || (x >= 52 && x <= 68 && y >= 20 && y <= 28) || (x >= 133 && x <= 150 && y >= 18 && y <= 30);
    if (!clash && !special && y !== 17 && y !== 18 && y !== 19) decor.push({ type: 'tree', x, y });
  }
  for (let i = 0; i < 16; i++) decor.push({ type: 'lamp', x: 6 + i * 10, y: 17 });

  function isSolid(tx, ty) {
    if (tx < 1 || ty < 1 || tx >= WORLD_W - 1 || ty >= WORLD_H - 1) return true;
    for (const b of buildings) {
      if (tx >= b.x && tx < b.x + b.w && ty >= b.y && ty < b.y + b.h) return true;
    }
    const dx = (tx - 141.5) / 7, dy = (ty - 24) / 4.5;
    if (dx * dx + dy * dy < 1) return true;
    for (const d of decor) if (d.type === 'tree' && tx === d.x && ty === d.y) return true;
    return false;
  }

  function groundType(tx, ty) {
    if (ty === 18 || ty === 19) return 'p';
    for (const b of buildings) {
      const cx = Math.floor(b.x + b.w / 2);
      if (tx >= cx - 1 && tx <= cx + 1 && ty >= b.y + b.h && ty <= 18) return 'p';
    }
    if (tx >= 19 && tx <= 32 && ty >= 22 && ty <= 29) return 'h';
    if (tx >= 52 && tx <= 68 && ty >= 20 && ty <= 27) return 'a';
    const dx = (tx - 141.5) / 7.5, dy = (ty - 24) / 5;
    if (dx * dx + dy * dy < 1) return 'w';
    if (dx * dx + dy * dy < 1.32) return 's';
    if (tx >= 96 && (ty === 21 || (ty === 22 && tx % 2 === 0))) return 'c';
    return hash(tx, ty, 2) > .9 ? 'v' : 'g';
  }

  function drawGroundTile(tx, ty, px, py, s) {
    const t = groundType(tx, ty);
    if (t === 'g' || t === 'v') {
      ctx.fillStyle = ['#6f9a58', '#74a05c', '#6a9353'][Math.floor(hash(tx, ty, 1) * 3)];
      ctx.fillRect(px, py, s, s);
      if (t === 'v') {
        ctx.fillStyle = ['#e86a8a', '#f2c14e', '#f3e6d0', '#b48ad6'][Math.floor(hash(tx, ty, 3) * 4)];
        ctx.fillRect(px + Math.floor(hash(tx, ty, 4) * (s - 4)), py + Math.floor(hash(tx, ty, 5) * (s - 4)), 3, 3);
      }
    } else if (t === 'p') {
      ctx.fillStyle = hash(tx, ty, 6) > .5 ? '#cdb187' : '#c6a97f';
      ctx.fillRect(px, py, s, s);
    } else if (t === 'h') {
      ctx.fillStyle = ty % 2 ? '#5f9c4a' : '#68a653'; ctx.fillRect(px, py, s, s);
      ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = Math.max(1, s * .07);
      if (groundType(tx - 1, ty) !== 'h') { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + s); ctx.stroke(); }
      if (groundType(tx + 1, ty) !== 'h') { ctx.beginPath(); ctx.moveTo(px + s, py); ctx.lineTo(px + s, py + s); ctx.stroke(); }
      if (groundType(tx, ty - 1) !== 'h') { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + s, py); ctx.stroke(); }
      if (groundType(tx, ty + 1) !== 'h') { ctx.beginPath(); ctx.moveTo(px, py + s); ctx.lineTo(px + s, py + s); ctx.stroke(); }
      if (tx === 25 && ty === 25) { ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(px + s / 2, py + s / 2, s * .22, 0, 7); ctx.fill(); }
    } else if (t === 'a') {
      ctx.fillStyle = '#b5523b'; ctx.fillRect(px, py, s, s);
      ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(px, py, s, Math.max(1, s * .08));
      if (groundType(tx, ty + 1) !== 'a') ctx.fillRect(px, py + s - 1, s, 1);
    } else if (t === 'w') {
      ctx.fillStyle = hash(tx, ty, 7) > .5 ? '#4a86b4' : '#3f78a5'; ctx.fillRect(px, py, s, s);
      if (hash(tx, ty, 8) > .82) { ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(px + 4, py + s / 2, 6, 1); }
      ctx.fillStyle = '#a9d2e6';
      const nb = (a, b) => { const tt = groundType(a, b); return tt !== 'w' && tt !== 's'; };
      if (nb(tx - 1, ty)) ctx.fillRect(px, py, 2, s);
      if (nb(tx + 1, ty)) ctx.fillRect(px + s - 2, py, 2, s);
      if (nb(tx, ty - 1)) ctx.fillRect(px, py, s, 2);
      if (nb(tx, ty + 1)) ctx.fillRect(px, py + s - 2, s, 2);
    } else if (t === 's') {
      ctx.fillStyle = '#dcc690'; ctx.fillRect(px, py, s, s);
    } else if (t === 'c') {
      ctx.fillStyle = '#aba79f'; ctx.fillRect(px, py, s, s);
      ctx.fillStyle = 'rgba(0,0,0,.1)'; ctx.fillRect(px, py + s - 1, s, 1); ctx.fillRect(px + s - 1, py, 1, s);
    }
  }

  function drawTree(d, px, py, s) {
    const t = Math.floor(hash(d.x, d.y, 4) * 4);
    ctx.fillStyle = 'rgba(20,14,10,.25)'; ctx.fillRect(px + 4, py + s * .7, s, 4);
    ctx.fillStyle = '#4a3320'; ctx.fillRect(px + s * .42, py + s * .38, s * .16, s * .5);
    ctx.fillStyle = ['#3f7a45', '#4f8a63', '#5c9a55'][t % 3];
    ctx.beginPath(); ctx.arc(px + s / 2, py + s * .32, s * .32, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.arc(px + s * .42, py + s * .25, s * .14, 0, 7); ctx.fill();
  }

  function drawBuilding(b, px, py, s, visited) {
    const w = b.w * s, h = b.h * s;
    ctx.fillStyle = 'rgba(20,14,10,.32)'; ctx.fillRect(px + 4, py + 5, w, h);
    ctx.fillStyle = b.roof; ctx.fillRect(px, py, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(px, py, w, h * .34);
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(px, py + h * .44, w, 2);
    const doorW = s * 1.1, doorX = px + w / 2 - doorW / 2, doorY = py + h - doorW;
    ctx.fillStyle = '#2a1d14'; ctx.fillRect(doorX, doorY, doorW, doorW);
    ctx.fillStyle = visited ? '#ffd36b' : '#7a5b42'; ctx.fillRect(doorX + 2, doorY + 2, doorW * .3, doorW * .3);
    const ipx = (s * 2.1) / 12;
    ctx.globalAlpha = visited ? 1 : .72;
    drawSprite(ctx, b.icon, px + w / 2 - (s * 2.1) / 2, py + h * .08, ipx);
    ctx.globalAlpha = 1;
    ctx.font = '700 ' + Math.max(8, s * .68) + 'px Pixelify Sans, monospace';
    ctx.textAlign = 'center';
    const label = b.name;
    const tw = ctx.measureText(label).width;
    ctx.fillStyle = 'rgba(20,14,10,.72)';
    ctx.fillRect(px + w / 2 - tw / 2 - 4, py + h + 4, tw + 8, s * 1.05);
    ctx.fillStyle = visited ? '#ffd36b' : '#f3e6d0';
    ctx.fillText(label, px + w / 2, py + h + s * .84);
    ctx.textAlign = 'left';
  }

  function drawPlayer(s) {
    const p = state.player;
    const px = p.x * TILE, py = p.y * TILE;
    const bob = p.moving && Math.floor(p.anim * 6) % 2 === 0 ? 1 : 0;
    // shadow
    ctx.fillStyle = 'rgba(20,14,10,.35)'; ctx.beginPath(); ctx.ellipse(px, py + 1, 7, 3, 0, 0, 7); ctx.fill();
    // legs
    ctx.fillStyle = '#3b4a6b';
    const step = p.moving && Math.floor(p.anim * 8) % 2 === 0 ? 1 : 0;
    ctx.fillRect(px - 4, py - 4 + step, 3, 5); ctx.fillRect(px + 1, py - 4 - step + 1, 3, 5);
    // body
    ctx.fillStyle = '#c8553d'; ctx.fillRect(px - 5, py - 12 - bob, 10, 9);
    ctx.fillStyle = '#f2a65a'; ctx.fillRect(px - 5, py - 12 - bob, 10, 2);
    // head
    ctx.fillStyle = '#f0c9a6'; ctx.fillRect(px - 4, py - 20 - bob, 8, 8);
    // hair
    ctx.fillStyle = '#2a1d14'; ctx.fillRect(px - 4, py - 21 - bob, 8, 3);
    if (p.dir === 'left') ctx.fillRect(px - 5, py - 19 - bob, 2, 4);
    if (p.dir === 'right') ctx.fillRect(px + 3, py - 19 - bob, 2, 4);
    // eyes
    ctx.fillStyle = '#2a1d14';
    if (p.dir === 'down') { ctx.fillRect(px - 2, py - 16 - bob, 1, 2); ctx.fillRect(px + 1, py - 16 - bob, 1, 2); }
    else if (p.dir === 'left') ctx.fillRect(px - 3, py - 16 - bob, 1, 2);
    else if (p.dir === 'right') ctx.fillRect(px + 2, py - 16 - bob, 1, 2);
    if (p.dir === 'up') ctx.fillRect(px - 4, py - 21 - bob, 8, 5);
  }

  function updateHud() {
    const li = levelInfo(state.progress.xp);
    lvNum.textContent = li.level;
    lvFill.style.width = Math.round(li.into / li.need * 100) + '%';
    lvText.textContent = li.into + '/' + li.need;
  }
  function xpPop(amount, label, i) {
    const layer = document.getElementById('xpLayer');
    const el = document.createElement('span');
    el.className = 'xp-pop';
    el.style.setProperty('--i', i || 0);
    el.textContent = '+' + amount + ' ' + label;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1350);
  }
  function addXp(amount, label) {
    state.progress.xp += amount;
    saveProgress();
    updateHud();
    xpPop(amount, label, Math.floor(Math.random() * 3));
  }
  function toast(kind, name) {
    const wrap = document.getElementById('badgeToasts');
    const el = document.createElement('div');
    el.className = 'badge-toast';
    el.innerHTML = '<span>' + spriteSvg('star', 26) + '</span><span><span class="bt-label">' + kind + '</span><span class="bt-name">' + name + '</span></span>';
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3700);
  }

  function openPlace(p) {
    state.paused = true;
    document.getElementById('placeIcon').innerHTML = spriteSvg(p.icon, 40);
    document.getElementById('placeEra').textContent = p.era;
    document.getElementById('placeTitle').textContent = p.name;
    document.getElementById('placeBlurb').textContent = p.blurb;
    placeBackdrop.hidden = false;
    document.getElementById('placeClose').focus();
    if (!state.progress.visited.includes(p.id)) {
      state.progress.visited.push(p.id);
      saveProgress();
      addXp(50, 'New place');
      if (state.progress.visited.length === PLACES.length && !state.progress.badges.explorer) {
        state.progress.badges.explorer = 1;
        saveProgress();
        addXp(50, 'Badge');
        toast('Badge earned', 'World explorer');
      }
    }
  }
  function closePlace() {
    placeBackdrop.hidden = true;
    state.paused = mapBackdrop.hidden === false;
    canvas.focus();
  }
  function openMap() {
    state.paused = true;
    mapProgress.textContent = state.progress.visited.length + ' of ' + PLACES.length + ' places found';
    mapPlaces.innerHTML = '';
    PLACES.forEach(p => {
      const visited = state.progress.visited.includes(p.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-place' + (visited ? '' : ' is-unknown');
      btn.innerHTML = spriteSvg(p.icon, 28) + '<span>' + p.name + '<span class="mp-era">' + p.era + (visited ? '' : ' · not visited') + '</span></span>';
      btn.addEventListener('click', () => {
        state.player.x = p.x + p.w / 2;
        state.player.y = p.y + p.h + 1.3;
        state.target = null;
        closeMap();
        promptText.textContent = 'Enter ' + p.name;
      });
      mapPlaces.appendChild(btn);
    });
    mapBackdrop.hidden = false;
    document.getElementById('mapClose').focus();
  }
  function closeMap() {
    mapBackdrop.hidden = true;
    state.paused = placeBackdrop.hidden === false;
    canvas.focus();
  }

  document.getElementById('mapBtn').addEventListener('click', openMap);
  document.getElementById('mapClose').addEventListener('click', closeMap);
  mapBackdrop.addEventListener('pointerdown', e => { if (e.target === mapBackdrop) closeMap(); });
  document.getElementById('placeClose').addEventListener('click', closePlace);
  document.getElementById('placeClose2').addEventListener('click', closePlace);
  placeBackdrop.addEventListener('pointerdown', e => { if (e.target === placeBackdrop) closePlace(); });

  function tryInteract() {
    if (state.paused) return;
    const p = state.near;
    if (p) openPlace(p);
  }

  window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (k === 'escape') {
      if (!placeBackdrop.hidden) { closePlace(); return; }
      if (!mapBackdrop.hidden) { closeMap(); return; }
    }
    if (!placeBackdrop.hidden || !mapBackdrop.hidden) return;
    if (k === 'm') { openMap(); return; }
    if (k === 'e' || k === 'enter' || k === ' ') { e.preventDefault(); tryInteract(); return; }
    if (['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)) {
      e.preventDefault();
      state.keys.add(k);
    }
  });
  window.addEventListener('keyup', e => {
    const k = e.key.toLowerCase();
    state.keys.delete(k);
  });

  canvas.addEventListener('pointerdown', e => {
    if (!state.paused) canvas.focus();
  });

  function attemptMove(dx, dy) {
    const p = state.player;
    const r = 0.28;
    const nx = p.x + dx, ny = p.y + dy;
    const blocked = (x, y) => isSolid(Math.floor(x), Math.floor(y));
    if (!blocked(nx + Math.sign(dx) * r, ny) && !blocked(nx, ny + Math.sign(dy) * r)) { p.x = nx; p.y = ny; return true; }
    if (dx !== 0 && !blocked(nx + Math.sign(dx) * r, p.y)) { p.x = nx; return true; }
    if (dy !== 0 && !blocked(p.x, ny + Math.sign(dy) * r)) { p.y = ny; return true; }
    return false;
  }

  let last = performance.now();
  let hintTimer = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const p = state.player;
    if (!state.paused) {
      const keys = state.keys;
      let vx = 0, vy = 0;
      if (keys.has('arrowleft') || keys.has('a')) vx -= 1;
      if (keys.has('arrowright') || keys.has('d')) vx += 1;
      if (keys.has('arrowup') || keys.has('w')) vy -= 1;
      if (keys.has('arrowdown') || keys.has('s')) vy += 1;
      if (vx && vy) { vx *= 0.707; vy *= 0.707; }
      p.moving = !!(vx || vy);
      if (vx) p.dir = vx < 0 ? 'left' : 'right';
      else if (vy) p.dir = vy < 0 ? 'up' : 'down';
      const speed = 6.4;
      if (vx) attemptMove(vx * speed * dt, 0);
      if (vy) attemptMove(0, vy * speed * dt);
      if (p.moving) p.anim += dt;
      hintTimer += dt;
      if (hintTimer > 8 && hint.style.opacity !== '0') hint.style.opacity = '0';

      // find nearest place
      let near = null, best = 1e9;
      for (const b of buildings) {
        const fx = b.x + b.w / 2, fy = b.y + b.h + 0.9;
        const d = Math.hypot(p.x - fx, p.y - fy);
        if (d < 2.7 && d < best) { best = d; near = b; }
      }
      state.near = near;
      if (near) {
        promptText.textContent = 'Enter ' + near.name;
        promptEl.hidden = false;
      } else promptEl.hidden = true;
    }

    // camera
    const vw = view.w / view.scale, vh = view.h / view.scale;
    const worldPxW = WORLD_W * TILE, worldPxH = WORLD_H * TILE;
    let cx = p.x * TILE - vw / 2;
    let cy = p.y * TILE - vh / 2;
    cx = worldPxW > vw ? clamp(cx, 0, worldPxW - vw) : (worldPxW - vw) / 2;
    cy = worldPxH > vh ? clamp(cy, 0, worldPxH - vh) : (worldPxH - vh) / 2;
    state.camX = cx; state.camY = cy;

    ctx.setTransform(view.dpr * view.scale, 0, 0, view.dpr * view.scale, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#15100d';
    ctx.fillRect(0, 0, vw + 2, vh + 2);
    ctx.save();
    ctx.translate(-Math.floor(cx / TILE) * TILE, -Math.floor(cy / TILE) * TILE);
    const tx0 = Math.max(0, Math.floor(cx / TILE) - 1);
    const ty0 = Math.max(0, Math.floor(cy / TILE) - 1);
    const tx1 = Math.min(WORLD_W, Math.ceil((cx + vw) / TILE) + 1);
    const ty1 = Math.min(WORLD_H, Math.ceil((cy + vh) / TILE) + 1);
    for (let ty = ty0; ty < ty1; ty++) {
      for (let tx = tx0; tx < tx1; tx++) {
        drawGroundTile(tx, ty, tx * TILE, ty * TILE, TILE);
      }
    }
    // zone signs
    const zones = [{ name: 'CHILDHOOD', x: 2 }, { name: 'TEEN YEARS', x: 52 }, { name: 'THE CITY', x: 104 }];
    ctx.font = '700 6px Pixelify Sans, monospace';
    ctx.fillStyle = 'rgba(243,230,208,.32)';
    for (const z of zones) ctx.fillText(z.name, z.x * TILE, 18.4 * TILE);
    // decor trees & lamps
    for (const d of decor) {
      if (d.x < tx0 - 1 || d.x > tx1 || d.y < ty0 - 1 || d.y > ty1) continue;
      if (d.type === 'tree') drawTree(d, d.x * TILE, d.y * TILE, TILE);
      else {
        const px = d.x * TILE + 6, py = d.y * TILE;
        ctx.fillStyle = '#3b2b1e'; ctx.fillRect(px, py, 3, 16);
        ctx.fillStyle = '#ffd36b'; ctx.fillRect(px - 2, py - 3, 7, 6);
        ctx.fillStyle = 'rgba(255,211,107,.18)'; ctx.beginPath(); ctx.arc(px + 1, py - 1, 12, 0, 7); ctx.fill();
      }
    }
    // buildings sorted by y
    const sorted = buildings.slice().sort((a, b) => a.y - b.y);
    for (const b of sorted) {
      const visited = state.progress.visited.includes(b.id);
      drawBuilding(b, b.x * TILE, b.y * TILE, TILE, visited);
      if (state.near && state.near.id === b.id) {
        ctx.strokeStyle = 'rgba(255,211,107,.9)'; ctx.lineWidth = 1;
        ctx.strokeRect(b.x * TILE - 2, b.y * TILE - 2, b.w * TILE + 4, b.h * TILE + 4);
      }
    }
    drawPlayer(TILE);
    ctx.restore();
    requestAnimationFrame(frame);
  }

  updateHud();
  canvas.focus();
  requestAnimationFrame(frame);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initIntro);
else initIntro();
})();
