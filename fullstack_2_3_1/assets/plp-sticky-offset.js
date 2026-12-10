(function () {
  var root = document.documentElement;
  var raf = 0;
  function update() {
    raf = 0;
    var h = document.querySelector('.section-header') || document.querySelector('header');
    var top = 0;
    if (h) {
      var bottom = Math.round(h.getBoundingClientRect().bottom);
      top = Math.max(0, bottom - 1);
    }
    root.style.setProperty('--plp-sticky-top', top + 'px');
    var bars = document.querySelectorAll('.main-collection__toolbar-sheet');
    for (var i = 0; i < bars.length; i++) {
      var r = bars[i].getBoundingClientRect();
      bars[i].classList.toggle('is-stuck', r.top <= top + 1.5 && r.bottom > 0);
    }
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  document.addEventListener('scroll', schedule, { passive: true, capture: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', update);
  update();
})();
