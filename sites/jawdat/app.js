/* THE JAWDAT PAVILION — front-end logic */
(function () {
  "use strict";

  var SLUG = "jawdat";
  var db = null;
  try {
    if (window.ChudBackend && typeof window.ChudBackend.init === "function") {
      db = window.ChudBackend.init(SLUG);
    }
  } catch (e) {
    db = null;
  }

  /* ---------------- epithet carousel ---------------- */
  var epithets = [
    "He does not walk. The floor rises to greet him.",
    "Scientists studied his aura and had to lie down.",
    "He has never once made a room worse. Statistically impossible. Verified anyway.",
    "The standard against which standards are calibrated.",
    "Jawdat is the reason the word \u2018adequate\u2019 feels like an insult.",
    "Other men have potential. He has results.",
    "He is what your barber thinks he is.",
    "If patience were a building, he would be the load-bearing wall.",
    "He once gave a genuinely good take and the internet did not know how to respond.",
    "The glaze is not a bit. The glaze is a historical record."
  ];
  var epithetEl = document.getElementById("epithet");
  var eIdx = 0;
  setInterval(function () {
    if (!epithetEl) return;
    epithetEl.style.opacity = "0";
    setTimeout(function () {
      eIdx = (eIdx + 1) % epithets.length;
      epithetEl.textContent = epithets[eIdx];
      epithetEl.style.opacity = "1";
    }, 450);
  }, 4200);

  /* ---------------- marquee ---------------- */
  var phrases = [
    "JAWDAT SUPREMACY", "AURA FARMING SINCE BIRTH", "GLAZE LEVEL: SCRIPTURAL",
    "CERTIFIED GOOD MAN", "NO NOTES", "THE FLOOR RISES TO GREET HIM",
    "PEAK PERFORMANCE", "UNBOTHERED, YET KIND", "STRUCTURALLY SOUND"
  ];
  var track = document.getElementById("marqueeTrack");
  if (track) {
    var html = phrases.map(function (p) { return "<span>" + p + "</span>"; }).join("");
    track.innerHTML = html + html;
  }

  /* ---------------- attribute bars ---------------- */
  var bars = Array.prototype.slice.call(document.querySelectorAll(".bar"));
  function fillBars() {
    bars.forEach(function (bar, i) {
      var pct = Number(bar.getAttribute("data-value")) || 0;
      var fill = bar.querySelector(".bar-fill");
      if (!fill) return;
      setTimeout(function () { fill.style.width = Math.min(pct, 100) + "%"; }, 90 * i);
    });
  }
  if ("IntersectionObserver" in window && bars.length) {
    var seen = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !seen) { seen = true; fillBars(); io.disconnect(); }
      });
    }, { threshold: 0.2 });
    var target = document.getElementById("attributes");
    if (target) io.observe(target); else fillBars();
  } else {
    fillBars();
  }

  /* ---------------- glaze counter ---------------- */
  var countEl = document.getElementById("glazeCount");
  var meterFill = document.getElementById("meterFill");
  var meterNote = document.getElementById("meterNote");
  var glazeBtn = document.getElementById("glazeBtn");
  var localCount = 0;

  function renderCount(n) {
    if (countEl) countEl.textContent = Number(n).toLocaleString("en-US");
    // log-scaled meter so it feels alive early and never caps
    var pct = Math.min(100, Math.round((Math.log10(n + 1) / 3) * 100));
    if (meterFill) meterFill.style.width = pct + "%";
    if (meterNote) {
      meterNote.textContent = n >= 1000
        ? "the meter has been redesigned twice"
        : n >= 100
          ? "the instrument is beginning to sweat"
          : n >= 10
            ? "within tolerance. barely."
            : "a respectable start for a mortal website";
    }
  }

  function loadCount() {
    if (!db) { renderCount(localCount); return; }
    db.kv.get("glazes").then(function (v) {
      var n = Number(v) || 0;
      if (!n) {
        // seed so the shrine doesn't open on a cold zero
        return db.kv.incr("glazes", 187).then(function (n2) { renderCount(Number(n2) || 187); });
      }
      renderCount(n);
    }).catch(function () { renderCount(localCount); });
  }

  function floatPlus(x, y) {
    var el = document.createElement("div");
    el.className = "floater";
    el.textContent = "+1 GLAZE";
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1300);
  }

  if (glazeBtn) {
    glazeBtn.addEventListener("click", function (ev) {
      localCount += 1;
      floatPlus(ev.clientX, ev.clientY - 10);
      if (!db) { renderCount(localCount); return; }
      db.kv.incr("glazes", 1).then(function (n) {
        renderCount(Number(n) || localCount);
      }).catch(function () {
        renderCount(localCount);
        if (meterNote) meterNote.textContent = "offline tally \u2014 your devotion is stored locally";
      });
    });
  }

  loadCount();

  /* ---------------- testimony wall ---------------- */
  var wallList = document.getElementById("wallList");
  var form = document.getElementById("glazeForm");
  var formMsg = document.getElementById("formMsg");
  var charCount = document.getElementById("charCount");
  var whatField = document.getElementById("what");
  var submitBtn = document.getElementById("submitBtn");
  var col = db && typeof db.col === "function" ? db.col("testimonials") : null;

  var seeds = [
    { name: "a grateful witness", text: "I met Jawdat once and my posture improved for a week." },
    { name: "anonymous coward", text: "I tried to find a flaw. I am still looking. My family misses me." },
    { name: "certified hater (reformed)", text: "I came here to mock the glaze. I left a believer. He is simply that guy." },
    { name: "the floor", text: "I rise to greet him. It is the least I can do." }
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
      li.textContent = "The wall is empty. This is the only recorded instance of a Jawdat-related space being empty.";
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
      if (!items.length) {
        renderWall(seeds);
        // seed the backend quietly
        seeds.forEach(function (s) {
          col.add({ name: s.name, text: s.text }).catch(function () {});
        });
        return;
      }
      renderWall(items);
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
      var nameEl = document.getElementById("who");
      var name = (nameEl && nameEl.value ? nameEl.value : "").trim().slice(0, 24);
      var text = (whatField && whatField.value ? whatField.value : "").trim().slice(0, 160);

      if (!text) { formMsg.textContent = "You cannot glaze with silence. Well, you can, but not here."; formMsg.className = "form-msg err"; return; }
      if (!col) { formMsg.textContent = "The wall is offline. Your glaze was felt regardless."; formMsg.className = "form-msg err"; return; }

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "ENSHRIINING\u2026"; }
      formMsg.className = "form-msg";
      formMsg.textContent = "Sealing your testimony in gold\u2026";

      col.add({ name: name || "anonymous admirer", text: text }).then(function () {
        form.reset();
        if (charCount) charCount.textContent = "0";
        formMsg.textContent = "Enshrined. Jawdat is, somehow, even more glazed than before.";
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
})();
