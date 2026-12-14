/* Thin top loading bar: shows while the page loads, then completes and fades out. */
(function () {
  var bar = document.createElement('div');
  bar.id = 'smail-loading-bar';
  bar.setAttribute('aria-hidden', 'true');
  var css = document.createElement('style');
  css.textContent =
    '#smail-loading-bar{position:fixed;top:0;left:0;height:3px;width:0;z-index:2000;pointer-events:none;' +
    'background:linear-gradient(90deg,#cc3333,#eb5454);box-shadow:0 0 8px rgba(235,84,84,.7);' +
    'transition:width .35s ease,opacity .4s ease;}' +
    '[dir=rtl] #smail-loading-bar{left:auto;right:0;}';
  document.head.appendChild(css);
  document.documentElement.appendChild(bar);
  var w = 0, done = false;
  function step() {
    if (done) return;
    w += (90 - w) * 0.08;           // ease toward 90% until the page finishes
    bar.style.width = w + '%';
    setTimeout(step, 200);
  }
  requestAnimationFrame(function () { bar.style.width = '15%'; w = 15; step(); });
  function finish() {
    if (done) return; done = true;
    bar.style.width = '100%';
    setTimeout(function () { bar.style.opacity = '0'; }, 350);
    setTimeout(function () { bar.remove(); }, 800);
  }
  if (document.readyState === 'complete') finish();
  else window.addEventListener('load', finish);
  setTimeout(finish, 10000); // safety net
})();
