/* New Year greeting popup for the homepage.
 *
 * Shows once per visit between SHOW_FROM and SHOW_UNTIL, then stops by itself.
 * To preview it on any date, open the homepage with ?preview=newyear on the end.
 * To remove it, delete its <script> line from index.html and delete this file.
 */
(function () {
  var SHOW_FROM = new Date('2026-12-31T00:00:00+03:00');   // Uganda time
  var SHOW_UNTIL = new Date('2027-01-08T00:00:00+03:00');  // the end of 7 January
  var SEEN_KEY = 'bsjs_newyear_2027_seen';

  var preview = /[?&]preview=newyear(&|$)/.test(window.location.search);
  var now = new Date();
  if (!preview && (now < SHOW_FROM || now >= SHOW_UNTIL)) return;

  // Storage can be blocked by the browser; the greeting should still work.
  try {
    if (!preview && sessionStorage.getItem(SEEN_KEY)) return;
  } catch (e) { /* carry on */ }

  var dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') return;

  var style = document.createElement('style');
  style.textContent = [
    '#bsny{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;',
    'margin:0;padding:16px;border:0;box-sizing:border-box;background:transparent;overflow:hidden;',
    'font-family:Montserrat,sans-serif;color:#fff;}',
    '#bsny[open]{display:flex;align-items:center;justify-content:center;}',
    '#bsny::backdrop{background:rgba(13,26,69,0.82);}',
    '#bsny *{box-sizing:border-box;}',
    '#bsny canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;}',
    '#bsny-card{position:relative;width:100%;max-width:560px;max-height:100%;',
    'border-radius:16px;border:1px solid rgba(245,194,82,0.45);border-top:4px solid #D32F2F;',
    'background:linear-gradient(160deg,rgba(32,53,128,0.86),rgba(13,26,69,0.9));',
    'box-shadow:0 24px 70px rgba(0,0,0,0.45);animation:bsny-in 0.6s ease-out both;',
    'display:flex;flex-direction:column;}',
    '#bsny-body{overflow-y:auto;padding:36px 36px 32px;text-align:center;}',
    '#bsny-logo{display:inline-block;background:#fff;border-radius:12px;padding:10px 16px;margin:0 0 22px;}',
    '#bsny-logo img{display:block;width:170px;height:auto;}',
    '#bsny h2{margin:0;color:#fff;font-family:inherit;font-weight:800;line-height:1.15;',
    'font-size:clamp(1.5rem,6vw,2.3rem);letter-spacing:0;}',
    '#bsny-year{display:block;color:#F5C252;font-weight:900;line-height:1.05;',
    'font-size:clamp(4rem,17vw,6.5rem);text-shadow:0 0 28px rgba(232,160,32,0.45);',
    'animation:bsny-pop 0.9s cubic-bezier(0.175,0.885,0.32,1.275) 0.35s both;}',
    '#bsny p{margin:14px 0 0;color:#E4E9F7;font-size:0.95rem;line-height:1.65;font-weight:500;}',
    '#bsny p.bsny-sign{color:#F5C252;font-weight:700;}',
    '#bsny button{font-family:inherit;cursor:pointer;border:0;color:#fff;}',
    '#bsny button:focus-visible{outline:3px solid #F5C252;outline-offset:3px;}',
    '#bsny-go{margin:24px 0 0;padding:13px 28px;border-radius:8px;background:#D32F2F;',
    'font-size:0.95rem;font-weight:700;transition:background 0.2s;}',
    '#bsny-go:hover{background:#B71C1C;}',
    '#bsny-x{position:absolute;top:10px;right:10px;z-index:1;width:44px;height:44px;padding:0;',
    'border-radius:50%;background:rgba(255,255,255,0.16);display:flex;align-items:center;',
    'justify-content:center;transition:background 0.2s;}',
    '#bsny-x:hover{background:#D32F2F;}',
    '@keyframes bsny-in{from{opacity:0;transform:translateY(24px);}}',
    '@keyframes bsny-pop{from{opacity:0;transform:scale(0.8);}}',
    '@media(max-width:480px){#bsny-body{padding:28px 20px 24px;}#bsny-logo img{width:140px;}',
    '#bsny p{font-size:0.9rem;}}',
    '@media(prefers-reduced-motion:reduce){#bsny-card,#bsny-year{animation:none;}}'
  ].join('');
  document.head.appendChild(style);

  dialog.id = 'bsny';
  dialog.setAttribute('aria-labelledby', 'bsny-title');
  dialog.innerHTML = [
    '<canvas aria-hidden="true"></canvas>',
    '<div id="bsny-card">',
    '<button id="bsny-x" type="button" aria-label="Close greeting">',
    '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">',
    '<path d="M3 3l12 12M15 3L3 15" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
    '</button>',
    '<div id="bsny-body">',
    '<div id="bsny-logo"><img src="logo.webp" width="1240" height="667" alt="Bright Sparks Junior School"></div>',
    '<h2 id="bsny-title">Happy New Year <span id="bsny-year">2027</span></h2>',
    '<p>2026 has given us a lot of new things and taken a great deal, but we have braved all the odds. ',
    'By God’s sheer grace, we are here.</p>',
    '<p>Wishing you a year filled with new hopes, joys, and beginnings. May this year bring you success, ',
    'happiness, and prosperity. Cheers to a wonderful 2027!</p>',
    '<p class="bsny-sign">Bright Sparks Junior School</p>',
    '<button id="bsny-go" type="button">Continue to website</button>',
    '</div></div>'
  ].join('');
  document.body.appendChild(dialog);

  var root = document.documentElement;
  var oldOverflow = root.style.overflow;
  var frame = 0;

  function close() { dialog.close(); }

  dialog.querySelector('#bsny-x').addEventListener('click', close);
  dialog.querySelector('#bsny-go').addEventListener('click', close);
  dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });
  // Keep Esc from also closing whatever the homepage has open underneath.
  dialog.addEventListener('keydown', function (e) { e.stopPropagation(); });
  dialog.addEventListener('close', function () {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    root.style.overflow = oldOverflow;
    dialog.remove();
    style.remove();
  });

  // ── Fireworks ──────────────────────────────────────────────────────────
  var canvas = dialog.querySelector('canvas');
  var ctx = canvas.getContext('2d');
  var colours = ['#D32F2F', '#F5C252', '#2E8B57', '#3B9FD4', '#FFFFFF'];
  var sparks = [];
  var width = 0, height = 0, last = 0, nextBurst = 500;

  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function burst(x, y) {
    var colour = colours[Math.floor(Math.random() * colours.length)];
    for (var i = 0; i < 60; i++) {
      var angle = Math.random() * 2 * Math.PI;
      var speed = Math.random() * 5 + 2;
      sparks.push({
        x: x, y: y, colour: colour, alpha: 1,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        decay: Math.random() * 0.01 + 0.007
      });
    }
  }

  function draw(time) {
    // Steps are measured in 60ths of a second, so fast screens don't speed it up.
    var step = last ? Math.min((time - last) / 16.67, 3) : 1;
    last = time;
    nextBurst -= step * 16.67;
    if (nextBurst <= 0) {
      burst(Math.random() * width, Math.random() * height * 0.55);
      nextBurst = 350 + Math.random() * 500;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    sparks = sparks.filter(function (s) {
      var drag = Math.pow(0.98, step);
      s.vx *= drag;
      s.vy = s.vy * drag + 0.05 * step;
      s.x += s.vx * step;
      s.y += s.vy * step;
      s.alpha -= s.decay * step;
      if (s.alpha <= 0) return false;
      ctx.globalAlpha = s.alpha;
      ctx.strokeStyle = s.colour;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 3, s.y - s.vy * 3);
      ctx.stroke();
      return true;
    });
    frame = requestAnimationFrame(draw);
  }

  dialog.showModal();
  root.style.overflow = 'hidden';
  try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* carry on */ }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    resize();
    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(draw);
  }
})();
