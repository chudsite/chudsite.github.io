/* THE HUZZ DIVISION — live inbound counter + orbital feed */
(function () {
  "use strict";

  var REDUCE = false;
  try { REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var num = document.getElementById("huzzNum");
  var meter = document.getElementById("huzzMeter");
  var note = document.getElementById("huzzNote");
  var hero = document.getElementById("heroHuzz");
  var feed = document.getElementById("huzzFeed");

  var count = 1204;

  var lines = [
    "huzz detected at 3 o'clock. he did not look up.",
    "huzz density rising on the east side of the district.",
    "he held a door. huzz count doubled in under two seconds.",
    "a huzz said \u2018hi\u2019. he said \u2018hey\u2019. she is still thinking about it.",
    "sensors confirm the cause: it is the glasses.",
    "the huzz are not a threat. they are a weather system.",
    "he mentioned the dogs. huzz inbound, all lanes.",
    "twenty dogs, zero effort, infinite huzz.",
    "huzz reported orbiting at a respectful distance. department takes no action.",
    "he is, and this is confirmed, completely unaware."
  ];

  function fmt(n) { return Number(n).toLocaleString("en-US"); }

  function paint() {
    if (num) num.textContent = fmt(count);
    if (hero) hero.textContent = fmt(count);
    if (meter) {
      var pct = Math.min(100, Math.round((Math.log10(count + 1) / 3.1) * 100));
      meter.style.width = pct + "%";
    }
    if (note) {
      note.textContent = count > 2000
        ? "the department has requested backup and been refused"
        : count > 1500
          ? "the huzz array is at capacity. it does not have a capacity."
          : "stable and frankly ideal";
    }
  }

  paint();

  if (!REDUCE) {
    setInterval(function () {
      count += 3 + Math.floor(Math.random() * 17);
      paint();
    }, 950);
  }

  /* --- rotating feed --- */
  if (feed) {
    var i = 0;
    setInterval(function () {
      i = (i + 1) % lines.length;
      var li = feed.querySelector("li");
      if (!li) return;
      li.classList.remove("is-on");
      setTimeout(function () {
        li.textContent = lines[i];
        li.classList.add("is-on");
      }, 420);
    }, 3600);
  }
})();
