/* ==========================================================================
   EduSAT Academy — Space-Lab Motion & Interactive Layer
   Presentation only: catalog data, translations, and simulations stay intact.
   ========================================================================== */
(function () {
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;


  /* 2. Glowing Sphere + 3 Orbits + Floating Bubbling Flasks */
  function flaskSvg(cls) {
    var isF1 = cls === 'f1';
    var gradId = isF1 ? 'fxLiqViolet' : 'fxLiqCyan';
    var stopA = isF1 ? '#a78bfa' : '#34d399';
    var stopB = isF1 ? '#6d4cff' : '#0ea5e9';
    var strokeC = isF1 ? '#c4b5fd' : '#67e8f9';
    return (
      '<svg class="fx-flask ' + cls + '" viewBox="0 0 84 96" fill="none" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="' + gradId + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + stopA + '" stop-opacity="0.9"/>' +
      '<stop offset="100%" stop-color="' + stopB + '" stop-opacity="0.72"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<g>' +
      '<path d="M31 12h22M35 12v20L17 70a10 10 0 0 0 9 14h32a10 10 0 0 0 9-14L49 32V12" stroke="' + strokeC + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="rgba(167,139,250,0.08)"/>' +
      '<path d="M23 59l-4 11a7 7 0 0 0 6.5 9.5h33a7 7 0 0 0 6.5-9.5l-4-11c-8 4-14-3-19 0s-11 3-19 0Z" fill="url(#' + gradId + ')"/>' +
      '<circle class="bub b1" cx="35" cy="65" r="3.1" fill="#ffffff" fill-opacity="0.88"/>' +
      '<circle class="bub b2" cx="46" cy="68" r="2.3" fill="#e0f2fe" fill-opacity="0.9"/>' +
      '<circle class="bub b3" cx="41" cy="60" r="2.7" fill="#ddd6fe" fill-opacity="0.9"/>' +
      '</g>' +
      '</svg>'
    );
  }

  function heroStage() {
    var hero = document.querySelector('.ed-hero');
    var sandbox = hero && hero.querySelector('.ed-sandbox');
    if (!hero) return;

    if (!hero.querySelector('.fx-orb-stage')) {
      var stage = document.createElement('div');
      stage.className = 'fx-orb-stage';
      stage.setAttribute('aria-hidden', 'true');
      stage.innerHTML =
        '<div class="fx-orbit o2"></div>' +
        '<div class="fx-orbit o1"></div>' +
        '<div class="fx-orbit o3"></div>' +
        '<div class="fx-orb"></div>';
      hero.appendChild(stage);

      if (fine && !still) {
        var raf = 0;
        var px = 0;
        var py = 0;
        hero.addEventListener('pointermove', function (e) {
          var r = hero.getBoundingClientRect();
          px = ((e.clientX - r.left) / r.width - 0.5) * 26;
          py = ((e.clientY - r.top) / r.height - 0.5) * 18;
          if (raf) return;
          raf = requestAnimationFrame(function () {
            stage.style.setProperty('--px', px.toFixed(1) + 'px');
            stage.style.setProperty('--py', py.toFixed(1) + 'px');
            raf = 0;
          });
        }, { passive: true });
        hero.addEventListener('pointerleave', function () {
          stage.style.setProperty('--px', '0px');
          stage.style.setProperty('--py', '0px');
        });
      }
    }

    if (sandbox && !sandbox.querySelector('.fx-flask-layer')) {
      var flasks = document.createElement('div');
      flasks.className = 'fx-flask-layer';
      flasks.setAttribute('aria-hidden', 'true');
      flasks.innerHTML = flaskSvg('f1') + flaskSvg('f2');
      sandbox.appendChild(flasks);
    }
  }

  /* 3. Smooth numeric count-up for Hero KPI counters */
  function countUpKpis() {
    if (still) return;
    var nums = document.querySelectorAll('.ed-kpi-num');
    nums.forEach(function (el) {
      var target = parseInt(el.textContent || '0', 10);
      if (!target || target <= 0) return;
      var duration = 680;
      var start = performance.now();
      el.textContent = '0';
      function step(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
      }
      requestAnimationFrame(step);
    });
  }

  /* 4. Slowly Drifting Twinkling Starfield Canvas */
  function starField() {
    if (document.getElementById('fxStars')) return;
    var c = document.createElement('canvas');
    c.id = 'fxStars';
    c.setAttribute('aria-hidden', 'true');
    document.body.prepend(c);

    var ctx = c.getContext('2d');
    if (!ctx) return;

    var stars = [];
    var w = 0;
    var h = 0;
    var last = 0;
    var colorA = '#c4b5fd';
    var colorB = '#67e8f9';
    var colorC = '#ffffff';

    function readColors() {
      var cs = getComputedStyle(document.documentElement);
      colorA = cs.getPropertyValue('--fx-star-a').trim() || colorA;
      colorB = cs.getPropertyValue('--fx-star-b').trim() || colorB;
      colorC = cs.getPropertyValue('--fx-star-c').trim() || colorC;
    }

    function resize() {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      stars = [];
      var count = still ? 36 : Math.min(115, Math.max(48, Math.floor((w * h) / 14500)));
      for (var i = 0; i < count; i++) {
        var big = Math.random() > 0.84;
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.35) * 0.09,
          vy: -(Math.random() * 0.18 + 0.05),
          r: big ? Math.random() * 1.3 + 1.4 : Math.random() * 1.1 + 0.5,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.0014 + 0.0007,
          tint: i % 5 === 0 ? 1 : i % 3 === 0 ? 2 : 0,
          big: big
        });
      }
    }

    function render(t) {
      if (!still) requestAnimationFrame(render);
      if (document.hidden || (t - last < 28 && !still)) return;
      last = t;
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        if (!still) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -8) {
            s.y = h + 8;
            s.x = Math.random() * w;
          }
          if (s.x < -8) s.x = w + 8;
          else if (s.x > w + 8) s.x = -8;
        }

        var alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        var fill = s.tint === 1 ? colorB : s.tint === 2 ? colorC : colorA;

        if (s.big) {
          ctx.globalAlpha = alpha * 0.22;
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('labtheme', readColors);
    readColors();
    resize();
    requestAnimationFrame(render);
  }

  /* 5. Ambient Pointer Glow */
  function spotlight() {
    if (!fine || still || document.getElementById('fxSpot')) return;
    var s = document.createElement('div');
    s.id = 'fxSpot';
    s.setAttribute('aria-hidden', 'true');
    document.body.prepend(s);
    var raf = 0;
    var cx = 0;
    var cy = 0;
    window.addEventListener('pointermove', function (e) {
      cx = e.clientX;
      cy = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        s.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
        raf = 0;
      });
    }, { passive: true });
  }

  /* 6. Scroll Reading Progress Indicator */
  function progressBar() {
    if (document.getElementById('fxProgress')) return;
    var bar = document.createElement('div');
    bar.id = 'fxProgress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var frame = 0;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      frame = 0;
    }
    window.addEventListener('scroll', function () {
      if (!frame) frame = requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* 7. Scroll & Filter Stagger Reveals */
  function revealAndGroupMotion() {
    if (still || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fx-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -24px 0px' });

    document.querySelectorAll('.ed-rail, .ed-feed-head').forEach(function (el, i) {
      el.classList.add('fx-reveal');
      el.style.setProperty('--d', i * 0.06 + 's');
      io.observe(el);
    });

    document.querySelectorAll('#grid .sim').forEach(function (el, i) {
      el.classList.add('fx-reveal');
      el.style.setProperty('--d', (i % 4) * 0.045 + 's');
      io.observe(el);
    });

    var grid = document.getElementById('grid');
    if (grid && 'MutationObserver' in window) {
      var gm = new MutationObserver(function () {
        var heads = grid.querySelectorAll('.ed-group-head:not(.fx-group-in)');
        heads.forEach(function (head, idx) {
          head.style.animationDelay = Math.min(idx, 8) * 35 + 'ms';
          head.classList.add('fx-group-in');
        });
        grid.querySelectorAll('.sim.fx-reveal:not([hidden])').forEach(function (card) {
          var rect = card.getBoundingClientRect();
          if (rect.top < window.innerHeight + 120) {
            card.classList.add('fx-in');
            io.unobserve(card);
          }
        });
      });
      gm.observe(grid, { childList: true });
    }
  }

  /* 8. Smooth Scroll-into-Feed when user picks a curriculum section or topic in Sidebar */
  function sidebarScrollPolish() {
    if (still) return;
    var catalog = document.getElementById('catalog');
    var rail = document.querySelector('.ed-rail');
    if (!catalog || !rail) return;

    rail.addEventListener('click', function (e) {
      var btn = e.target.closest('.ed-rail-sec-btn, .ed-rail-subj-btn, .ed-kind-btn');
      if (!btn) return;
      var rect = catalog.getBoundingClientRect();
      if (rect.top < 20) {
        catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* 9. Tactile 3D Perspective Card Tilt + Cursor Highlight */
  function cardTilt() {
    if (!fine || still) return;
    var grid = document.getElementById('grid');
    if (!grid) return;

    grid.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.sim');
      if (!card) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      card.style.setProperty('--ry', ((x - 0.5) * 4.5).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - y) * 4.5).toFixed(2) + 'deg');
    }, { passive: true });

    grid.addEventListener('pointerout', function (e) {
      var card = e.target.closest && e.target.closest('.sim');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    });
  }

  function init() {
    heroStage();
    countUpKpis();
    starField();
    spotlight();
    progressBar();
    revealAndGroupMotion();
    sidebarScrollPolish();
    cardTilt();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
