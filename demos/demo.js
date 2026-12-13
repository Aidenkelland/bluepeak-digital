/* BluePeak demo pages: before/after slider and the mobile call-to-action. */
(function () {
  'use strict';
  document.querySelectorAll('.ba').forEach(function (ba) {
    var range = ba.querySelector('.ba-range');
    if (!range) return;
    function sync() { ba.style.setProperty('--pos', range.value + '%'); }
    function fromPointer(e) {
      var r = ba.getBoundingClientRect();
      range.value = Math.round(Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100)));
      sync();
    }
    var dragging = false;
    // Tap or drag anywhere on the picture, with mouse or finger
    ba.addEventListener('pointerdown', function (e) { dragging = true; fromPointer(e); e.preventDefault(); range.focus({ preventScroll: true }); });
    window.addEventListener('pointermove', function (e) { if (dragging) fromPointer(e); });
    window.addEventListener('pointerup', function () { dragging = false; });
    window.addEventListener('pointercancel', function () { dragging = false; });
    range.addEventListener('input', sync);
    sync();
  });

  // Hide the floating button near the top of the page and while the assistant is on screen
  var cta = document.querySelector('.d-mcta');
  var assistant = document.getElementById('assistant');
  var hero = document.querySelector('.d-hero');
  if (cta && assistant && 'IntersectionObserver' in window) {
    var heroVisible = true, assistantVisible = false;
    var update = function () { cta.classList.toggle('is-hidden', heroVisible || assistantVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }, { threshold: 0.35 }).observe(hero);
    new IntersectionObserver(function (e) { assistantVisible = e[0].isIntersecting; update(); }, { threshold: 0.15 }).observe(assistant);
    update();
  }
})();
