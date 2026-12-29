(function () {
  'use strict';

  var KINDS = ['thunderstorm', 'sandstorm', 'emp', 'heavy_rain'];
  var LABELS = {
    thunderstorm: '雷暴',
    sandstorm: '沙尘暴',
    emp: '电磁风暴',
    heavy_rain: '强降雨'
  };
  var COLORS = {
    thunderstorm: '#93c5fd',
    sandstorm: '#c49a5c',
    emp: '#facc15',
    heavy_rain: '#7c90a6'
  };
  var DEFAULTS = {
    thunderstorm: 30,
    sandstorm: 45,
    emp: 75,
    heavy_rain: 65
  };

  var COLS = 25;
  var ROWS = 13;
  var S = 20;
  var SQRT3 = Math.sqrt(3);
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var BASE_FILL = '#17181b';
  var BASE_STROKE = '#2a2b30';
  var ROUTE_FILL = 'rgba(125,211,252,0.16)';

  var SEV_COLORS = {
    clear: '#7dd3fc',
    intercept: '#fdba74',
    affected: '#fb923c',
    blocked: '#ef4444'
  };

  // Seeded PRNG (mulberry32)
  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        el.setAttribute(keys[i], attrs[keys[i]]);
      }
    }
    return el;
  }

  function keyOf(col, row) {
    return col + ',' + row;
  }

  function parseKey(k) {
    var p = k.split(',');
    return { col: +p[0], row: +p[1] };
  }

  // odd-q offset -> cube coordinates
  function oddqToCube(col, row) {
    var x = col;
    var z = row - (col - (col & 1)) / 2;
    var y = -x - z;
    return { x: x, y: y, z: z };
  }

  function cubeToAxial(c) {
    return { q: c.x, r: c.z };
  }

  function cubeDistance(a, b) {
    return (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z)) / 2;
  }

  function tileCenter(col, row) {
    var x = S * 1.5 * col + S + 2;
    var y = S * SQRT3 * (row + 0.5 * (col & 1)) + S * SQRT3 / 2 + 2;
    return { x: x, y: y };
  }

  function hexRadiusPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var ang = (Math.PI / 180) * (60 * i);
      pts.push((cx + r * Math.cos(ang)).toFixed(2) + ',' + (cy + r * Math.sin(ang)).toFixed(2));
    }
    return pts.join(' ');
  }

  // Cube direction neighbors (for pointy/flat usage all 6 axial dirs)
  var CUBE_DIRS = [
    { x: 1, y: -1, z: 0 },
    { x: 1, y: 0, z: -1 },
    { x: 0, y: 1, z: -1 },
    { x: -1, y: 1, z: 0 },
    { x: -1, y: 0, z: 1 },
    { x: 0, y: -1, z: 1 }
  ];

  // cube from odd-q offset using our conversion:
  // col -> x, z = row - (col - (col&1))/2
  // To step cube and convert back to odd-q:
  function cubeToOddq(c) {
    var col = c.x;
    var row = c.z + (col - (col & 1)) / 2;
    return { col: col, row: row };
  }

  // Cube lerp between two cube points
  function cubeLerp(a, b, t) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t
    };
  }

  function cubeRound(c) {
    var rx = Math.round(c.x);
    var ry = Math.round(c.y);
    var rz = Math.round(c.z);
    var xDiff = Math.abs(rx - c.x);
    var yDiff = Math.abs(ry - c.y);
    var zDiff = Math.abs(rz - c.z);
    if (xDiff > yDiff && xDiff > zDiff) {
      rx = -ry - rz;
    } else if (yDiff > zDiff) {
      ry = -rx - rz;
    } else {
      rz = -rx - ry;
    }
    return { x: rx, y: ry, z: rz };
  }

  // Hex line between two offset coords
  function hexLine(col1, row1, col2, row2) {
    var a = oddqToCube(col1, row1);
    var b = oddqToCube(col2, row2);
    var dist = Math.round(cubeDistance(a, b));
    var out = [];
    for (var i = 0; i <= dist; i++) {
      var t = dist === 0 ? 0 : i / dist;
      var c = cubeRound(cubeLerp(a, b, t));
      var oq = cubeToOddq(c);
      out.push({ col: Math.round(oq.col), row: Math.round(oq.row) });
    }
    return out;
  }

  function dedupePath(list) {
    var seen = {};
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var k = keyOf(list[i].col, list[i].row);
      if (!seen[k]) {
        seen[k] = true;
        out.push(list[i]);
      }
    }
    return out;
  }

  function buildRoute() {
    var start = { col: 1, row: 6 };
    var mid = { col: 12, row: 3 };
    var end = { col: 23, row: 6 };
    var line1 = hexLine(start.col, start.row, mid.col, mid.row);
    var line2 = hexLine(mid.col, mid.row, end.col, end.row);
    // concatenate, removing duplicate midpoint
    var combined = line1.concat(line2.slice(1));
    return dedupePath(combined);
  }

  function HazardSimMount(svgEl, options) {
    options = options || {};
    var onStatus = typeof options.onStatus === 'function' ? options.onStatus : function () {};

    // Clear children
    while (svgEl.firstChild) {
      svgEl.removeChild(svgEl.firstChild);
    }

    // Compute viewBox to fit grid exactly
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    var tilePoints = {};
    for (var col = 0; col < COLS; col++) {
      for (var row = 0; row < ROWS; row++) {
        var c = tileCenter(col, row);
        // hex bounding (approximate using S)
        minX = Math.min(minX, c.x - S);
        maxX = Math.max(maxX, c.x + S);
        minY = Math.min(minY, c.y - S * SQRT3 / 2);
        maxY = Math.max(maxY, c.y + S * SQRT3 / 2);
        tilePoints[keyOf(col, row)] = c;
      }
    }
    var pad = 2;
    var vbW = (maxX - minX) + pad * 2;
    var vbH = (maxY - minY) + pad * 2;
    svgEl.setAttribute('viewBox', (minX - pad).toFixed(2) + ' ' + (minY - pad).toFixed(2) + ' ' + vbW.toFixed(2) + ' ' + vbH.toFixed(2));
    svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    // Groups
    var gTiles = makeEl('g', { 'class': 'hs-tiles' });
    var gRoute = makeEl('g', { 'class': 'hs-route' });
    var gDetour = makeEl('g', { 'class': 'hs-detour' });
    var gMarks = makeEl('g', { 'class': 'hs-marks' });
    svgEl.appendChild(gTiles);
    svgEl.appendChild(gRoute);
    svgEl.appendChild(gDetour);
    svgEl.appendChild(gMarks);

    // Tiles storage
    var tileEls = {};

    function createTiles() {
      for (var col = 0; col < COLS; col++) {
        for (var row = 0; row < ROWS; row++) {
          var c = tileCenter(col, row);
          var k = keyOf(col, row);
          var poly = makeEl('polygon', {
            'class': 'hs-tile',
            'points': hexRadiusPoints(c.x, c.y, S * 0.92),
            'fill': BASE_FILL,
            'stroke': BASE_STROKE,
            'stroke-width': 1
          });
          var title = makeEl('title', {});
          title.textContent = '';
          poly.appendChild(title);
          (function (p, key) {
            p.addEventListener('pointerenter', function () {
              p.classList.add('is-hover');
              var oq = parseKey(key);
              var cube = oddqToCube(oq.col, oq.row);
              var ax = cubeToAxial(cube);
              var wk = weather[key];
              var name = wk ? LABELS[wk] : '平原';
              var titleEl = p.querySelector('title');
              if (titleEl) {
                titleEl.textContent = 'Q ' + ax.q + ' · R ' + ax.r + ' · ' + name;
              }
              // sync standard title attribute too (lightweight)
              p.setAttribute('data-info', 'Q ' + ax.q + ' · R ' + ax.r + ' · ' + name);
            });
            p.addEventListener('pointerleave', function () {
              p.classList.remove('is-hover');
            });
          })(poly, k);
          gTiles.appendChild(poly);
          tileEls[k] = poly;
        }
      }
    }
    createTiles();

    // Route definition
    var routeTiles = buildRoute();
    var routeKeys = {};
    for (var ri = 0; ri < routeTiles.length; ri++) {
      routeKeys[keyOf(routeTiles[ri].col, routeTiles[ri].row)] = true;
    }

    // Route polylines (glow first, then main) — stored so we can recolor
    var routeGlow = makeEl('polyline', {
      'class': 'hs-route-glow',
      'fill': 'none',
      'stroke': 'rgba(125,211,252,0.18)',
      'stroke-width': 9,
      'stroke-linejoin': 'round',
      'stroke-linecap': 'round'
    });
    var routeLine = makeEl('polyline', {
      'class': 'hs-route-line',
      'fill': 'none',
      'stroke': SEV_COLORS.clear,
      'stroke-width': 2.5,
      'stroke-linejoin': 'round',
      'stroke-linecap': 'round'
    });
    var routePtsArr = [];
    for (var rj = 0; rj < routeTiles.length; rj++) {
      var rc = tileCenter(routeTiles[rj].col, routeTiles[rj].row);
      routePtsArr.push(rc.x.toFixed(2) + ',' + rc.y.toFixed(2));
    }
    var routePtsStr = routePtsArr.join(' ');
    routeGlow.setAttribute('points', routePtsStr);
    routeLine.setAttribute('points', routePtsStr);
    gRoute.appendChild(routeGlow);
    gRoute.appendChild(routeLine);

    // Start / End markers
    var startTile = routeTiles[0];
    var endTile = routeTiles[routeTiles.length - 1];
    var startC = tileCenter(startTile.col, startTile.row);
    var endC = tileCenter(endTile.col, endTile.row);

    var startCircle = makeEl('circle', {
      'cx': startC.x,
      'cy': startC.y,
      'r': S * 0.45,
      'stroke': '#ffffff',
      'stroke-width': 2,
      'fill': 'none'
    });
    var startDot = makeEl('circle', {
      'cx': startC.x,
      'cy': startC.y,
      'r': 3,
      'fill': '#ffffff'
    });
    var startLabel = makeEl('text', {
      'x': startC.x,
      'y': startC.y - S * 0.75,
      'fill': '#9a9aa0',
      'font-size': 8,
      'letter-spacing': 1.5,
      'font-family': 'monospace',
      'text-anchor': 'middle'
    });
    startLabel.textContent = 'START';

    var squareSide = S * 0.8;
    var endSquare = makeEl('rect', {
      'x': endC.x - squareSide / 2,
      'y': endC.y - squareSide / 2,
      'width': squareSide,
      'height': squareSide,
      'stroke': '#ffffff',
      'stroke-width': 2,
      'fill': 'none'
    });
    var endLabel = makeEl('text', {
      'x': endC.x,
      'y': endC.y - S * 0.75,
      'fill': '#9a9aa0',
      'font-size': 8,
      'letter-spacing': 1.5,
      'font-family': 'monospace',
      'text-anchor': 'middle'
    });
    endLabel.textContent = 'END';

    gMarks.appendChild(startCircle);
    gMarks.appendChild(startDot);
    gMarks.appendChild(startLabel);
    gMarks.appendChild(endSquare);
    gMarks.appendChild(endLabel);

    // Probs & weather state
    var probs = {
      thunderstorm: DEFAULTS.thunderstorm,
      sandstorm: DEFAULTS.sandstorm,
      emp: DEFAULTS.emp,
      heavy_rain: DEFAULTS.heavy_rain
    };
    var weather = {};
    var seed = (typeof options.seed === 'number' && isFinite(options.seed)) ? Math.floor(options.seed) : 1337;
    var currentSeverity = 'clear';
    var currentStatus = { severity: 'clear', label: '通畅', hits: 0, kinds: [], routeLength: routeTiles.length, detourLength: null };

    // Precompute cube coords per key
    var cubeCache = {};
    for (var cc = 0; cc < COLS; cc++) {
      for (var cr = 0; cr < ROWS; cr++) {
        var ck = keyOf(cc, cr);
        cubeCache[ck] = oddqToCube(cc, cr);
      }
    }

    function distBetweenKeys(k1, k2) {
      return cubeDistance(cubeCache[k1], cubeCache[k2]);
    }

    function neighborsOfKey(k) {
      var oq = parseKey(k);
      var c = cubeCache[k];
      var out = [];
      for (var i = 0; i < CUBE_DIRS.length; i++) {
        var nx = c.x + CUBE_DIRS[i].x;
        var ny = c.y + CUBE_DIRS[i].y;
        var nz = c.z + CUBE_DIRS[i].z;
        var nq = cubeToOddq({ x: nx, y: ny, z: nz });
        var nc = Math.round(nq.col);
        var nr = Math.round(nq.row);
        if (nc >= 0 && nc < COLS && nr >= 0 && nr < ROWS) {
          out.push(keyOf(nc, nr));
        }
      }
      return out;
    }

    function paintTiles() {
      for (var k in tileEls) {
        if (!Object.prototype.hasOwnProperty.call(tileEls, k)) continue;
        var el = tileEls[k];
        var wk = weather[k];
        el.classList.remove('is-w', 'is-w-thunderstorm', 'is-w-sandstorm', 'is-w-emp', 'is-w-heavy_rain', 'is-route', 'is-detour');
        el.style.animationDelay = '';
        if (wk) {
          el.classList.add('is-w', 'is-w-' + wk);
          el.setAttribute('fill', COLORS[wk]);
          el.setAttribute('fill-opacity', '0.62');
          if (wk === 'emp') {
            el.setAttribute('stroke', '#facc15');
            el.setAttribute('stroke-width', '1.2');
          } else {
            el.setAttribute('stroke', BASE_STROKE);
            el.setAttribute('stroke-width', '1');
          }
          // animation delay 0-2s
          el.style.animationDelay = (Math.random() * 2).toFixed(2) + 's';
        } else {
          if (routeKeys[k]) {
            el.classList.add('is-route');
            el.setAttribute('fill', ROUTE_FILL);
          } else {
            el.setAttribute('fill', BASE_FILL);
          }
          el.setAttribute('fill-opacity', '1');
          el.setAttribute('stroke', BASE_STROKE);
          el.setAttribute('stroke-width', '1');
        }
      }
    }

    function regenerate() {
      // Advance seed each regenerate
      seed = (seed + 1) | 0;
      var rand = mulberry32(seed);

      weather = {};

      var startKey = keyOf(1, 6);
      var endKey = keyOf(23, 6);

      var kindOrder = ['heavy_rain', 'sandstorm', 'thunderstorm', 'emp'];
      for (var ki = 0; ki < kindOrder.length; ki++) {
        var kind = kindOrder[ki];
        var p = probs[kind];
        var fronts = Math.floor(p / 34) + ((rand() < (p % 34) / 34) ? 1 : 0);
        for (var f = 0; f < fronts; f++) {
          // pick random center not within distance 3 of start/end
          var centerKey = null;
          var attempts = 0;
          while (attempts < 50) {
            var cCol = Math.floor(rand() * COLS);
            var cRow = Math.floor(rand() * ROWS);
            var cand = keyOf(cCol, cRow);
            if (distBetweenKeys(cand, startKey) > 3 && distBetweenKeys(cand, endKey) > 3) {
              centerKey = cand;
              break;
            }
            attempts++;
          }
          if (!centerKey) continue;
          var ccube = cubeCache[centerKey];
          var radius = 1 + Math.floor(rand() * 3); // 1..3
          // iterate all tiles to assign within radius
          for (var k in tileEls) {
            if (!Object.prototype.hasOwnProperty.call(tileEls, k)) continue;
            var d = cubeDistance(ccube, cubeCache[k]);
            if (d <= radius) {
              weather[k] = kind;
            } else if (d === radius + 1 && rand() < 0.35) {
              weather[k] = kind;
            }
          }
        }
      }

      paintTiles();
      evaluate();
    }

    function removeChildrenOf(g) {
      while (g.firstChild) g.removeChild(g.firstChild);
    }

    function evaluate() {
      // Remove previous detour & warning markers
      removeChildrenOf(gDetour);
      removeChildrenOf(gMarks);
      // Re-add start/end markers! Wait: gMarks holds start/end too. We must rebuild start/end after clearing.
      // Re-append persistent markers.
      gMarks.appendChild(startCircle);
      gMarks.appendChild(startDot);
      gMarks.appendChild(startLabel);
      gMarks.appendChild(endSquare);
      gMarks.appendChild(endLabel);

      var hits = [];
      var nearby = [];
      for (var i = 0; i < routeTiles.length; i++) {
        var k = keyOf(routeTiles[i].col, routeTiles[i].row);
        if (weather[k]) {
          hits.push(k);
        } else {
          var nb = neighborsOfKey(k);
          var hasWeatherNb = false;
          for (var j = 0; j < nb.length; j++) {
            if (weather[nb[j]]) { hasWeatherNb = true; break; }
          }
          if (hasWeatherNb) nearby.push(k);
        }
      }

      var hasBlockingKind = false;
      for (var hi = 0; hi < hits.length; hi++) {
        var hk = weather[hits[hi]];
        if (hk === 'emp' || hk === 'thunderstorm') { hasBlockingKind = true; break; }
      }

      var severity, label;
      if (hasBlockingKind) {
        severity = 'blocked'; label = '阻断';
      } else if (hits.length > 0) {
        severity = 'affected'; label = '受影响';
      } else if (nearby.length > 0) {
        severity = 'intercept'; label = '拦截预警';
      } else {
        severity = 'clear'; label = '通畅';
      }

      // recolor route
      var strokeColor = SEV_COLORS[severity];
      routeLine.setAttribute('stroke', strokeColor);
      routeGlow.setAttribute('stroke', 'rgba(125,211,252,0.18)');

      // toggle class sev-
      var sevClasses = ['sev-clear', 'sev-intercept', 'sev-affected', 'sev-blocked'];
      for (var si = 0; si < sevClasses.length; si++) {
        svgEl.classList.remove(sevClasses[si]);
      }
      svgEl.classList.add('sev-' + severity);

      // warning marker
      var markerKey = null;
      if (hits.length > 0) {
        markerKey = hits[0];
      } else if (nearby.length > 0) {
        markerKey = nearby[0];
      }
      if (markerKey) {
        var mkOq = parseKey(markerKey);
        var mkC = tileCenter(mkOq.col, mkOq.row);
        var warnG = makeEl('g', { 'class': 'hs-warn' });
        warnG.setAttribute('transform', 'translate(' + mkC.x.toFixed(2) + ',' + (mkC.y - S).toFixed(2) + ')');
        var triSize = 16;
        var triPath = makeEl('path', {
          'd': 'M 0 ' + (-triSize / 2) + ' L ' + (triSize / 2) + ' ' + (triSize / 2) + ' L ' + (-triSize / 2) + ' ' + (triSize / 2) + ' Z',
          'fill': '#f07a1a'
        });
        var exclam = makeEl('text', {
          'x': 0,
          'y': triSize * 0.35,
          'fill': '#000000',
          'font-size': 11,
          'font-weight': 'bold',
          'text-anchor': 'middle',
          'font-family': 'monospace'
        });
        exclam.textContent = '!';
        warnG.appendChild(triPath);
        warnG.appendChild(exclam);
        gMarks.appendChild(warnG);
      }

      // unique kinds with names
      var seenKinds = {};
      var kindsArr = [];
      for (var hii = 0; hii < hits.length; hii++) {
        var kind = weather[hits[hii]];
        if (!seenKinds[kind]) {
          seenKinds[kind] = true;
          kindsArr.push({ kind: kind, name: LABELS[kind], color: COLORS[kind] });
        }
      }

      currentSeverity = severity;
      var status = {
        severity: severity,
        label: label,
        hits: hits.length,
        kinds: kindsArr,
        routeLength: routeTiles.length,
        detourLength: null
      };
      currentStatus = status;
      onStatus(status);
    }

    // A* pathfinding
    function findPath(avoidEmpThunderAdjacency) {
      var startKey = keyOf(routeTiles[0].col, routeTiles[0].row);
      var endKey = keyOf(routeTiles[routeTiles.length - 1].col, routeTiles[routeTiles.length - 1].row);

      // build impassable set
      var impassable = {};
      for (var wk in weather) {
        if (!Object.prototype.hasOwnProperty.call(weather, wk)) continue;
        impassable[wk] = true;
      }
      if (avoidEmpThunderAdjacency) {
        for (var wk2 in weather) {
          if (!Object.prototype.hasOwnProperty.call(weather, wk2)) continue;
          var kk = weather[wk2];
          if (kk === 'emp' || kk === 'thunderstorm') {
            var nbs = neighborsOfKey(wk2);
            for (var ni = 0; ni < nbs.length; ni++) {
              impassable[nbs[ni]] = true;
            }
          }
        }
      }
      // ensure start/end passable
      delete impassable[startKey];
      delete impassable[endKey];

      var endCube = cubeCache[endKey];

      // priority queue via simple array (small grid)
      var open = [{ key: startKey, g: 0, f: cubeDistance(cubeCache[startKey], endCube) }];
      var gScore = {};
      gScore[startKey] = 0;
      var cameFrom = {};
      var closed = {};

      while (open.length > 0) {
        // pop lowest f
        var bestIdx = 0;
        for (var oi = 1; oi < open.length; oi++) {
          if (open[oi].f < open[bestIdx].f) bestIdx = oi;
        }
        var cur = open.splice(bestIdx, 1)[0];
        var curKey = cur.key;

        if (closed[curKey]) continue;
        closed[curKey] = true;

        if (curKey === endKey) {
          // reconstruct
          var path = [];
          var node = curKey;
          while (node) {
            var oq = parseKey(node);
            path.unshift({ col: oq.col, row: oq.row });
            node = cameFrom[node];
          }
          return path;
        }

        var nbKeys = neighborsOfKey(curKey);
        for (var nbi = 0; nbi < nbKeys.length; nbi++) {
          var nk = nbKeys[nbi];
          if (impassable[nk] || closed[nk]) continue;
          var tentative = cur.g + 1;
          if (gScore[nk] === undefined || tentative < gScore[nk]) {
            gScore[nk] = tentative;
            cameFrom[nk] = curKey;
            open.push({
              key: nk,
              g: tentative,
              f: tentative + cubeDistance(cubeCache[nk], endCube)
            });
          }
        }
      }
      return null;
    }

    function detour() {
      // Remove previous detour drawing
      removeChildrenOf(gDetour);

      // clear is-detour class from tiles
      for (var k in tileEls) {
        if (Object.prototype.hasOwnProperty.call(tileEls, k)) {
          tileEls[k].classList.remove('is-detour');
        }
      }

      var path = findPath(true);
      if (!path) {
        path = findPath(false);
      }
      if (!path) {
        var failStatus = {
          severity: currentStatus.severity,
          label: '无可用绕行',
          hits: currentStatus.hits,
          kinds: currentStatus.kinds,
          routeLength: routeTiles.length,
          detourLength: null
        };
        currentStatus = failStatus;
        onStatus(failStatus);
        return;
      }

      // draw polyline
      var pts = [];
      for (var i = 0; i < path.length; i++) {
        var c = tileCenter(path[i].col, path[i].row);
        pts.push(c.x.toFixed(2) + ',' + c.y.toFixed(2));
        var pk = keyOf(path[i].col, path[i].row);
        if (tileEls[pk]) {
          tileEls[pk].classList.add('is-detour');
        }
      }
      var poly = makeEl('polyline', {
        'class': 'hs-detour-line',
        'fill': 'none',
        'stroke': '#fde047',
        'stroke-width': 2.5,
        'stroke-dasharray': '7 5',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'points': pts.join(' ')
      });
      gDetour.appendChild(poly);

      // midpoint label
      var midIdx = Math.floor(path.length / 2);
      var midC = tileCenter(path[midIdx].col, path[midIdx].row);
      var detourLabel = makeEl('text', {
        'x': midC.x,
        'y': midC.y - S * 0.7,
        'fill': '#fde047',
        'font-size': 8,
        'letter-spacing': 1.5,
        'font-family': 'monospace',
        'text-anchor': 'middle'
      });
      detourLabel.textContent = 'DETOUR';
      gDetour.appendChild(detourLabel);

      var status = {
        severity: 'detour',
        label: '已规划绕行',
        hits: currentStatus.hits,
        kinds: currentStatus.kinds,
        routeLength: routeTiles.length,
        detourLength: path.length
      };
      currentStatus = status;
      onStatus(status);
    }

    function setProb(kind, value) {
      if (!LABELS[kind]) return;
      var v = Number(value);
      if (isNaN(v)) v = 0;
      v = Math.max(0, Math.min(100, v));
      probs[kind] = v;
      // do NOT auto regenerate
    }

    function getProbs() {
      return {
        thunderstorm: probs.thunderstorm,
        sandstorm: probs.sandstorm,
        emp: probs.emp,
        heavy_rain: probs.heavy_rain
      };
    }

    function reset() {
      probs = {
        thunderstorm: DEFAULTS.thunderstorm,
        sandstorm: DEFAULTS.sandstorm,
        emp: DEFAULTS.emp,
        heavy_rain: DEFAULTS.heavy_rain
      };
      regenerate();
    }

    // Initial generation
    regenerate();

    var api = {
      setProb: setProb,
      getProbs: getProbs,
      regenerate: regenerate,
      detour: detour,
      reset: reset
    };
    return api;
  }

  window.HazardSim = {
    mount: function (svgEl, options) {
      return HazardSimMount(svgEl, options);
    }
  };
})();