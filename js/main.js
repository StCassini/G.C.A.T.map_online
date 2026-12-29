/* G.C.A.T. MAP — site interactions */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function hexPts(cx, cy, r, sy) {
    sy = sy || 1; var p = [];
    for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a) * sy).toFixed(1)); }
    return p.join(' ');
  }

  /* ---------------- Boot sequence ---------------- */
  var boot = $('#boot');
  var booted = false;
  function finishBoot() {
    if (booted) return; booted = true;
    boot.classList.add('done');
    try { sessionStorage.setItem('gcat-boot', '1'); } catch (e) {}
    setTimeout(function () { $$('.hero .reveal').forEach(function (n, i) { n.style.setProperty('--d', (i * 0.09) + 's'); n.classList.add('in'); }); }, 150);
  }
  (function runBoot() {
    var seen = false;
    try { seen = sessionStorage.getItem('gcat-boot') === '1'; } catch (e) {}
    if (reduced || seen || location.hash || location.search.indexOf('noboot') !== -1) { boot.style.display = 'none'; finishBoot(); return; }
    var at = $('.auth-text');
    var txt = at.getAttribute('data-text');
    at.innerHTML = txt.split('').map(function (c) { return '<span>' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join('');
    var spans = $$('span', at);
    boot.setAttribute('data-step', '1');
    setTimeout(function () {
      if (booted) return;
      boot.setAttribute('data-step', '2');
      var order = spans.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; });
      order.forEach(function (idx, k) {
        setTimeout(function () { spans[idx].classList.add('on'); if (Math.random() < 0.25) { spans[idx].classList.add('dim'); setTimeout(function () { spans[idx].classList.remove('dim'); }, 260); } }, 40 + k * 38);
      });
    }, 1500);
    setTimeout(function () { if (!booted) boot.setAttribute('data-step', '3'); }, 2950);
    setTimeout(finishBoot, 3700);
    $('.boot-skip').addEventListener('click', finishBoot);
    boot.addEventListener('click', finishBoot);
  })();

  /* ---------------- Reveal on scroll ---------------- */
  // stagger siblings
  var groups = new Map();
  $$('.reveal').forEach(function (n) {
    if (n.closest('.hero')) return;
    var p = n.parentElement; var i = groups.get(p) || 0;
    n.style.setProperty('--d', Math.min(i * 0.08, 0.5) + 's'); groups.set(p, i + 1);
  });
  function revealVisible() {
    var vh = window.innerHeight || 900;
    $$('.reveal:not(.in)').forEach(function (n) {
      if (n.closest('.hero')) return;
      var r = n.getBoundingClientRect();
      if (r.top < vh * 0.98 && r.bottom > 0) n.classList.add('in');
    });
    var hub = $('.hub');
    if (hub && !hub.classList.contains('in')) {
      var hr = hub.getBoundingClientRect();
      if (hr.top < vh * 0.98 && hr.bottom > 0) hub.classList.add('in');
    }
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -4% 0px', threshold: 0.04 });
  $$('.reveal').forEach(function (n) { if (!n.closest('.hero')) io.observe(n); });
  $$('.hub').forEach(function (n) { io.observe(n); });
  setTimeout(revealVisible, 80);

  /* ---------------- Section label / caption / dark mode ---------------- */
  var labelEl = $('#sectionLabel'), capEl = $('#caption');
  var navLinks = $$('.os-nav a[href^="#"]');
  var sections = $$('[data-label]');
  var current = null;
  function swapText(node, text) {
    if (node.textContent === text) return;
    node.classList.add('swap');
    setTimeout(function () { node.textContent = text; node.classList.remove('swap'); }, 230);
  }
  function updateSection() {
    var mid = window.innerHeight * 0.5, found = null;
    for (var i = 0; i < sections.length; i++) {
      var r = sections[i].getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) found = sections[i];
    }
    if (!found || found === current) return;
    current = found;
    swapText(labelEl, found.getAttribute('data-label'));
    swapText(capEl, found.getAttribute('data-caption') || '');
    document.body.classList.toggle('is-dark', found.hasAttribute('data-dark'));
    var id = found.id || (found.closest('[id]') && found.closest('[id]').id);
    var top = found.closest('#modules, .files') ? 'modules' : id;
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + top); });
  }

  /* ---------------- Rail progress ---------------- */
  var railDot = $('.rail-dot'), rail = $('.os-rail');
  function updateRail() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? window.scrollY / max : 0;
    railDot.style.transform = 'translateY(' + (p * (rail.clientHeight - 7)).toFixed(1) + 'px)';
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { updateSection(); updateRail(); revealVisible(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', updateRail);
  updateSection(); updateRail();

  /* ---------------- Hero hex field + telemetry ---------------- */
  var canvas = $('#hexfield');
  if (canvas && window.HexField) window.HexField.mount(canvas, { radius: 26, cols: 38, rows: 30, amp: 10 });
  var tlCoord = $('#tlCoord'), tlFps = $('#tlFps');
  var pad = function (n) { return (n >= 0 ? '+' : '-') + ('0' + Math.abs(n)).slice(-2); };
  window.addEventListener('pointermove', function (e) {
    var q = Math.round((e.clientX - window.innerWidth / 2) / 39);
    var r = Math.round((e.clientY - window.innerHeight / 2) / 34 - q / 2);
    tlCoord.textContent = 'Q ' + pad(q) + ' · R ' + pad(r);
  }, { passive: true });
  (function fps() {
    var frames = 0, last = performance.now();
    function tick(t) { frames++; if (t - last >= 1000) { tlFps.textContent = Math.min(60, Math.round(frames * 1000 / (t - last))) + ' FPS'; frames = 0; last = t; } requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  })();
  var modes = ['NAVIGATE', 'ROUTE_DRAW', 'TERRAIN_MARK'], mi = 0;
  setInterval(function () { mi = (mi + 1) % modes.length; $('#tlMode').textContent = modes[mi]; }, 2600);

  /* ---------------- Stats count-up ---------------- */
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var to = +e.target.getAttribute('data-count'), t0 = performance.now(), dur = 1400;
      if (reduced) return;
      (function step(t) {
        var k = Math.min(1, (t - t0) / dur); k = 1 - Math.pow(1 - k, 3);
        e.target.textContent = Math.round(to * k).toLocaleString('en-US');
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(function (n) { cio.observe(n); });

  /* ---------------- Hub captions ---------------- */
  var hubCap = $('#hubCap'), hubDefault = hubCap.innerHTML;
  $$('.hub-t').forEach(function (t) {
    var show = function () { hubCap.innerHTML = '<b>' + t.querySelector('.t-sub').textContent + '</b> &nbsp;·&nbsp; ' + t.getAttribute('data-cap') + ' — 点击载入档案'; };
    t.addEventListener('mouseenter', show); t.addEventListener('focus', show);
    t.addEventListener('mouseleave', function () { hubCap.innerHTML = hubDefault; });
  });
  // subtle parallax on hub tiles
  var stage = $('#hubStage');
  if (stage && !reduced) stage.addEventListener('pointermove', function (e) {
    var r = stage.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    $$('.hub-t, .ghost', stage).forEach(function (n, i) { var d = 6 + (i % 4) * 5; n.style.translate = (x * d).toFixed(1) + 'px ' + (y * d).toFixed(1) + 'px'; });
  });

  /* ---------------- Radial wheel ---------------- */
  var wheelTip = $('#wheelTip'), tipDefault = wheelTip.textContent;
  var sectors = $$('.ws');
  sectors.forEach(function (s) {
    s.addEventListener('mouseenter', function () { wheelTip.textContent = s.getAttribute('data-tip'); });
    s.addEventListener('mouseleave', function () { wheelTip.textContent = tipDefault; });
  });
  if (!reduced) {
    var wi = 0;
    setInterval(function () {
      if ($('.ws:hover')) return;
      sectors.forEach(function (s) { s.classList.remove('flash'); });
      var s = sectors[wi++ % sectors.length];
      s.classList.add('flash'); setTimeout(function () { s.classList.remove('flash'); }, 180);
      setTimeout(function () { s.classList.add('flash'); setTimeout(function () { s.classList.remove('flash'); }, 180); }, 320);
    }, 1800);
  }

  /* ---------------- Terrain profile ---------------- */
  var TERR = {
    plateau: { en: 'Plateau01', zh: '一号高原', desc: '宽阔平顶的缓坡抬升，免疫外部波浪。', f: function (d, n) { return d <= 3 ? 0.42 + Math.min(3 - d, 2) * 0.16 + n * 0.04 : 0; } },
    mountain: { en: 'Mountain01', zh: '一号山脉', desc: '陡峭嶙峋的山脊向内部峰顶攀升，A* 绕行会主动避开。', f: function (d, n) { return d <= 3 ? 0.56 + (3 - d) * 0.54 + n * 0.42 : 0; } },
    basin: { en: 'Basin01', zh: '一号盆地', desc: '平缓宽阔的下凹碗状地形。', f: function (d, n) { return d <= 3 ? -0.22 - Math.min(3 - d, 2) * 0.09 - n * 0.03 : 0; } },
    valley: { en: 'Valley01', zh: '一号谷地', desc: '向内部谷底急剧下切的峡谷。', f: function (d, n) { return d <= 2 ? -0.32 - (2 - d) * 0.34 - n * 0.15 : 0; } },
    plain: { en: 'Plain', zh: '平原', desc: '默认地形，随全局波浪起伏，可被扩散环激发涟漪。', f: function () { return 0; } },
    controlled: { en: 'Controlled Area', zh: '实控区域', desc: '一体红色并闪烁随机红色方块噪点，绕行时视为硬障碍，无序号。', f: function (d) { return d <= 3 ? 0.06 : 0; } }
  };
  var tsvg = $('#terrainSvg'), tKind = 'plateau', tTime = 0;
  function noise(i) { var s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); }
  function drawTerrain() {
    while (tsvg.firstChild) tsvg.removeChild(tsvg.firstChild);
    var defs = el('defs', {}, tsvg);
    var pat = el('pattern', { id: 'hatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: 'rgba(0,0,0,.28)', 'stroke-width': 1.2 }, pat);
    var T = TERR[tKind], N = 13, base = 104, U = 38;
    for (var i = 0; i < N; i++) {
      var d = Math.abs(i - 6), n = noise(i + 3);
      var h = T.f(d, n);
      if (tKind === 'plain' || h === 0) h = Math.sin(i * 0.7 + tTime) * 0.08;
      var x = 22 + i * 26 + (i % 2) * 0, top = base - h * U, active = T.f(d, n) !== 0 || tKind === 'plain';
      var red = tKind === 'controlled' && d <= 3;
      var face = red ? '#c81e1e' : '#d6d2c8', topc = red ? '#ef4444' : '#f7f6f2';
      el('polygon', { points: (x - 12) + ',' + top + ' ' + (x + 12) + ',' + top + ' ' + (x + 12) + ',' + (base + 30) + ' ' + (x - 12) + ',' + (base + 30), fill: face, stroke: 'rgba(0,0,0,.12)' }, tsvg);
      el('polygon', { points: hexPts(x, top, 13, 0.34), fill: topc, stroke: active && tKind !== 'plain' ? '#121315' : 'rgba(0,0,0,.18)', 'stroke-width': active && tKind !== 'plain' ? 1 : 0.8 }, tsvg);
      if (active && tKind !== 'plain' && !red) el('polygon', { points: hexPts(x, top, 13, 0.34), fill: 'url(#hatch)' }, tsvg);
      if (red && Math.random() < 0.5) el('rect', { x: x - 8 + Math.random() * 12, y: top + 4 + Math.random() * 20, width: 4, height: 4, fill: Math.random() < 0.5 ? '#7f1d1d' : '#fecaca' }, tsvg);
    }
    $('#tvEn').textContent = T.en; $('#tvZh').textContent = T.zh; $('#tvDesc').textContent = T.desc;
  }
  $$('.terrain-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.terrain-tabs button').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
      b.setAttribute('aria-selected', 'true'); tKind = b.getAttribute('data-t'); drawTerrain();
    });
  });
  drawTerrain();
  if (!reduced) setInterval(function () { tTime += 0.35; if (tKind === 'plain' || tKind === 'controlled') drawTerrain(); }, 160);

  /* ---------------- Smart translator (mini) ---------------- */
  var DICT = {
    '主航道': 'Main Channel', '航道': 'Channel', '入口': 'Entrance', '出口': 'Exit', '中央': 'Center', '中心': 'Center',
    '北港': 'North Harbor', '南港': 'South Harbor', '东港': 'East Harbor', '西港': 'West Harbor', '港口': 'Port', '港': 'Harbor',
    '礁石': 'Reef', '暗礁': 'Hidden Reef', '警示点': 'Warning Point', '警示': 'Warning', '高地': 'Highlands', '高原': 'Plateau',
    '山脉': 'Ridge', '山': 'Mount', '盆地': 'Basin', '谷地': 'Valley', '河': 'River', '湖': 'Lake', '海峡': 'Strait', '海湾': 'Bay', '海': 'Sea', '岛': 'Island',
    '东部': 'Eastern', '西部': 'Western', '南部': 'Southern', '北部': 'Northern', '东': 'East', '西': 'West', '南': 'South', '北': 'North',
    '基地': 'Base', '补给站': 'Supply Depot', '补给': 'Supply', '灯塔': 'Lighthouse', '码头': 'Pier', '锚地': 'Anchorage', '安全': 'Safe', '危险': 'Danger',
    '区域': 'Zone', '区': 'District', '点': 'Point', '一号': 'No.1', '二号': 'No.2', '三号': 'No.3', '临时': 'Temporary', '集结': 'Rally', '前哨': 'Outpost', '雷达站': 'Radar Station', '站': 'Station'
  };
  var KEYS = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });
  function translate(s) {
    s = s.trim(); if (!s) return '';
    if (!/[\u4e00-\u9fff]/.test(s)) return s;
    var out = [], i = 0;
    while (i < s.length) {
      var hit = null;
      for (var k = 0; k < KEYS.length; k++) if (s.substr(i, KEYS[k].length) === KEYS[k]) { hit = KEYS[k]; break; }
      if (hit) { out.push(DICT[hit]); i += hit.length; }
      else { var c = s[i]; if (/[A-Za-z0-9]/.test(c)) { var m = s.slice(i).match(/^[A-Za-z0-9]+/)[0]; out.push(m); i += m.length; } else i++; }
    }
    return out.length ? out.join(' ') : 'Marker';
  }
  var ni = $('#noteInput'), no = $('#noteOut'), nf = $('#noteFloat');
  ni.addEventListener('input', function () { var t = translate(ni.value) || 'English Text'; no.textContent = t; nf.textContent = t; });

  /* ---------------- Diffusion ring demo ---------------- */
  var rsvg = $('#ringSvg'), ringColor = '#ef4444', ringR = 3;
  function drawRing() {
    while (rsvg.firstChild) rsvg.removeChild(rsvg.firstChild);
    var S = 11, cx = 160, cy = 85, R3 = Math.sqrt(3);
    for (var q = -9; q <= 9; q++) for (var r = -8; r <= 8; r++) {
      var x = cx + S * 1.5 * q, y = cy + S * R3 * (r + q / 2);
      if (x < 4 || x > 316 || y < 4 || y > 166) continue;
      var d = (Math.abs(q) + Math.abs(q + r) + Math.abs(r)) / 2;
      var onRing = ringR === 'inf' ? false : d === ringR;
      var p = el('polygon', { points: hexPts(x, y, S * 0.9), fill: d === 0 ? ringColor : '#f7f6f2', stroke: onRing ? ringColor : 'rgba(0,0,0,.12)', 'stroke-width': onRing ? 2 : 0.8 }, rsvg);
      if (d === 0 || onRing) { el('animate', { attributeName: d === 0 ? 'fill-opacity' : 'stroke-opacity', values: '1;.25;1;.25;1;1', dur: '2s', repeatCount: 'indefinite' }, p); }
      if (ringR === 'inf' && d > 0) { el('animate', { attributeName: 'stroke', values: 'rgba(0,0,0,.12);' + ringColor + ';rgba(0,0,0,.12)', dur: '2.4s', begin: (d * 0.22).toFixed(2) + 's', repeatCount: 'indefinite' }, p); }
    }
  }
  $$('#swatches button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#swatches button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true'); ringColor = getComputedStyle(b).getPropertyValue('--c').trim(); drawRing();
    });
  });
  $$('#ringOpts button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#ringOpts button').forEach(function (x) { x.removeAttribute('aria-pressed'); });
      b.setAttribute('aria-pressed', 'true'); var v = b.getAttribute('data-r'); ringR = v === 'inf' ? 'inf' : +v; drawRing();
    });
  });
  drawRing();

  /* ---------------- Hazard simulation ---------------- */
  var hsvg = $('#hazardSvg');
  if (hsvg && window.HazardSim) {
    var warn = $('#hzWarn'), warnText = $('#hzWarnText'), warnZh = $('#hzWarnZh');
    var sev = $('#hzSev'), hits = $('#hzHits'), det = $('#hzDet'), kinds = $('#hzKinds');
    var EN = { blocked: 'WARNING', affected: 'CAUTION', intercept: 'ALERT', clear: 'CLEAR', detour: 'DETOUR' };
    var sim = window.HazardSim.mount(hsvg, {
      onStatus: function (s) {
        warn.className = 'hz-warn sev-' + s.severity;
        warnText.textContent = EN[s.severity] || 'NOTICE';
        warnZh.textContent = '航道 01 · ' + s.label;
        sev.className = 'sev-' + s.severity; sev.textContent = s.label;
        hits.textContent = s.hits + ' / ' + s.routeLength;
        det.textContent = s.detourLength ? s.detourLength + ' HEX' : '—';
        kinds.innerHTML = s.kinds && s.kinds.length ? '受影响天气：' + s.kinds.map(function (k) { return '<i style="background:' + k.color + '"></i>' + k.name; }).join('') : (s.severity === 'clear' ? '航线畅通，无气象威胁。' : '');
      }
    });
    $$('.prob input').forEach(function (inp) {
      var out = $('output[data-for="' + inp.getAttribute('data-kind') + '"]');
      inp.addEventListener('input', function () { out.textContent = inp.value + '%'; sim.setProb(inp.getAttribute('data-kind'), +inp.value); });
      inp.addEventListener('change', function () { sim.regenerate(); });
    });
    $('#hzRegen').addEventListener('click', function () { sim.regenerate(); });
    $('#hzDetour').addEventListener('click', function () { sim.detour(); });
    $('#hzReset').addEventListener('click', function () {
      sim.reset();
      var p = sim.getProbs();
      $$('.prob input').forEach(function (inp) { var k = inp.getAttribute('data-kind'); inp.value = p[k]; $('output[data-for="' + k + '"]').textContent = p[k] + '%'; });
    });
  }

  /* ---------------- Spec ribbed sculpture ---------------- */
  var ribs = $('#specRibs');
  if (ribs) {
    var A = [[108.8, 46.1], [165.3, 78.7], [165.3, 144.0], [108.8, 176.6], [52.3, 144.0], [52.3, 78.7]];
    var B = [[147.2, 79.4], [203.7, 112.0], [203.7, 177.3], [147.2, 209.9], [90.7, 177.3], [90.7, 112.0]];
    var SC = 1.9, lines = [];
    function sample(poly, count, phase) {
      var pts = [];
      for (var i = 0; i < count; i++) {
        var t = (i / count) * 6, k = Math.floor(t), f = t - k;
        var a = poly[k], b = poly[(k + 1) % 6];
        var x = (a[0] + (b[0] - a[0]) * f - 128) * SC, y = (a[1] + (b[1] - a[1]) * f - 128) * SC;
        var tx = (b[0] - a[0]), ty = (b[1] - a[1]), L = Math.hypot(tx, ty); tx /= L; ty /= L;
        pts.push({ x: x, y: y, nx: -ty, ny: tx, ph: phase + i / count * Math.PI * 4 });
      }
      return pts;
    }
    var P = sample(A, 170, 0).concat(sample(B, 170, 1.3));
    P.forEach(function (p) { lines.push({ p: p, n: el('line', { stroke: 'url(#rib)', 'stroke-width': 3.2 }, ribs) }); });
    var st = 0;
    function drawRibs() {
      lines.forEach(function (o) {
        var p = o.p, tw = Math.sin(p.ph + st), len = 15 + 9 * Math.cos(p.ph * 0.5 + st * 0.7);
        var dx = p.nx * len * tw + 6, dy = p.ny * len * tw * 0.6 + len * 0.55;
        o.n.setAttribute('x1', (p.x - dx).toFixed(1)); o.n.setAttribute('y1', (p.y * 0.62 - dy).toFixed(1));
        o.n.setAttribute('x2', (p.x + dx).toFixed(1)); o.n.setAttribute('y2', (p.y * 0.62 + dy).toFixed(1));
        o.n.setAttribute('stroke-opacity', (0.55 + 0.45 * Math.abs(tw)).toFixed(2));
      });
    }
    drawRibs();
    if (!reduced) {
      var specVisible = false;
      new IntersectionObserver(function (es) { specVisible = es[0].isIntersecting; }).observe(ribs.ownerSVGElement);
      (function loop() { if (specVisible) { st += 0.012; drawRibs(); } requestAnimationFrame(loop); })();
    }
  }
})();
