/* Hotspots: link each numbered dot to its legend line, and tap to open a tip on touch screens. */
function mcGuideInit() {
  document.querySelectorAll(".mc-hot").forEach(function (fig) {
    if (fig.dataset.ready) return;
    fig.dataset.ready = "1";
    var legend = fig.nextElementSibling;
    while (legend && !(legend.classList && legend.classList.contains("mc-hotlegend"))) legend = legend.nextElementSibling;
    var dots = fig.querySelectorAll(".mc-hotdot");
    function mark(n, on) {
      dots.forEach(function (d) { d.classList.toggle("on", on && d.dataset.n === n); });
      if (legend) legend.querySelectorAll("li").forEach(function (li) { li.classList.toggle("on", on && li.dataset.n === n); });
    }
    dots.forEach(function (d) {
      d.addEventListener("mouseenter", function () { mark(d.dataset.n, true); });
      d.addEventListener("mouseleave", function () { mark(d.dataset.n, false); });
      d.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = d.classList.contains("open");
        dots.forEach(function (x) { x.classList.remove("open"); });
        if (!open) d.classList.add("open");
        mark(d.dataset.n, !open);
      });
    });
    if (legend) legend.querySelectorAll("li").forEach(function (li) {
      li.addEventListener("mouseenter", function () { mark(li.dataset.n, true); });
      li.addEventListener("mouseleave", function () { mark(li.dataset.n, false); });
    });
    document.addEventListener("click", function () { dots.forEach(function (x) { x.classList.remove("open"); }); mark("", false); });
  });
  if (window.mcWalkInit) window.mcWalkInit();
}
if (window.document$) window.document$.subscribe(mcGuideInit); else document.addEventListener("DOMContentLoaded", mcGuideInit);

/* Walkthrough player: cross-fades frames, plays while on screen, pauses on request. */
window.mcWalkInit = function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".mc-walk").forEach(function (w) {
    if (w.dataset.ready) return;
    w.dataset.ready = "1";
    var ms = parseInt(w.dataset.interval || "4200", 10);
    w.style.setProperty("--mc-walk-ms", ms + "ms");
    var frames = w.querySelectorAll(".mc-walk-frame");
    var items = w.querySelectorAll(".mc-walk-steps li");
    var btn = w.querySelector(".mc-walk-play");
    var i = 0, timer = null, wanted = !reduce, visible = false;
    function show(n) {
      i = (n + frames.length) % frames.length;
      frames.forEach(function (f, k) { f.classList.toggle("is-on", k === i); });
      items.forEach(function (li, k) {
        li.classList.toggle("is-on", k === i); li.classList.toggle("done", k < i);
        var fill = li.querySelector(".mc-walk-fill"); if (fill) { fill.style.animation = "none"; void fill.offsetWidth; fill.style.animation = ""; }
      });
    }
    function tick() { show(i + 1); }
    function sync() {
      var on = wanted && visible;
      w.classList.toggle("playing", on);
      if (on && !timer) timer = setInterval(tick, ms);
      if (!on && timer) { clearInterval(timer); timer = null; }
      btn.textContent = wanted ? "Pause" : "Play"; btn.setAttribute("aria-label", btn.textContent);
    }
    btn.addEventListener("click", function () { wanted = !wanted; sync(); });
    items.forEach(function (li, k) { li.querySelector("button").addEventListener("click", function () { show(k); if (timer) { clearInterval(timer); timer = null; } sync(); }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; sync(); }, { threshold: 0.35 }).observe(w);
    else { visible = true; sync(); }
    sync();
  });
};
if (document.readyState !== "loading") window.mcWalkInit();
