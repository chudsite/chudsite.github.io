/* jobmaxx-board — live layer (archive stays in app.js)
   - merges daily tech batches from ChudBackend KV (key format "batch:YYYY-MM-DD")
   - buckets every role by seniority: Principal / Staff+, Staff, Senior, Mid-level, Lead / Manager / Director, Executive
   - tech-only by default, with a toggle to show all functions
   - renders a "Latest daily digest" panel from the newest batch (same grouping as the Discord summary)
*/
(function () {
  "use strict";
  if (typeof ROWS === "undefined" || typeof render !== "function") return;

  var SLUG = "jobmaxx-board";
  var EPOCH = 1420070400000n;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var BUCKETS = ["Principal / Staff+", "Staff", "Senior", "Mid-level", "Lead / Manager / Director", "Executive"];
  var BUCKET_COLOR = {
    "Principal / Staff+": "#ffb454",
    "Staff": "#79c0ff",
    "Senior": "#7ee787",
    "Mid-level": "#c9a7ff",
    "Lead / Manager / Director": "#ff7b9c",
    "Executive": "#f5c86b"
  };
  var TECH_FN = { "Engineering": 1, "Data & Research": 1, "Product": 1, "Design": 1, "Security": 1 };
  var TECH_STOP = /(account executive|account manager|account director|account lead|\bsales\b|business development|partnership|\bgtm\b|go-to-market|marketing|communicat|\bbrand\b|creative|producer|recruit|sourcer|talent|human resources|\bhr\b|people (ops|operations|tech|business|partner|experience|team)|attorney|counsel|paralegal|litigation|\btax\b|accountant|accounting|controller|finance|financial|treasury|\baudit\b|compliance|\bbsa\b|chief of staff|executive assistant|administrative|\bcoordinator\b|office |logistics|facilit(y|ies)|data center|technician|\blegal\b|policy|safeguards|enforcement|fraud investigator|customer (success|support|experience)|technical support|product support|support manager|support specialist|field events|events specialist|operations manager|supervisor|enablement|alliances|event security|investor relations|analyst|recruiting)/;
  var TECH_GO = /(engineer|developer|scientist|researcher|research engineer|\bsre\b|site reliability|architect|technical (program|solution|writer|account)|appsec|security|forward deploy|customer engineer|solutions (engineer|architect|consultant|architecture)|\bux\b|user researcher|designer|product manager|product lead|product technology manager|software|hardware|silicon|firmware|\brtl\b|devops)/;

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function isTech(title, fn) {
    var s = String(title).toLowerCase();
    if (TECH_STOP.test(s)) return false;
    if (TECH_FN[fn]) return true;
    return TECH_GO.test(s);
  }

  function bucketOf(title) {
    var s = String(title).toLowerCase();
    if (/\bchief\b|\bvp\b|vice president|\bhead of\b|\bpresident\b/.test(s)) return "Executive";
    if (/\bprincipal\b|\bsenior staff\b|\bsr\.? staff\b|\bstaff\+/.test(s) || (/\bstaff\b/.test(s) && /\blead\b/.test(s))) return "Principal / Staff+";
    if (/\bfounding engineer\b/.test(s)) return "Senior";
    if (/\b(senior|sr\.?)\b/.test(s) && /\bproduct\b/.test(s) && /\bmanager\b/.test(s)) return "Senior";
    if (/\bstaff\b/.test(s)) return "Staff";
    if (/\b(manager|director|lead|supervisor|head)\b/.test(s)) return "Lead / Manager / Director";
    if (/\bsenior\b|\bsr\.?\b/.test(s)) return "Senior";
    return "Mid-level";
  }

  function makeRow(company, title, id, batch, isNew) {
    var ts = Number((BigInt(String(id)) >> 22n) + EPOCH);
    var d = new Date(ts);
    var fn = classifyFn(title);
    return {
      title: title,
      company: company,
      id: String(id),
      ts: ts,
      fn: fn,
      lv: classifyLevel(title),
      bucket: bucketOf(title),
      tech: isTech(title, fn),
      batch: batch || "archive",
      isNew: Boolean(isNew),
      day: d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()),
      dayLabel: MONTHS[d.getUTCMonth()] + " " + d.getUTCDate(),
      when: MONTHS[d.getUTCMonth()] + " " + d.getUTCDate() + " · " + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes())
    };
  }

  // classify the baked-in archive rows too
  ROWS.forEach(function (r) {
    r.bucket = bucketOf(r.title);
    r.tech = isTech(r.title, r.fn);
    r.batch = "archive";
    r.isNew = false;
  });

  // drop stale level filters from older share links
  if (state && state.lvs) {
    Array.from(state.lvs).forEach(function (v) { if (BUCKETS.indexOf(v) === -1) state.lvs.delete(v); });
  }

  var techOnly = true;
  var batches = [];

  function baseRows() { return techOnly ? ROWS.filter(function (r) { return r.tech; }) : ROWS; }

  function fmtDateLabel(d) {
    var parts = String(d).split("-");
    var m = parseInt(parts[1], 10), dd = parseInt(parts[2], 10);
    return (MONTHS[m - 1] || parts[1]) + " " + dd;
  }

  /* ---------- overrides of app.js globals ---------- */

  renderHeader = function () {
    var techRows = ROWS.filter(function (r) { return r.tech; });
    var companies = new Set(ROWS.map(function (r) { return r.company; }));
    var days = new Set(ROWS.map(function (r) { return r.day; }));
    $("#stats").innerHTML = [
      [techRows.length, "tech roles"],
      [ROWS.length, "total roles"],
      [companies.size, "companies"],
      [days.size, "days"]
    ].map(function (pair) { return '<div class="stat"><b>' + pair[0] + '</b><span>' + pair[1] + '</span></div>'; }).join("");
    var newest = ROWS[0], oldest = ROWS[ROWS.length - 1];
    var live = batches.length ? " · live batches: " + batches.length : "";
    $("#footline").innerHTML = "Scraped from <strong>#jobmaxx</strong> (BOUBERS) · archive " + oldest.dayLabel + " → newest " + newest.dayLabel + " UTC · <strong>" + techRows.length + "</strong> tech roles (" + ROWS.length + " total) across <strong>" + companies.size + "</strong> companies" + live + ".";
  };

  renderChips = function () {
    var list = baseRows();
    var fnCounts = {};
    list.forEach(function (r) { fnCounts[r.fn] = (fnCounts[r.fn] || 0) + 1; });

    var toggle = '<button class="chip tech-toggle" id="techToggle" type="button" aria-pressed="' + (techOnly ? "true" : "false") + '" style="--c:#7ee787"><span class="sw"></span>' + (techOnly ? "Tech only" : "All roles") + '<span class="n">' + (techOnly ? list.length : ROWS.length) + '</span></button>';

    $("#fnChips").innerHTML = toggle + FN_ORDER
      .filter(function (f) { return fnCounts[f]; })
      .map(function (f) {
        return '<button class="chip" type="button" data-fn="' + esc(f) + '" aria-pressed="' + (state.fns.has(f) ? "true" : "false") + '" style="--c:' + FN_COLOR[f] + '"><span class="sw"></span>' + esc(f) + '<span class="n">' + fnCounts[f] + '</span></button>';
      }).join("");

    var lvCounts = {};
    list.forEach(function (r) { lvCounts[r.bucket] = (lvCounts[r.bucket] || 0) + 1; });
    $("#lvChips").innerHTML = BUCKETS
      .filter(function (b) { return lvCounts[b]; })
      .map(function (b) {
        return '<button class="chip" type="button" data-lv="' + esc(b) + '" aria-pressed="' + (state.lvs.has(b) ? "true" : "false") + '" style="--c:' + (BUCKET_COLOR[b] || "#8b93a3") + '"><span class="sw"></span>' + esc(b) + '<span class="n">' + lvCounts[b] + '</span></button>';
      }).join("");

    var dayCounts = {}, dayLabel = {};
    list.forEach(function (r) { dayCounts[r.day] = (dayCounts[r.day] || 0) + 1; dayLabel[r.day] = r.dayLabel; });
    $("#dayChips").innerHTML = Object.keys(dayCounts).sort()
      .map(function (d) {
        return '<button class="chip" type="button" data-day="' + d + '" aria-pressed="' + (state.days.has(d) ? "true" : "false") + '" style="--c:#79c0ff">' + dayLabel[d] + '<span class="n">' + dayCounts[d] + '</span></button>';
      }).join("");
  };

  renderSidebars = function () {
    var list = baseRows();
    var co = {};
    list.forEach(function (r) { co[r.company] = (co[r.company] || 0) + 1; });
    var top = Object.keys(co).sort(function (a, b) { return co[b] - co[a] || a.localeCompare(b); }).slice(0, 9);
    var max = co[top[0]] || 1;
    $("#topco").innerHTML = top.map(function (c) {
      return '<button class="bar" type="button" data-co="' + esc(c) + '">' +
        '<span class="fill" style="width:' + Math.max(6, (co[c] / max) * 100) + '%"></span>' +
        '<b>' + esc(c) + '</b><span class="n">' + co[c] + '</span></button>';
    }).join("");

    var fn = {};
    list.forEach(function (r) { fn[r.fn] = (fn[r.fn] || 0) + 1; });
    var fns = FN_ORDER.filter(function (f) { return fn[f]; }).sort(function (a, b) { return fn[b] - fn[a]; });
    var fmax = fn[fns[0]] || 1;
    $("#fnbars").innerHTML = fns.map(function (f) {
      return '<button class="bar" type="button" data-fnbar="' + esc(f) + '">' +
        '<span class="fill" style="width:' + Math.max(6, (fn[f] / fmax) * 100) + '%;background:linear-gradient(90deg,' + FN_COLOR[f] + '33,' + FN_COLOR[f] + '0a)"></span>' +
        '<b>' + esc(f) + '</b><span class="n">' + fn[f] + '</span></button>';
    }).join("");
  };

  currentList = function () {
    var q = state.q.trim().toLowerCase();
    var list = ROWS.filter(function (r) {
      if (techOnly && !r.tech) return false;
      if (q && !(r.title + " " + r.company).toLowerCase().includes(q)) return false;
      if (state.co && r.company !== state.co) return false;
      if (state.fns.size && !state.fns.has(r.fn)) return false;
      if (state.lvs.size && !state.lvs.has(r.bucket)) return false;
      if (state.days.size && !state.days.has(r.day)) return false;
      return true;
    });
    var s = state.sort;
    return list.slice().sort(function (a, b) {
      if (s === "old") return a.ts - b.ts;
      if (s === "co") return a.company.localeCompare(b.company) || b.ts - a.ts;
      if (s === "ti") return a.title.localeCompare(b.title);
      return b.ts - a.ts;
    });
  };

  cardHTML = function (r) {
    var color = FN_COLOR[r.fn] || "#8b93a3";
    return '<a class="card' + (r.isNew ? " is-new" : "") + '" style="--c:' + color + '" href="' + postURL(r.id) + '" target="_blank" rel="noopener noreferrer">' +
      '<div class="top">' +
        '<span class="co"><i></i>' + esc(r.company) + '</span>' +
        '<span class="when">' + (r.isNew ? '<em class="newtag">NEW</em>' : '') + r.when + '</span>' +
      '</div>' +
      '<h3>' + esc(r.title) + '</h3>' +
      '<div class="tags">' +
        '<span class="tag fn">' + esc(r.fn) + '</span>' +
        '<span class="tag lv">' + esc(r.bucket) + '</span>' +
      '</div>' +
    '</a>';
  };

  render = function () {
    var list = currentList();
    $("#grid").innerHTML = list.map(cardHTML).join("");
    $("#empty").hidden = list.length > 0;
    $("#count").innerHTML = "<b>" + list.length + "</b> of " + ROWS.length + " roles" +
      (techOnly ? " · tech only" : " · all functions") +
      (state.co ? " · " + esc(state.co) : "") +
      (state.fns.size ? " · " + Array.from(state.fns).map(esc).join(", ") : "") +
      (state.lvs.size ? " · " + Array.from(state.lvs).map(esc).join(", ") : "");
    document.querySelectorAll("[data-fn]").forEach(function (el) { el.setAttribute("aria-pressed", state.fns.has(el.dataset.fn)); });
    document.querySelectorAll("[data-lv]").forEach(function (el) { el.setAttribute("aria-pressed", state.lvs.has(el.dataset.lv)); });
    document.querySelectorAll("[data-day]").forEach(function (el) { el.setAttribute("aria-pressed", state.days.has(el.dataset.day)); });
    $("#company").value = state.co;
    $("#sort").value = state.sort;
    $("#q").value = state.q;
    syncHash();
  };

  /* ---------- latest daily digest panel ---------- */

  function renderDigest() {
    var host = document.getElementById("digest");
    if (!host) return;
    if (!batches.length) { host.hidden = true; return; }
    var latest = batches.slice().sort(function (a, b) { return b.date.localeCompare(a.date); })[0];
    var rows = latest.rows.slice().sort(function (a, b) { return b.ts - a.ts; });
    if (!rows.length) { host.hidden = true; return; }
    var html = '<div class="dhead"><h4>Latest daily digest — ' + esc(fmtDateLabel(latest.date)) +
      '<span>' + rows.length + ' tech roles</span></h4>' +
      '<span class="dsub">appended automatically by the 9:00 AM EST jobmaxx digest · ' +
      '<a href="https://discord.com/channels/1201599379795087360/1582213796120756407" target="_blank" rel="noopener noreferrer">#jobmaxx-summary ↗</a></span></div>';
    BUCKETS.forEach(function (b) {
      var list = rows.filter(function (r) { return r.bucket === b; });
      if (!list.length) return;
      var byCo = {};
      list.forEach(function (r) { (byCo[r.company] = byCo[r.company] || []).push(r.title); });
      var cos = Object.keys(byCo).sort(function (x, y) { return byCo[y].length - byCo[x].length || x.localeCompare(y); });
      html += '<div class="dgrp"><div class="dgt">' + esc(b) + '<span>' + list.length + '</span></div>';
      cos.forEach(function (c) {
        var titles = byCo[c];
        var shown = titles.slice(0, 3).join(" · ") + (titles.length > 3 ? " · +" + (titles.length - 3) + " more" : "");
        html += '<div class="drow"><button type="button" class="dco" data-co="' + esc(c) + '">' + esc(c) + '</button> ×' + titles.length + ' — <span>' + esc(shown) + '</span></div>';
      });
      html += '</div>';
    });
    host.innerHTML = html;
    host.hidden = false;
  }

  /* ---------- live batches from ChudBackend KV ---------- */

  async function loadBackend() {
    if (typeof ChudBackend === "undefined") return;
    try {
      var db = ChudBackend.init(SLUG);
      var entries = await db.kv.all();
      var keys = Object.keys(entries || {}).filter(function (k) { return /^batch:\d{4}-\d{2}-\d{2}$/.test(k); }).sort();
      if (!keys.length) return;
      var latestDate = keys[keys.length - 1].slice(6);
      var seenId = new Set(), seenTC = new Set();
      ROWS.forEach(function (r) {
        seenId.add(r.id);
        seenTC.add(r.title.toLowerCase() + "|" + r.company.toLowerCase());
      });
      keys.forEach(function (key) {
        var val = entries[key];
        var date = key.slice(6);
        if (!val || !Array.isArray(val.rows)) return;
        var rows = [];
        val.rows.forEach(function (raw) {
          if (!Array.isArray(raw) || raw.length < 3) return;
          var company = String(raw[0]), title = String(raw[1]), id = String(raw[2]);
          var tc = title.toLowerCase() + "|" + company.toLowerCase();
          if (seenId.has(id) || seenTC.has(tc)) return;
          seenId.add(id);
          seenTC.add(tc);
          var r = makeRow(company, title, id, date, date === latestDate);
          rows.push(r);
          ROWS.push(r);
        });
        batches.push({ key: key, date: date, updatedAt: val.updatedAt || null, rows: rows });
      });
      ROWS.sort(function (a, b) { return b.ts - a.ts; });
      renderHeader();
      renderChips();
      renderCompanySelect();
      renderSidebars();
      renderDigest();
      render();
    } catch (err) {
      console.warn("[jobmaxx-board] live batches unavailable:", err);
    }
  }

  /* ---------- boot ---------- */

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("#techToggle") : null;
    if (!t) return;
    techOnly = !techOnly;
    renderChips();
    renderSidebars();
    render();
  });

  renderHeader();
  renderChips();
  renderCompanySelect();
  renderSidebars();
  render();
  renderDigest();
  loadBackend();
})();
