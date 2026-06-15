/* ============================================================
   gummy-decorations.js — capa de gominolas «Gimme Gummy»
   ------------------------------------------------------------
   Inyecta las gominolas SVG glossy del tema Gummy:
   1) un fondo de gominolas que se mueven/giran (sólo Inicio + juegos;
      en Logros/Estadísticas/Ajustes sólo un marco en los bordes),
   2) reemplaza iconos/emojis planos por gominolas (fichas, dificultad,
      métricas, temas, logros, nivel).

   Es JS «vanilla» sin dependencias. Funciona junto a gummy.css.
   Las clases que busca (.game-tile, .tile-icon, .difficulty-btn,
   .metric-card, .topic-row, .topic-emoji, .achievement-card, .ach-badge,
   .hero-icon, .home-title, .achievement-grid, .metric-row, .setting-row)
   son las REALES de Espanol-Games. Si tu DOM difiere, ajusta los
   selectores en CONFIG y en decorate().

   USO (ver README):
     <script src="gummy-decorations.js"></script>
     <script>GummyDecor.init({ scrollSelector: '.app-scroll' });</script>
   o como módulo:  import { init } from './gummy-decorations.js'; init({...});
   ============================================================ */
(function (global) {
  'use strict';

  // [claro, medio, oscuro] por color de gominola
  var C = {
    orange: ['#ffe0b0', '#ff9a3d', '#ef6f12'],
    red:    ['#ffc6d2', '#ff6f8f', '#e23a64'],
    pink:   ['#ffc8ee', '#ff5ec0', '#d426a0'],
    purple: ['#e6ccff', '#b07bff', '#8a4ff0'],
    blue:   ['#c8efff', '#5ec8ff', '#2aa6ef'],
    green:  ['#d6ffbe', '#6fe05a', '#3fb02f'],
    yellow: ['#fff3bc', '#ffd84d', '#f2bd16'],
    gray:   ['#f3e9f1', '#d8c2d4', '#b095ab'],
  };

  var uid = 0;
  function defs(col) {
    var id = 'gg' + (++uid), a = col[0], b = col[1], c = col[2];
    return {
      id: id,
      markup:
        '<defs>' +
        '<radialGradient id="' + id + '" cx="36%" cy="28%" r="78%">' +
          '<stop offset="0%" stop-color="' + a + '"/>' +
          '<stop offset="52%" stop-color="' + b + '"/>' +
          '<stop offset="100%" stop-color="' + c + '"/>' +
        '</radialGradient>' +
        '<radialGradient id="' + id + 'h" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="rgba(255,255,255,0.95)"/>' +
          '<stop offset="100%" stop-color="rgba(255,255,255,0)"/>' +
        '</radialGradient>' +
        '</defs>',
    };
  }
  function gloss(cx, cy, rx, ry, id) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + id + 'h)"/>';
  }
  function spk() {
    return [[58,44,1.5],[46,56,1.1],[64,58,1.0],[41,41,0.9],[54,65,1.2],[50,34,1.0]]
      .map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="rgba(255,255,255,0.95)"/>'; }).join('');
  }

  function heart(col) {
    var d = defs(col);
    return '<svg viewBox="0 0 100 100">' + d.markup +
      '<path d="M50 86 C 20 64 12 40 27 28 C 39 18 50 28 50 36 C 50 28 61 18 73 28 C 88 40 80 64 50 86 Z" fill="url(#' + d.id + ')" stroke="rgba(255,255,255,0.85)" stroke-width="3"/>' +
      gloss(36, 36, 13, 9, d.id) + spk() + '</svg>';
  }
  function star(col) {
    var d = defs(col);
    return '<svg viewBox="0 0 100 100">' + d.markup +
      '<path d="M50 8 L61 37 Q63 41 67 41 L94 42 Q98 42 95 46 L73 63 Q70 66 71 70 L79 95 Q80 99 76 96 L52 80 Q50 78 48 80 L24 96 Q20 99 21 95 L29 70 Q30 66 27 63 L5 46 Q2 42 6 42 L33 41 Q37 41 39 37 Z" fill="url(#' + d.id + ')" stroke="rgba(255,255,255,0.85)" stroke-width="3" stroke-linejoin="round"/>' +
      gloss(40, 36, 11, 8, d.id) + spk() + '</svg>';
  }
  function ball(col) {
    var d = defs(col);
    return '<svg viewBox="0 0 100 100">' + d.markup +
      '<circle cx="50" cy="52" r="42" fill="url(#' + d.id + ')" stroke="rgba(255,255,255,0.8)" stroke-width="3"/>' +
      gloss(38, 36, 16, 11, d.id) + spk() + '</svg>';
  }
  function flower(col) {
    var d = defs(col), yc = defs(C.yellow), petals = '';
    for (var i = 0; i < 6; i++) {
      var a = (i * 60) * Math.PI / 180;
      var cx = 50 + Math.cos(a) * 27, cy = 50 + Math.sin(a) * 27;
      petals += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="17" ry="13" transform="rotate(' + (i * 60) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')" fill="url(#' + d.id + ')" stroke="rgba(255,255,255,0.8)" stroke-width="2.5"/>';
    }
    return '<svg viewBox="0 0 100 100">' + d.markup + yc.markup + petals +
      '<circle cx="50" cy="50" r="16" fill="url(#' + yc.id + ')" stroke="rgba(255,255,255,0.85)" stroke-width="2.5"/>' +
      gloss(46, 46, 7, 5, yc.id) + '</svg>';
  }
  function bear(col) {
    var d = defs(col);
    var f = 'fill="url(#' + d.id + ')" stroke="rgba(255,255,255,0.8)" stroke-width="2.5"';
    return '<svg viewBox="0 0 100 100">' + d.markup +
      '<circle cx="30" cy="22" r="11" ' + f + '/>' +
      '<circle cx="70" cy="22" r="11" ' + f + '/>' +
      '<ellipse cx="50" cy="33" rx="23" ry="19" ' + f + '/>' +
      '<rect x="26" y="46" width="48" height="42" rx="20" ' + f + '/>' +
      '<circle cx="22" cy="58" r="10" ' + f + '/>' +
      '<circle cx="78" cy="58" r="10" ' + f + '/>' +
      '<circle cx="36" cy="86" r="11" ' + f + '/>' +
      '<circle cx="64" cy="86" r="11" ' + f + '/>' +
      '<circle cx="42" cy="31" r="3.2" fill="rgba(90,20,60,0.55)"/>' +
      '<circle cx="58" cy="31" r="3.2" fill="rgba(90,20,60,0.55)"/>' +
      '<ellipse cx="50" cy="40" rx="6" ry="4.5" fill="rgba(255,255,255,0.45)"/>' +
      gloss(34, 30, 7, 5, d.id) + '</svg>';
  }
  function rainbow() {
    var cols = ['#ff5e6c', '#ff9a3d', '#ffd84d', '#6fe05a', '#5ec8ff', '#b07bff'], arcs = '';
    cols.forEach(function (c, i) {
      var r = 42 - i * 6.2;
      arcs += '<path d="M' + (50 - r) + ' 74 A ' + r + ' ' + r + ' 0 0 1 ' + (50 + r) + ' 74" fill="none" stroke="' + c + '" stroke-width="6.4" stroke-linecap="round"/>';
    });
    var cloud = function (cx) { return '<circle cx="' + cx + '" cy="74" r="11" fill="rgba(255,255,255,0.92)" stroke="rgba(255,180,210,0.6)" stroke-width="2"/>'; };
    return '<svg viewBox="0 0 100 88">' + arcs + cloud(12) + cloud(88) +
      '<path d="M16 74 A 34 34 0 0 1 84 74" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/></svg>';
  }
  function cherry(col) {
    var d = defs(col || C.red), g = defs(C.green);
    var f = 'fill="url(#' + d.id + ')" stroke="rgba(255,255,255,0.8)" stroke-width="2.5"';
    return '<svg viewBox="0 0 100 100">' + d.markup + g.markup +
      '<path d="M50 16 C 42 30 30 40 30 54" stroke="url(#' + g.id + ')" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M50 16 C 60 30 70 42 70 56" stroke="url(#' + g.id + ')" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="62" cy="12" rx="13" ry="6" transform="rotate(20 62 12)" fill="url(#' + g.id + ')" stroke="rgba(255,255,255,0.7)" stroke-width="1.5"/>' +
      '<circle cx="32" cy="70" r="22" ' + f + '/>' +
      '<circle cx="68" cy="72" r="22" ' + f + '/>' +
      '<ellipse cx="26" cy="63" rx="6" ry="4" fill="rgba(255,255,255,0.85)"/>' +
      '<ellipse cx="62" cy="65" rx="6" ry="4" fill="rgba(255,255,255,0.85)"/></svg>';
  }
  function bonbon(col) {
    var d = defs(col), wrap = col[1];
    return '<svg viewBox="0 0 100 70">' + d.markup +
      '<path d="M22 35 L4 20 Q2 18 4 17 L4 53 Q2 52 4 50 Z" fill="' + wrap + '" opacity="0.8"/>' +
      '<path d="M4 17 L22 30 L22 40 L4 53 Z" fill="' + wrap + '" opacity="0.55"/>' +
      '<path d="M78 35 L96 20 Q98 18 96 17 L96 53 Q98 52 96 50 Z" fill="' + wrap + '" opacity="0.8"/>' +
      '<path d="M96 17 L78 30 L78 40 L96 53 Z" fill="' + wrap + '" opacity="0.55"/>' +
      '<ellipse cx="50" cy="35" rx="29" ry="24" fill="url(#' + d.id + ')" stroke="rgba(255,255,255,0.85)" stroke-width="3"/>' +
      '<ellipse cx="40" cy="26" rx="11" ry="7" fill="rgba(255,255,255,0.8)"/>' + spk() + '</svg>';
  }
  function ring(col) {
    var d = defs(col);
    return '<svg viewBox="0 0 100 100">' + d.markup +
      '<circle cx="50" cy="52" r="33" fill="none" stroke="url(#' + d.id + ')" stroke-width="20"/>' +
      '<circle cx="50" cy="52" r="33" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2.4"/>' +
      '<circle cx="50" cy="52" r="23" fill="none" stroke="rgba(150,40,90,0.18)" stroke-width="2"/>' +
      '<path d="M30 38 A 28 28 0 0 1 62 24" stroke="rgba(255,255,255,0.85)" stroke-width="6" fill="none" stroke-linecap="round"/></svg>';
  }
  var MAKE = { heart: heart, star: star, ball: ball, flower: flower, bear: bear, rainbow: rainbow, cherry: cherry, bonbon: bonbon, ring: ring };
  var ASPECT = { rainbow: 0.86, bonbon: 0.66 };

  // mapeos icono → gominola (idénticos al prototipo)
  var TILE = { 'tile-green': ['bear', 'green'], 'tile-blue': ['star', 'blue'], 'tile-orange': ['heart', 'orange'], 'tile-purple': ['flower', 'purple'] };
  var DIFF = ['green', 'blue', 'red'];
  var METRIC = [['heart', 'red'], ['star', 'blue'], ['flower', 'purple']];
  var TOPIC = [['heart', 'pink'], ['star', 'orange'], ['flower', 'green'], ['bear', 'blue']];
  var ACH = [['heart', 'red'], ['flower', 'purple'], ['bear', 'green'], ['cherry', 'red'], ['star', 'blue'], ['ring', 'orange']];

  function injectStyle() {
    if (document.getElementById('gummy-decor-style')) return;
    var s = document.createElement('style');
    s.id = 'gummy-decor-style';
    s.textContent = [
      '#gummyCandyLayer{position:absolute;top:0;left:0;width:100%;height:1700px;z-index:0;pointer-events:none;overflow:hidden;}',
      '#gummyCandyLayer.frame-only .gcandy:not(.edge){display:none;}',
      '.gcandy{position:absolute;pointer-events:none;z-index:0;will-change:transform;opacity:.96;}',
      '.gcandy svg{display:block;width:100%;height:100%;}',
      '.gcandy.float{animation:gcandy-float var(--dur,7s) ease-in-out infinite;}',
      '@keyframes gcandy-float{0%,100%{transform:translateY(0) rotate(var(--rot,0deg));}50%{transform:translateY(-20px) rotate(calc(var(--rot,0deg) + 5deg));}}',
      '.gwobble{animation:gcandy-wobble var(--wdur,5s) ease-in-out infinite;transform-origin:center;}',
      '@keyframes gcandy-wobble{0%,100%{transform:rotate(0) scale(1,1);}30%{transform:rotate(2deg) scale(1.04,.95);}60%{transform:rotate(-1.5deg) scale(.97,1.03);}}',
      '@media (prefers-reduced-motion: reduce){.gcandy.float,.gwobble{animation:none;}}',
    ].join('\n');
    document.head.appendChild(s);
  }

  function buildLayer(scrollEl) {
    var layer = document.createElement('div');
    layer.id = 'gummyCandyLayer';
    // rejilla con jitter: llena TODO el fondo (apenas se ve el rosa)
    var pool = ['ball','ball','heart','heart','star','star','flower','flower','bear','bear','cherry','cherry','ring','bonbon','rainbow'];
    var cols = ['red','pink','orange','yellow','green','blue','purple'];
    for (var y = -8; y < 772; y += 58) {
      for (var x = -12; x < 362; x += 56) {
        var shape = pool[(Math.random() * pool.length) | 0];
        var color = cols[(Math.random() * cols.length) | 0];
        var big = Math.random() < 0.24;
        var size = big ? Math.round(64 + Math.random() * 30) : Math.round(40 + Math.random() * 22);
        var lx = Math.round(x + (Math.random() * 30 - 15));
        var ty = Math.round(y + (Math.random() * 30 - 15));
        var edge = lx < 58 || lx > 300 || ty < 62 || ty > 702;
        var wob = Math.random() < 0.42;
        var el = document.createElement('div');
        el.className = 'gcandy float' + (edge ? ' edge' : '');
        el.style.left = lx + 'px';
        el.style.top = ty + 'px';
        el.style.width = size + 'px';
        el.style.height = Math.round(size * (ASPECT[shape] || 1)) + 'px';
        el.style.setProperty('--dur', (7 + Math.random() * 2.5) + 's');
        el.style.setProperty('--rot', Math.round(Math.random() * 20 - 10) + 'deg');
        el.style.animationDelay = (-Math.random() * 4) + 's';
        var svg = MAKE[shape](C[color] || C.red);
        el.innerHTML = wob ? '<div class="gwobble" style="--wdur:' + (4.4 + Math.random() * 1.6) + 's">' + svg + '</div>' : svg;
        layer.appendChild(el);
      }
    }
    scrollEl.insertBefore(layer, scrollEl.firstChild);
    return layer;
  }

  function decorate(root, layer) {
    var q = function (sel) { return root.querySelector(sel); };
    var qa = function (sel) { return root.querySelectorAll(sel); };

    // Inicio + juegos: fondo lleno. Logros/Estadísticas/Ajustes: sólo marco.
    var readable = !!q('.achievement-grid, .metric-row, .setting-row');
    if (layer) { layer.style.display = ''; layer.classList.toggle('frame-only', readable); }

    qa('.game-tile .tile-icon').forEach(function (ic) {
      if (ic.dataset.gum) return;
      var tile = ic.closest('.game-tile');
      var key = Object.keys(TILE).find(function (k) { return tile.classList.contains(k); });
      if (!key) return;
      ic.dataset.gum = '1';
      ic.innerHTML = MAKE[TILE[key][0]](C[TILE[key][1]]);
    });
    // Selectores de dificultad reales (DifficultyPicker): verde/azul/rojo,
    // indexados DENTRO de cada fila para no descuadrarse por otros botones.
    qa('.difficulty-row').forEach(function (row) {
      row.querySelectorAll('.difficulty-btn .diff-emoji').forEach(function (em, i) {
        if (em.dataset.gum) return;
        em.dataset.gum = '1';
        em.innerHTML = ball(C[DIFF[i % 3]]);
      });
    });
    // Resto de chips con .diff-emoji (p. ej. los TEMAS del Quiz): cada bola de
    // un color distinto del arcoíris, para que no se repitan.
    var TOPIC_COLORS = ['purple', 'orange', 'pink', 'blue', 'yellow', 'green', 'red'];
    var ti = 0;
    qa('.difficulty-btn .diff-emoji').forEach(function (em) {
      if (em.dataset.gum) return;
      em.dataset.gum = '1';
      em.innerHTML = ball(C[TOPIC_COLORS[ti % TOPIC_COLORS.length]]);
      ti++;
    });
    qa('.metric-card').forEach(function (card, i) {
      var holder = card.firstElementChild;
      if (!holder || holder.dataset.gum || !holder.querySelector('svg')) return;
      holder.dataset.gum = '1';
      holder.innerHTML = MAKE[METRIC[i % METRIC.length][0]](C[METRIC[i % METRIC.length][1]]);
      holder.style.width = holder.style.height = '30px';
    });
    qa('.topic-row .topic-emoji').forEach(function (em, i) {
      if (em.dataset.gum) return;
      em.dataset.gum = '1';
      em.innerHTML = MAKE[TOPIC[i % TOPIC.length][0]](C[TOPIC[i % TOPIC.length][1]]);
    });
    qa('.achievement-card').forEach(function (card, i) {
      var badge = card.querySelector('.ach-badge');
      if (!badge || badge.dataset.gum) return;
      badge.dataset.gum = '1';
      var sc = ACH[i % ACH.length];
      badge.innerHTML = MAKE[sc[0]](card.classList.contains('done') ? C[sc[1]] : C.gray);
    });
    qa('.hero-icon').forEach(function (h) {
      if (h.dataset.gum) return;
      h.dataset.gum = '1';
      if (h.querySelector('svg')) {
        h.style.background = 'none'; h.style.boxShadow = 'none';
        h.style.filter = 'drop-shadow(0 4px 6px rgba(120,40,90,0.32))';
        h.innerHTML = MAKE.ring(C.yellow);
      } else {
        h.style.position = 'relative';
        h.style.background = 'radial-gradient(circle at 38% 30%, #d7a6ff, #b07bff 55%, #8a4ff0)';
        h.style.borderRadius = '50%';
        h.style.border = '2px solid rgba(255,255,255,0.65)';
        h.style.boxShadow = 'inset 0 3px 7px rgba(255,255,255,0.85), inset 0 -7px 13px rgba(90,40,170,0.5), 0 6px 14px rgba(138,79,240,0.45)';
        var gl = document.createElement('span');
        gl.style.cssText = 'position:absolute;left:22%;top:13%;width:32%;height:24%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0));pointer-events:none;';
        h.appendChild(gl);
      }
    });
  }

  /**
   * init(options)
   *  - scrollSelector: contenedor con scroll donde vive el fondo de gominolas.
   *      Debe ser position:relative; el contenido debe ir por encima
   *      (position:relative; z-index:1). Por defecto '.app-scroll'.
   *  - rootSelector:   raíz donde buscar los iconos a reemplazar. Por defecto document.body.
   *  - background:     si false, NO pinta el fondo de gominolas (sólo reemplaza iconos). Por defecto true.
   */
  function init(options) {
    options = options || {};
    injectStyle();
    var root = options.rootSelector ? document.querySelector(options.rootSelector) : document.body;
    if (!root) root = document.body;
    var scrollEl = null, layer = null;
    if (options.background !== false) {
      scrollEl = document.querySelector(options.scrollSelector || '.app-scroll');
      if (scrollEl) {
        if (getComputedStyle(scrollEl).position === 'static') scrollEl.style.position = 'relative';
        layer = buildLayer(scrollEl);
      } else {
        console.warn('[gummy-decorations] scrollSelector no encontrado; se omite el fondo. Pasa { scrollSelector } correcto.');
      }
    }
    var run = function () { decorate(root, layer); };
    var obs = new MutationObserver(function () { clearTimeout(init._t); init._t = setTimeout(run, 30); });
    obs.observe(root, { childList: true, subtree: true });
    setTimeout(run, 120);
    return { decorate: run, layer: layer };
  }

  var api = { init: init, MAKE: MAKE, C: C };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.GummyDecor = api;
})(typeof window !== 'undefined' ? window : this);
