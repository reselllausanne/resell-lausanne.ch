/**
 * BFCM public annex — blur tease + countdown + early access.
 * Not the email size landing.
 */
(function () {
  'use strict';

  var root = document.querySelector('[data-bfcm-early]');
  if (!root) return;

  var unlockAtRaw = (root.getAttribute('data-unlock-at') || '').trim();
  var unlocked = root.getAttribute('data-unlocked') === '1';
  var collectionUrl = root.getAttribute('data-collection-url') || '/collections/black-friday';
  var cdD = root.querySelector('[data-cd-d]');
  var cdH = root.querySelector('[data-cd-h]');
  var cdM = root.querySelector('[data-cd-m]');
  var cdS = root.querySelector('[data-cd-s]');

  if (unlocked) return;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  var unlockMs = parseInt(root.getAttribute('data-unlock-ts') || '', 10) * 1000;
  if (isNaN(unlockMs)) unlockMs = Date.parse(String(unlockAtRaw).replace(' ', 'T'));
  if (isNaN(unlockMs)) {
    var m = String(unlockAtRaw).match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (m) unlockMs = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime();
  }
  if (isNaN(unlockMs)) return;

  function tick() {
    var diff = Math.max(0, unlockMs - Date.now());
    var s = Math.floor(diff / 1000);
    var d = Math.floor(s / 86400);
    s -= d * 86400;
    var h = Math.floor(s / 3600);
    s -= h * 3600;
    var mi = Math.floor(s / 60);
    s -= mi * 60;
    if (cdD) cdD.textContent = pad2(d);
    if (cdH) cdH.textContent = pad2(h);
    if (cdM) cdM.textContent = pad2(mi);
    if (cdS) cdS.textContent = pad2(s);
    if (diff <= 0) {
      clearInterval(timer);
      window.location.href = collectionUrl;
    }
  }
  tick();
  var timer = setInterval(tick, 1000);
})();
