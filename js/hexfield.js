(function () {
  'use strict';

  /* ---------------------------------------------------------------
   * HexField — isometric ceramic hex prism hero background.
   * Exposes: window.HexField.mount(canvas, options)
   *          -> { destroy(), setAccent(boolean) }
   * --------------------------------------------------------------- */

  var DEG = Math.PI / 180;
  var SQRT3 = Math.sqrt(3);
  var TILT = 0.55;          // vertical squash of the ground plane
  var ANGLE = -0.52;        // world rotation about the vertical axis
  var COS_A = Math.cos(ANGLE);
  var SIN_A = Math.sin(ANGLE);
  var THICKNESS = 14;       // prism depth in world px
  var GAP = 0.93;           // hex size factor (creates the seam gap)
  var RIPPLE_SIGMA = 110;   // ripple falloff radius (px)
  var RIPPLE_AMP = 14;

  /* Deterministic accent set (axial coordinates) -------------------- */
  var ORANGE_TILE = { q: -2, r: -3 };
  var LIME_TILE = { q: 3, r: 4 };
  var BLACK_TILES = [{ q: -5, r: 5 }, { q: 5, r: -6 }];
  var CHANNEL_START = { q: -8, r: 3 };
  var CHANNEL_END = { q: 6, r: -4 };

  /* --------------------------- helpers --------------------------- */

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  function hexKey(q, r) { return q + ':' + r; }

  function axialToCube(q, r) { return { x: q, z: r, y: -q - r }; }

  function cubeLerp(a, b, t) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t
    };
  }

  function cubeRound(c) {
    var rx = Math.round(c.x), ry = Math.round(c.y), rz = Math.round(c.z);
    var dx = Math.abs(rx - c.x), dy = Math.abs(ry - c.y), dz = Math.abs(rz - c.z);
    if (dx > dy && dx > dz) {
      rx = -ry - rz;
    } else if (dy > dz) {
      ry = -rx - rz;
    } else {
      rz = -rx - ry;
    }
    return { q: rx, r: rz };
  }

  /** Straight hex line between two axial tiles (cube lerp + round). */
  function hexLine(a, b) {
    var steps = Math.max(
      Math.abs(a.q - b.q),
      Math.abs(a.r - b.r),
      Math.abs(a.q + a.r - b.q - b.r)
    );
    var ca = axialToCube(a.q, a.r);
    var cb = axialToCube(b.q, b.r);
    var out = [];
    for (var i = 0; i <= steps; i++) {
      var t = steps === 0 ? 0 : i / steps;
      var p = cubeRound(cubeLerp(ca, cb, t));
      out.push({ q: p.q, r: p.r });
    }
    return out;
  }

  /** Parse '#RRGGBB' into [r,g,b]. */
  function parseHex(hex) {
    var h = hex.charAt(0) === '#' ? hex.substring(1) : hex;
    return [
      parseInt(h.substring(0, 2), 16),
      parseInt(h.substring(2, 4), 16),
      parseInt(h.substring(4, 6), 16)
    ];
  }

  /** Multiply an '#RRGGBB' colour by a scalar, returning a css string. */
  function shade(hex, mul) {
    var c = parseHex(hex);
    return 'rgb(' +
      Math.round(clamp(c[0] * mul, 0, 255)) + ',' +
      Math.round(clamp(c[1] * mul, 0, 255)) + ',' +
      Math.round(clamp(c[2] * mul, 0, 255)) + ')';
  }

  /** Lighten/darken a base colour by a brightness factor (around 1). */
  function tint(hex, factor) {
    var c = parseHex(hex);
    return 'rgb(' +
      Math.round(clamp(c[0] * factor, 0, 255)) + ',' +
      Math.round(clamp(c[1] * factor, 0, 255)) + ',' +
      Math.round(clamp(c[2] * factor, 0, 255)) + ')';
  }

  /* --------------------------- mounting -------------------------- */

  function mount(canvas, options) {
    if (!canvas || typeof canvas.getContext !== 'function') {
      throw new Error('HexField.mount: a <canvas> element is required');
    }

    var opts = options || {};
    var R = typeof opts.radius === 'number' ? opts.radius : 26;
    var cols = typeof opts.cols === 'number' ? opts.cols : 34;
    var rows = typeof opts.rows === 'number' ? opts.rows : 26;
    var amp = typeof opts.amp === 'number' ? opts.amp : 10;
    var speed = typeof opts.speed === 'number' ? opts.speed : 1;

    var ctx = canvas.getContext('2d');

    /* --- state ------------------------------------------------- */
    var width = 1, height = 1, dpr = 1;
    var scale = 1;
    var cx = 0, cy = 0;
    var tiles = [];
    var accentOn = true;
    var rafId = 0;
    var lastTime = 0;
    var animTime = 0;
    var running = false;
    var visible = true;
    var destroyed = false;

    var pointer = { x: -99999, y: -99999, inside: false, strength: 0 };
    var reducedMotion = false;

    // ping state
    var ping = { tile: null, start: 0, duration: 0.6 };
    var nextPingAt = 3.5;

    /* --- accent classification -------------------------------- */
    var accentMap = Object.create(null);
    accentMap[hexKey(ORANGE_TILE.q, ORANGE_TILE.r)] = 'orange';
    accentMap[hexKey(LIME_TILE.q, LIME_TILE.r)] = 'lime';
    BLACK_TILES.forEach(function (t) {
      accentMap[hexKey(t.q, t.r)] = 'black';
    });
    hexLine(CHANNEL_START, CHANNEL_END).forEach(function (t) {
      var k = hexKey(t.q, t.r);
      if (!accentMap[k]) accentMap[k] = 'channel';
    });

    var ACCENT_COLORS = {
      orange: '#F07A1A',
      lime: '#B8E31C',
      black: '#16171A',
      channel: '#A9D8EA'
    };

    /* --- unit hex corner offsets (flat-top, precomputed) ------ */
    var cornerOffsets = [];
    for (var c = 0; c < 6; c++) {
      var a = c * 60 * DEG;
      cornerOffsets.push({ x: Math.cos(a), y: Math.sin(a) });
    }

    /* --- tile construction ------------------------------------ */
    function buildTiles() {
      tiles = [];
      var qOffset = cols / 2;
      for (var col = 0; col < cols; col++) {
        var q = col - qOffset;
        for (var row = 0; row < rows; row++) {
          var r = row - rows / 2 - Math.floor(q / 2);
          // world coords (flat-top)
          var wx = R * 1.5 * q;
          var wy = R * SQRT3 * (r + q / 2);
          // rotate about vertical axis
          var xr = wx * COS_A - wy * SIN_A;
          var yr = wx * SIN_A + wy * COS_A;
          var key = hexKey(q, r);
          var kind = accentMap[key] || null;
          var raised = kind === 'orange' || kind === 'black';
          tiles.push({
            q: q,
            r: r,
            xr: xr,
            yr: yr,
            wx: wx,
            wy: wy,
            accent: kind,
            raised: raised ? 10 : 0,
            // cache unit-space values used by the wave
            u: xr / R,
            v: yr / R,
            // per-frame caches
            sx: 0,
            sy: 0,
            h: 0
          });
        }
      }
      // painter's algorithm: back (smallest yr) first
      tiles.sort(function (a, b) { return a.yr - b.yr; });
    }

    /* --- sizing / projection ---------------------------------- */
    function resize() {
      var cw = canvas.clientWidth || canvas.parentNode && canvas.parentNode.clientWidth || 1;
      var ch = canvas.clientHeight || canvas.parentNode && canvas.parentNode.clientHeight || 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, cw);
      height = Math.max(1, ch);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // fit scale so the field covers (overflows) the canvas by ~15%
      var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i];
        if (t.xr < minX) minX = t.xr;
        if (t.xr > maxX) maxX = t.xr;
        var py = t.yr * TILT;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
      }
      var fieldW = Math.max(1, maxX - minX);
      var fieldH = Math.max(1, maxY - minY);
      var coverW = width * 1.15;
      var coverH = height * 1.15;
      scale = Math.max(coverW / fieldW, coverH / fieldH);

      cx = width * 0.5;
      cy = height * 0.52;

      // recompute static background positions (h = 0) for culling & ripple
      for (var j = 0; j < tiles.length; j++) {
        var tt = tiles[j];
        tt.sx = cx + tt.xr * scale;
        tt.sy = cy + tt.yr * scale * TILT;
      }
    }

    /* --- height field ----------------------------------------- */
    function heightAt(tile, t) {
      var h = amp * (
        0.55 * Math.sin(tile.u * 0.32 + t * 0.9 * speed) +
        0.45 * Math.sin(tile.v * 0.41 - t * 0.7 * speed + tile.u * 0.12)
      );
      h += tile.raised;

      // mouse ripple
      if (pointer.strength > 0.001) {
        var dx = tile.sx - pointer.x;
        var dy = tile.sy - pointer.y;
        var d = Math.sqrt(dx * dx + dy * dy);
        var falloff = Math.exp(-(d * d) / (2 * RIPPLE_SIGMA * RIPPLE_SIGMA));
        h += RIPPLE_AMP * falloff * Math.sin(d * 0.045 - t * 4) * pointer.strength;
      }
      return h;
    }

    /* --- drawing ---------------------------------------------- */
    var drawRadius = R * GAP;
    var projCorners = new Array(6);

    function drawTile(tile, t, timeNow) {
      // cull tiles far outside the viewport
      var margin = 2 * R * scale;
      if (tile.sx < -margin || tile.sx > width + margin ||
          tile.sy < -margin || tile.sy > height + margin) {
        return;
      }

      var h = heightAt(tile, t);
      tile.h = h;

      var screenX = tile.sx;
      var screenY = tile.sy - h * scale;
      var radiusPx = drawRadius * scale;

      // project the 6 corners of the top face
      for (var i = 0; i < 6; i++) {
        var o = cornerOffsets[i];
        projCorners[i] = {
          x: screenX + o.x * radiusPx,
          y: screenY + o.y * radiusPx * TILT
        };
      }

      // choose palette
      var topColor, sideLeft, sideFront, sideRight;
      if (tile.accent && accentOn) {
        var base = ACCENT_COLORS[tile.accent];
        topColor = base;
        sideLeft = shade(base, 0.82);
        sideFront = shade(base, 0.72);
        sideRight = shade(base, 0.64);
      } else {
        // subtle slope shading so the undulation reads smoothly
        var dh = (heightAt(tile, t + 0.05) - h) / 0.05;
        var factor = clamp(0.985 + (dh * 0.0045), 0.955, 1.025);
        topColor = tint('#F7F6F2', factor);
        sideLeft = '#DCD9D1';
        sideFront = '#D0CCC2';
        sideRight = '#C4BFB4';
      }

      // ping highlight overrides the plain top face colour
      var pingAlpha = 0;
      if (ping.tile === tile) {
        var elapsed = timeNow - ping.start;
        if (elapsed >= 0 && elapsed <= ping.duration) {
          // ease in/out
          pingAlpha = Math.sin(clamp(elapsed / ping.duration, 0, 1) * Math.PI);
        } else if (elapsed > ping.duration) {
          ping.tile = null;
        }
      }

      // ---- side faces (base at h - THICKNESS) ----
      var baseY = screenY + THICKNESS * scale;
      var sideStroke = 'rgba(30,28,24,0.06)';
      ctx.lineWidth = 1;
      ctx.strokeStyle = sideStroke;

      for (var k = 0; k < 6; k++) {
        var p0 = projCorners[k];
        var p1 = projCorners[(k + 1) % 6];
        // outward normal of this edge in projected space (approximate)
        var ex = p1.x - p0.x;
        var ey = p1.y - p0.y;
        // screen-space normal (perpendicular); +y means facing viewer
        var nx = ey;
        var ny = -ex;
        if (ny <= 0) continue; // back-facing

        var ang = Math.atan2(ny, nx);
        var faceColor;
        // map the normal angle to left/front/right bucket
        var deg = ang / DEG;
        if (deg > -150 && deg <= -30) {
          faceColor = sideFront;
        } else if (deg > -30 && deg <= 60) {
          faceColor = sideRight;
        } else {
          faceColor = sideLeft;
        }

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p1.x, p1.y + (baseY - screenY));
        ctx.lineTo(p0.x, p0.y + (baseY - screenY));
        ctx.closePath();
        ctx.fillStyle = faceColor;
        ctx.fill();
        ctx.stroke();
      }

      // ---- top face ----
      ctx.beginPath();
      ctx.moveTo(projCorners[0].x, projCorners[0].y);
      for (var m = 1; m < 6; m++) {
        ctx.lineTo(projCorners[m].x, projCorners[m].y);
      }
      ctx.closePath();

      if (pingAlpha > 0.001) {
        ctx.fillStyle = topColor;
        ctx.fill();
        ctx.globalAlpha = pingAlpha;
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(0,0,0,' + (0.9 * pingAlpha) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.fillStyle = topColor;
        ctx.fill();
      }

      // thin highlight stroke + soft outer edge
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(30,28,24,0.07)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    /* --- frame ------------------------------------------------ */
    function render(frameTime) {
      // clear (leave transparent; CSS supplies the background)
      ctx.clearRect(0, 0, width, height);

      var t = animTime;

      // pick a new ping tile occasionally (only when animating)
      if (!reducedMotion && running && t >= nextPingAt) {
        nextPingAt = t + 3.5;
        if (!ping.tile) {
          // choose a random visible plain (non-accent) tile
          var candidates = [];
          for (var i = 0; i < tiles.length; i++) {
            var cand = tiles[i];
            if (cand.accent && accentOn) continue;
            if (cand.sx < 0 || cand.sx > width || cand.sy < 0 || cand.sy > height) continue;
            candidates.push(cand);
          }
          if (candidates.length) {
            ping.tile = candidates[(Math.random() * candidates.length) | 0];
            ping.start = t;
          }
        }
      }

      for (var j = 0; j < tiles.length; j++) {
        drawTile(tiles[j], t, t);
      }

      // frame timestamp for ping expiry in real seconds == animTime
      lastTime = frameTime;
    }

    /* --- animation loop -------------------------------------- */
    function loop(frameTime) {
      if (destroyed) return;

      // smooth pointer strength in/out
      var target = pointer.inside ? 1 : 0;
      pointer.strength += (target - pointer.strength) * 0.08;
      if (pointer.strength < 0.0005) pointer.strength = 0;

      if (lastTime === 0) lastTime = frameTime;
      var dt = Math.min((frameTime - lastTime) / 1000, 0.05);
      animTime += dt * speed;

      render(animTime);
      lastTime = frameTime;

      if (running && !reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    }

    function start() {
      if (destroyed || reducedMotion) return;
      if (running) return;
      running = true;
      lastTime = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function stop() {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    /* --- pointer tracking ------------------------------------ */
    function onPointerMove(e) {
      var rect = canvas.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.inside = true;
      } else {
        pointer.inside = false;
      }
    }

    function onPointerLeaveWindow() {
      pointer.inside = false;
    }

    /* --- visibility ------------------------------------------ */
    var io = null;
    function onIntersect(entries) {
      for (var i = 0; i < entries.length; i++) {
        visible = entries[i].isIntersecting;
      }
      if (visible && !document.hidden) start();
      else stop();
    }

    var ro = null;
    function onResize() {
      resize();
      if (reducedMotion) {
        render(0);
      }
    }

    function onVisibilityChange() {
      if (document.hidden) stop();
      else if (visible) start();
    }

    /* --- init ------------------------------------------------ */
    reducedMotion = !!(window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    buildTiles();
    resize();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeaveWindow, { passive: true });
    window.addEventListener('blur', onPointerLeaveWindow);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', onResize);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(onIntersect, { threshold: 0.01 });
      io.observe(canvas);
    }

    if (reducedMotion) {
      // single static frame, no animation
      render(0);
    } else {
      start();
    }

    /* --- public api ------------------------------------------ */
    return {
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        stop();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeaveWindow);
        window.removeEventListener('blur', onPointerLeaveWindow);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        if (ro) { ro.disconnect(); ro = null; }
        else { window.removeEventListener('resize', onResize); }
        if (io) { io.disconnect(); io = null; }
        tiles = [];
      },
      setAccent: function (on) {
        accentOn = !!on;
        if (reducedMotion) render(0);
      }
    };
  }

  /* --------------------------- expose --------------------------- */
  window.HexField = { mount: mount };
})();