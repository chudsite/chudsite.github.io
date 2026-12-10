/* JEREMY FUNG — MIDNIGHT METROPOLIS
   procedural skyline + civic shell + glaze backend */
(function () {
  "use strict";

  var SLUG = "jeremy-fung";
  var db = null;
  try {
    if (window.ChudBackend && typeof window.ChudBackend.init === "function") {
      db = window.ChudBackend.init(SLUG);
    }
  } catch (e) { db = null; }

  var REDUCE = false;
  try { REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  /* ---------------- clock (EST) ---------------- */
  var clockEl = $("#clock");
  function tickClock() {
    if (!clockEl) return;
    var t;
    try {
      t = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York", hour12: false,
        hour: "2-digit", minute: "2-digit", second: "2-digit"
      }).format(new Date());
    } catch (e) {
      t = new Date().toTimeString().slice(0, 8);
    }
    clockEl.textContent = t + " EST";
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------------- scroll progress + topbar ---------------- */
  var progress = $("#progress");
  var topbar = $("#topbar");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? h.scrollTop / max : 0;
    if (progress) progress.style.transform = "scaleX(" + clamp(p, 0, 1) + ")";
    if (topbar) topbar.classList.toggle("solid", h.scrollTop > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- procedural skyline ---------------- */
  (function city() {
    var canvas = $("#city");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var bg = document.createElement("canvas");
    var bctx = bg.getContext("2d");
    var W = 0, H = 0, dpr = 1;
    var twinkles = [], beacons = [], planes = [];
    var raf = null;
    var visible = true;

    function mulberry32(a) {
      return function () {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        var t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }

    function paint() {
      var rand = mulberry32(20261210);
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, W, H);

      var sky = bctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#01131b");
      sky.addColorStop(0.34, "#04222c");
      sky.addColorStop(0.62, "#073441");
      sky.addColorStop(0.86, "#04222b");
      sky.addColorStop(1, "#020e13");
      bctx.fillStyle = sky;
      bctx.fillRect(0, 0, W, H);

      var glow = bctx.createRadialGradient(W * 0.5, H * 0.82, 0, W * 0.5, H * 0.82, Math.max(W, H) * 0.8);
      glow.addColorStop(0, "rgba(63,240,224,0.18)");
      glow.addColorStop(0.4, "rgba(20,120,140,0.10)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      bctx.fillStyle = glow;
      bctx.fillRect(0, 0, W, H);

      twinkles = []; beacons = []; planes = [];

      var layers = [
        { c: "#0a2c36", h0: 0.10, h1: 0.28, w0: 0.028, w1: 0.062, win: "rgba(150,242,236,0.55)", dens: 0.55, near: false },
        { c: "#051a22", h0: 0.13, h1: 0.38, w0: 0.034, w1: 0.080, win: "rgba(140,236,234,0.8)", dens: 0.74, near: false },
        { c: "#01090d", h0: 0.16, h1: 0.46, w0: 0.05, w1: 0.115, win: "rgba(255,214,160,0.9)", dens: 0.58, near: true }
      ];

      layers.forEach(function (L, li) {
        var x = -30 - rand() * 50;
        while (x < W + 30) {
          var bw = (L.w0 + rand() * (L.w1 - L.w0)) * W;
          var bh = (L.h0 + rand() * (L.h1 - L.h0)) * H;
          var y = H - bh;

          bctx.fillStyle = L.c;
          bctx.fillRect(x, y, bw, bh + 4);

          // rooftop box / antenna
          if (rand() > 0.55) {
            var bw2 = bw * (0.18 + rand() * 0.28);
            var bh2 = H * (0.012 + rand() * 0.03);
            bctx.fillRect(x + (bw - bw2) / 2, y - bh2, bw2, bh2);
            if (rand() > 0.7) {
              var aw = Math.max(1, W * 0.0016);
              bctx.fillRect(x + bw / 2 - aw / 2, y - bh2 - H * 0.02, aw, H * 0.02);
            }
          }

          // windows
          var colW = Math.max(3, Math.round(bw / 9));
          var rowH = Math.max(4, Math.round(bh / 24));
          for (var wy = y + rowH; wy < H - 3; wy += rowH) {
            for (var wx = x + colW * 0.7; wx < x + bw - colW * 0.5; wx += colW) {
              if (rand() > L.dens) continue;
              bctx.globalAlpha = 0.4 + rand() * 0.55;
              bctx.fillStyle = L.win;
              var ww = Math.max(1, Math.round(colW * 0.42));
              var wh = Math.max(1, Math.round(rowH * 0.42));
              bctx.fillRect(Math.round(wx), Math.round(wy), ww, wh);
              if (L.near && rand() > 0.93 && twinkles.length < 90) {
                twinkles.push({ x: Math.round(wx), y: Math.round(wy), w: ww, h: wh, ph: rand() * 6.283, sp: 0.5 + rand() * 1.7, a: 0.35 + rand() * 0.5 });
              }
            }
          }
          bctx.globalAlpha = 1;

          if (rand() > 0.84 && li < 2) {
            beacons.push({ x: x + bw / 2, y: y - 3, ph: rand() * 6.283, big: false });
          }

          x += bw + W * 0.0035 * rand();
        }
      });

      // ---- the tower ----
      var tx = W * 0.735, tBase = H * 0.985, tTop = H * 0.245;
      var wBase = W * 0.055, wTop = W * 0.008;
      bctx.save();
      bctx.lineWidth = Math.max(1, W * 0.0016);
      bctx.strokeStyle = "rgba(120,235,250,0.5)";
      bctx.beginPath();
      bctx.moveTo(tx - wBase / 2, tBase); bctx.lineTo(tx - wTop / 2, tTop);
      bctx.moveTo(tx + wBase / 2, tBase); bctx.lineTo(tx + wTop / 2, tTop);
      bctx.stroke();
      for (var k = 0; k < 9; k++) {
        var p1 = k / 9, p2 = (k + 1) / 9;
        var y1 = tBase + (tTop - tBase) * p1, y2 = tBase + (tTop - tBase) * p2;
        var a1 = wBase + (wTop - wBase) * p1, a2 = wBase + (wTop - wBase) * p2;
        bctx.beginPath();
        bctx.moveTo(tx - a1 / 2, y1); bctx.lineTo(tx + a2 / 2, y2);
        bctx.moveTo(tx + a1 / 2, y1); bctx.lineTo(tx - a2 / 2, y2);
        bctx.stroke();
      }
      var tg = bctx.createLinearGradient(0, tTop, 0, tBase);
      tg.addColorStop(0, "rgba(255,184,97,0.55)");
      tg.addColorStop(0.25, "rgba(90,240,255,0.30)");
      tg.addColorStop(1, "rgba(63,240,224,0.05)");
      bctx.fillStyle = tg;
      bctx.beginPath();
      bctx.moveTo(tx - wBase / 2, tBase); bctx.lineTo(tx - wTop / 2, tTop);
      bctx.lineTo(tx + wTop / 2, tTop); bctx.lineTo(tx + wBase / 2, tBase);
      bctx.closePath(); bctx.fill();
      bctx.strokeStyle = "rgba(180,255,252,0.65)";
      bctx.beginPath();
      bctx.moveTo(tx - wBase / 2 - 5, tBase); bctx.lineTo(tx + wBase / 2 + 5, tBase);
      bctx.stroke();
      bctx.restore();
      beacons.push({ x: tx, y: tTop - 2, ph: 0, big: true });

      // ---- foreground haze strip ----
      var fog = bctx.createLinearGradient(0, H * 0.78, 0, H);
      fog.addColorStop(0, "rgba(4,20,26,0)");
      fog.addColorStop(1, "rgba(1,8,11,0.92)");
      bctx.fillStyle = fog;
      bctx.fillRect(0, H * 0.78, W, H * 0.22);

      planes = [
        { x: W * 0.12, y: H * 0.17, v: 9, ph: 0 },
        { x: W * 0.62, y: H * 0.29, v: 6, ph: 2.1 }
      ];
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(320, Math.round(rect.width));
      H = Math.max(420, Math.round(rect.height));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      bg.width = canvas.width;
      bg.height = canvas.height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    }

    function draw(ts) {
      var t = ts / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(bg, 0, 0, W, H);

      // twinkling windows
      for (var i = 0; i < twinkles.length; i++) {
        var w = twinkles[i];
        var a = w.a * (0.35 + 0.65 * Math.abs(Math.sin(t * w.sp + w.ph)));
        ctx.globalAlpha = a;
        ctx.fillStyle = "#ffe0b0";
        ctx.fillRect(w.x, w.y, w.w, w.h);
      }
      ctx.globalAlpha = 1;

      // fog drift
      for (var f = 0; f < 3; f++) {
        var fx = ((t * 9 + f * (W * 0.42)) % (W + 600)) - 300;
        var fg = ctx.createRadialGradient(fx, H * 0.86, 0, fx, H * 0.86, W * 0.36);
        fg.addColorStop(0, "rgba(40,150,160,0.09)");
        fg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = fg;
        ctx.fillRect(0, H * 0.55, W, H * 0.45);
      }

      // beacons
      for (var b = 0; b < beacons.length; b++) {
        var bc = beacons[b];
        var al = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.1 + bc.ph));
        var r = bc.big ? 2.6 : 1.6;
        ctx.globalAlpha = al * 0.3;
        ctx.fillStyle = bc.big ? "#ffb861" : "#ff5a7a";
        ctx.beginPath(); ctx.arc(bc.x, bc.y, r * 5, 0, 6.2832); ctx.fill();
        ctx.globalAlpha = al;
        ctx.beginPath(); ctx.arc(bc.x, bc.y, r, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // aircraft
      for (var p = 0; p < planes.length; p++) {
        var pl = planes[p];
        pl.x += pl.v * 0.016;
        if (pl.x > W + 40) pl.x = -40;
        var blink = Math.sin(t * 2.4 + pl.ph) > 0.2 ? 1 : 0.08;
        ctx.globalAlpha = 0.85 * blink;
        ctx.fillStyle = "#eafffd";
        ctx.beginPath(); ctx.arc(pl.x, pl.y, 1.5, 0, 6.2832); ctx.fill();
        ctx.globalAlpha = 0.22 * blink;
        ctx.beginPath(); ctx.arc(pl.x, pl.y, 6, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!REDUCE && visible) raf = requestAnimationFrame(draw);
    }

    resize();
    if (REDUCE) {
      draw(1);
    } else {
      raf = requestAnimationFrame(draw);
    }

    var rt = null;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        resize();
        if (REDUCE) draw(1);
      }, 200);
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          visible = en.isIntersecting;
          if (visible && !REDUCE && raf === null) raf = requestAnimationFrame(draw);
          if (!visible && raf !== null) { cancelAnimationFrame(raf); raf = null; }
        });
      }, { threshold: 0.02 }).observe(canvas);
    }

    // pointer parallax
    if (!REDUCE) {
      window.addEventListener("mousemove", function (e) {
        var x = (e.clientX / window.innerWidth - 0.5) * 2;
        var y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        canvas.style.transform = "scale(1.04) translate3d(" + (x * -8).toFixed(2) + "px," + (y * -6).toFixed(2) + "px,0)";
      }, { passive: true });
    }
  })();

  /* ---------------- typewriter epithets ---------------- */
  var epithets = [
    "He walks into a room and the room apologises for not being better prepared.",
    "The city glows at night because it is trying to match him.",
    "Statisticians tried to rank him and had to invent a new percentile.",
    "He is the reason 'no notes' is a complete sentence.",
    "The bar was low until he arrived. Then the bar relocated to the stratosphere.",
    "Even the traffic lights turn green out of respect.",
    "His posture alone has improved property values in three boroughs."
  ];
  (function typewriter() {
    var el = $("#epithet");
    if (!el) return;
    var i = 0, j = 0, deleting = false;
    el.textContent = "";
    var cur = document.createElement("span");
    cur.className = "cursor";

    function put(txt) {
      el.textContent = txt;
      el.appendChild(cur);
    }
    function step() {
      var full = epithets[i];
      if (!deleting) {
        j++;
        put(full.slice(0, j));
        if (j >= full.length) { deleting = true; return setTimeout(step, 2400); }
        return setTimeout(step, 32 + Math.random() * 34);
      }
      j--;
      put(full.slice(0, Math.max(0, j)));
      if (j <= 0) { deleting = false; i = (i + 1) % epithets.length; return setTimeout(step, 420); }
      return setTimeout(step, 16);
    }
    step();
  })();

  /* ---------------- marquee band ---------------- */
  (function band() {
    var track = $("#bandTrack");
    if (!track) return;
    var phrases = [
      "JEREMY FUNG SUPREMACY", "AURA FARMING SINCE BIRTH", "GLAZE LEVEL: SCRIPTURAL",
      "CERTIFIED GOOD MAN", "NO NOTES", "THE SKYLINE ANSWERS TO HIM",
      "DISTRICT 07 IS HIS", "PEAK PERFORMANCE", "UNBOTHERED, YET KIND",
      "LOAD-BEARING HUMAN", "STRUCTURALLY SOUND"
    ];
    var html = phrases.map(function (p) { return "<span>" + p + "</span>"; }).join("");
    track.innerHTML = html + html;
  })();

  /* ---------------- reveal on scroll ---------------- */
  (function reveal() {
    var items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  })();

  /* ---------------- count-up ---------------- */
  (function counters() {
    var nums = $$("[data-count]");
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
      var suffix = el.getAttribute("data-suffix") || "";
      var start = null, dur = 1500;
      function frame(now) {
        if (start === null) start = now;
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toLocaleString("en-US", {
          minimumFractionDigits: dec, maximumFractionDigits: dec
        }) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    if (!("IntersectionObserver" in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
  })();

  /* ---------------- bars + radar ---------------- */
  (function charts() {
    var bars = $$(".bar");
    function fillBars() {
      bars.forEach(function (bar, i) {
        var pct = Number(bar.getAttribute("data-value")) || 0;
        var fill = bar.querySelector(".bar-fill");
        if (!fill) return;
        setTimeout(function () { fill.style.width = Math.min(pct, 100) + "%"; }, 90 * i);
      });
    }
    var poly = $("#radarPoly");
    var R = [1, 0.96, 0.99, 0.92, 0.98, 1];
    var cx = 150, cy = 150, rMax = 120;
    function radar() {
      if (!poly) return;
      var pts = R.map(function (v, i) {
        var ang = (-90 + i * 60) * Math.PI / 180;
        var r = rMax * v;
        return (cx + Math.cos(ang) * r).toFixed(1) + "," + (cy + Math.sin(ang) * r).toFixed(1);
      });
      poly.style.opacity = "0";
      setTimeout(function () {
        poly.setAttribute("points", pts.join(" "));
        poly.style.opacity = "1";
      }, 60);
    }
    var done = false;
    function go() {
      if (done) return;
      done = true;
      fillBars();
      radar();
    }
    if ("IntersectionObserver" in window && bars.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { go(); io.disconnect(); } });
      }, { threshold: 0.2 });
      var target = $("#numbers");
      if (target) io.observe(target); else go();
    } else { go(); }
  })();

  /* ---------------- toast ---------------- */
  var toastEl = $("#toast");
  var toastT = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  /* ---------------- glaze counter ---------------- */
  var countEl = $("#glazeCount");
  var meterFill = $("#meterFill");
  var meterNote = $("#meterNote");
  var glazeBtn = $("#glazeBtn");
  var localCount = 0;

  function renderCount(n) {
    n = Number(n) || 0;
    if (countEl) countEl.textContent = n.toLocaleString("en-US");
    var pct = Math.min(100, Math.round((Math.log10(n + 1) / 3.05) * 100));
    if (meterFill) meterFill.style.width = pct + "%";
    if (meterNote) {
      meterNote.textContent = n >= 20000 ? "the instrument has been rebuilt four times"
        : n >= 5000 ? "the instrument is beginning to sweat"
          : n >= 500 ? "within tolerance. barely."
            : "a respectable start for a mortal website";
    }
  }

  function loadCount() {
    if (!db || !db.kv) { renderCount(localCount); return; }
    db.kv.get("glazes").then(function (v) {
      var n = Number(v) || 0;
      renderCount(n || 0);
    }).catch(function () { renderCount(localCount); });
  }

  function floatPlus(x, y, label) {
    var el = document.createElement("div");
    el.className = "floater";
    el.textContent = label || "+1 GLAZE";
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1300);
  }

  function addGlaze(x, y, label) {
    localCount += 1;
    floatPlus(x, y, label);
    if (!db || !db.kv) { renderCount(localCount); return Promise.resolve(localCount); }
    return db.kv.incr("glazes", 1).then(function (n) {
      renderCount(Number(n) || localCount);
      return Number(n) || localCount;
    }).catch(function () {
      renderCount(localCount);
      if (meterNote) meterNote.textContent = "offline tally \u2014 your devotion is stored locally";
      return localCount;
    });
  }

  if (glazeBtn) {
    glazeBtn.addEventListener("click", function (ev) {
      addGlaze(ev.clientX, ev.clientY - 10, "+1 GLAZE");
    });
  }
  loadCount();

  /* ---------------- wall of glaze ---------------- */
  var wallList = $("#wallList");
  var form = $("#glazeForm");
  var formMsg = $("#formMsg");
  var charCount = $("#charCount");
  var whatField = $("#what");
  var submitBtn = $("#submitBtn");
  var col = db && typeof db.col === "function" ? db.col("testimonials") : null;

  var seeds = [
    { name: "certified witness", text: "Saw him hold a door for four people and an entire bus. The bus did not need it. He did it anyway." },
    { name: "the skyline", text: "I glow because he is nearby. That is all. That is the whole testimony." },
    { name: "anonymous coward", text: "Came here to find a flaw. Found a guy who remembers everyone's coffee order. Devastated." },
    { name: "reformed hater", text: "I said \u2018he\u2019s just a guy\u2019. Then I met him. He is not just a guy. He is the guy." }
  ];

  function makeCard(name, text) {
    var li = document.createElement("li");
    var q = document.createElement("blockquote");
    q.textContent = "\u201C" + text + "\u201D";
    var c = document.createElement("cite");
    c.textContent = "\u2014 " + (name || "anonymous admirer");
    li.appendChild(q);
    li.appendChild(c);
    return li;
  }

  function renderWall(items) {
    if (!wallList) return;
    wallList.innerHTML = "";
    if (!items.length) {
      var li = document.createElement("li");
      li.className = "empty";
      li.textContent = "The wall is empty. This is the only recorded instance of a Jeremy-related space being empty.";
      wallList.appendChild(li);
      return;
    }
    items.forEach(function (it) {
      var d = it.data || it;
      wallList.appendChild(makeCard(d.name, d.text));
    });
  }

  function loadWall() {
    if (!col) { renderWall(seeds); return; }
    col.list({ limit: 60 }).then(function (res) {
      var items = (res && res.items) || [];
      items.sort(function (a, b) {
        return String(b.created_at || "").localeCompare(String(a.created_at || ""));
      });
      renderWall(items.length ? items : seeds);
    }).catch(function () { renderWall(seeds); });
  }

  if (whatField && charCount) {
    whatField.addEventListener("input", function () {
      charCount.textContent = String(whatField.value.length);
    });
  }

  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!formMsg) return;
      var nameEl = $("#who");
      var name = (nameEl && nameEl.value ? nameEl.value : "").trim().slice(0, 24);
      var text = (whatField && whatField.value ? whatField.value : "").trim().slice(0, 170);

      if (!text) {
        formMsg.textContent = "You cannot glaze with silence. Well, you can, but not here.";
        formMsg.className = "form-msg err";
        return;
      }
      if (!col) {
        formMsg.textContent = "The wall is offline. Your glaze was felt regardless.";
        formMsg.className = "form-msg err";
        return;
      }

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "ENSHRINING\u2026"; }
      formMsg.className = "form-msg";
      formMsg.textContent = "Sealing your testimony in neon\u2026";

      col.add({ name: name || "anonymous admirer", text: text }).then(function () {
        form.reset();
        if (charCount) charCount.textContent = "0";
        formMsg.textContent = "Enshrined. Jeremy is, somehow, even more glazed than before.";
        toast("TESTIMONY SEALED");
        loadWall();
      }).catch(function () {
        formMsg.className = "form-msg err";
        formMsg.textContent = "The seal failed. Try again \u2014 devotion requires persistence.";
      }).then(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "ADD YOUR GLAZE"; }
      });
    });
  }

  loadWall();

  /* ---------------- civic shell ---------------- */
  (function shell() {
    var body = $("#termBody");
    var formEl = $("#termForm");
    var input = $("#termInput");
    if (!body || !formEl || !input) return;

    var history = [], hIdx = -1;

    function line(text, cls) {
      var p = document.createElement("p");
      p.className = "term-line" + (cls ? " " + cls : "");
      p.innerHTML = text;
      body.appendChild(p);
      body.scrollTop = body.scrollHeight;
    }

    function echo(cmd) {
      var p = document.createElement("p");
      p.className = "term-line";
      p.innerHTML = '<span class="u">guest@district07</span>:<span class="p">~</span>$ <span class="k"></span>';
      p.querySelector(".k").textContent = cmd;
      body.appendChild(p);
      body.scrollTop = body.scrollHeight;
    }

    var replies = {
      help: [
        "available commands:",
        "  <span class=\"k\">glaze</span>      add one unit of glaze to the record",
        "  <span class=\"k\">aura</span>       read current aura index",
        "  <span class=\"k\">fung</span>       display subject summary",
        "  <span class=\"k\">stats</span>      certified numbers",
        "  <span class=\"k\">whoami</span>     identify yourself (gently)",
        "  <span class=\"k\">respect</span>    pay respect, receive receipt",
        "  <span class=\"k\">coffee</span>     request a beverage",
        "  <span class=\"k\">date</span>       current district time (EST)",
        "  <span class=\"k\">ls</span>         list archive",
        "  <span class=\"k\">sudo</span>       attempt authority",
        "  <span class=\"k\">clear</span>      wipe the screen, not the record"
      ],
      fung: [
        "SUBJECT: FUNG, JEREMY",
        "  class      load-bearing human",
        "  district   07 (all of it)",
        "  clearance  everything",
        "  flaws      0 on file",
        "  note       the archive was opened in 2019 to find a weakness.",
        "             the archive remains open. the staff remain hopeful."
      ],
      stats: [
        "aura percentile .......... 99.999",
        "compliments absorbed ..... 12,480+",
        "flaws logged ............. 0",
        "city blocks brightened ... 38",
        "patience reserve ......... unbounded",
        "instrument status ........ rebuilt 4x, emotionally fragile"
      ],
      whoami: [
        "you are a guest in the presence of Jeremy Fung.",
        "posture has been adjusted for you. you are welcome."
      ],
      respect: [
        "respect paid.",
        "receipt: #0007-JF  |  amount: 1 (one) unit  |  status: received, no change owed"
      ],
      coffee: [
        "brewing\u2026",
        "Jeremy already made you one. it is perfect. it has been perfect for eleven minutes."
      ],
      ls: [
        "legend.txt   numbers.cert   dossier.holo   timeline.log",
        "testimonies/ district07.map   aura.bin   no_notes.md",
        "hint: no_notes.md is empty and that is the point"
      ],
      sudo: [
        "permission denied ",
        "you do not have clearance. neither does the city. he does."
      ]
    };

    function run(raw) {
      var cmd = String(raw || "").trim();
      if (!cmd) return;
      echo(cmd);
      history.push(cmd);
      hIdx = history.length;
      var key = cmd.toLowerCase().split(" ")[0];

      if (key === "clear") { body.innerHTML = ""; return; }
      if (key === "glaze") {
        addGlaze(window.innerWidth * 0.5, window.innerHeight * 0.55, "+1 GLAZE");
        line("glaze applied. the record grows. he remains, tragically, unaware.", "out");
        return;
      }
      if (key === "aura") {
        var base = 1200 + Math.random() * 12;
        line("AURA INDEX: " + base.toFixed(1) + " JF-units", "out");
        line("instrument: saturated. reading extrapolated from the skyline.", "dim");
        return;
      }
      if (key === "date") {
        var t;
        try {
          t = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", dateStyle: "full", timeStyle: "medium" }).format(new Date());
        } catch (e) { t = new Date().toString(); }
        line(t + " EST", "out");
        return;
      }
      if (key === "exit" || key === "quit") {
        line("nice try. the shell is load-bearing.", "err");
        return;
      }
      if (replies[key]) {
        replies[key].forEach(function (r) { line(r, "out"); });
        return;
      }
      line("command not found: " + key, "err");
      line("Jeremy would have known it. he is busy being excellent. try <span class=\"k\">help</span>.", "dim");
    }

    formEl.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = input.value;
      input.value = "";
      run(v);
    });

    input.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowUp") {
        if (hIdx > 0) { hIdx--; input.value = history[hIdx] || ""; }
        ev.preventDefault();
      } else if (ev.key === "ArrowDown") {
        if (hIdx < history.length - 1) { hIdx++; input.value = history[hIdx] || ""; }
        else { hIdx = history.length; input.value = ""; }
        ev.preventDefault();
      }
    });

    body.addEventListener("click", function () { input.focus(); });
  })();

  /* ---------------- copy link + misc ---------------- */
  (function misc() {
    var copy = $("#copyLink");
    if (copy) {
      copy.addEventListener("click", function () {
        var url = window.location.href;
        function done() { toast("LINK COPIED \u2014 SPREAD THE GLAZE"); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(function () { toast(url); });
        } else {
          toast(url);
        }
      });
    }

    var year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    var auraEl = $("#auraIndex");
    if (auraEl) {
      setInterval(function () {
        var v = 1200 + Math.random() * 14;
        auraEl.textContent = v.toFixed(1).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }, 1700);
    }
  })();
})();
