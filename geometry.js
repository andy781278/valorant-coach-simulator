// Map geometry: line of sight between spots, polygons, facing checks.
//
// Map JSON format (coordinates are map units, y grows downward, heights are meters):
// {
//   name, width, height, metersPerUnit,
//   zones:  [{ id, name, poly: [[x,y], ...] }],
//   paths:  [{ a: zoneId, b: zoneId, seconds: number|null }],   // null = auto from distance
//   walls:  [{ x1, y1, x2, y2, base: 0, height: 3 }],          // blocks sight between base and base+height
//   spots:  [{ id, name, zone, x, y, elevation, cover }],       // cover: none | half | three_quarter
//   visOverrides: { "spotA|spotB": true | false }               // key uses the two ids sorted
// }
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SimGeo = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  function pairKey(a, b) { return a < b ? a + '|' + b : b + '|' + a; }

  // Returns t along p1->p2 where it crosses segment p3->p4, or -1.
  function segIntersectT(x1, y1, x2, y2, x3, y3, x4, y4) {
    const d = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3);
    if (Math.abs(d) < 1e-9) return -1;
    const t = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / d;
    const u = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / d;
    if (t < 0 || t > 1 || u < 0 || u > 1) return -1;
    return t;
  }

  function dist(ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); }

  // Height-aware line of sight. The sight line goes eye to eye. A wall blocks it when the
  // line crosses the wall in 2D and the line's height at that point is inside the wall.
  function lineOfSight(map, s1, s2, cfg, opts) {
    opts = opts || {};
    const e1 = (s1.elevation || 0) + (opts.eye1 != null ? opts.eye1 : cfg.eyeHeight.standing);
    const e2 = (s2.elevation || 0) + (opts.eye2 != null ? opts.eye2 : cfg.eyeHeight.standing);
    const meters = dist(s1.x, s1.y, s2.x, s2.y) * (map.metersPerUnit || 1);
    if (meters > cfg.maxSightMeters) return { visible: false, blockedBy: 'range', meters };
    for (let i = 0; i < map.walls.length; i++) {
      const w = map.walls[i];
      const t = segIntersectT(s1.x, s1.y, s2.x, s2.y, w.x1, w.y1, w.x2, w.y2);
      if (t < 0) continue;
      const h = e1 + (e2 - e1) * t;
      const base = w.base || 0;
      if (h >= base && h <= base + w.height) return { visible: false, blockedBy: i, meters };
    }
    return { visible: true, blockedBy: null, meters };
  }

  // Returns { auto: {key: bool}, get(idA, idB) -> bool } with overrides applied.
  function computeVisibility(map, cfg) {
    const auto = {};
    const spots = map.spots;
    for (let i = 0; i < spots.length; i++) {
      for (let j = i + 1; j < spots.length; j++) {
        auto[pairKey(spots[i].id, spots[j].id)] = lineOfSight(map, spots[i], spots[j], cfg).visible;
      }
    }
    const over = map.visOverrides || {};
    return {
      auto: auto,
      get: function (a, b) {
        if (a === b) return true;
        const k = pairKey(a, b);
        if (k in over) return over[k];
        return !!auto[k];
      }
    };
  }

  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function centroid(poly) {
    let x = 0, y = 0;
    for (const p of poly) { x += p[0]; y += p[1]; }
    return [x / poly.length, y / poly.length];
  }

  // Is `target` inside the view cone of someone at `from` looking toward `lookAt`?
  function inFov(from, lookAt, target, fovDeg) {
    const fx = lookAt.x - from.x, fy = lookAt.y - from.y;
    const tx = target.x - from.x, ty = target.y - from.y;
    const fl = Math.hypot(fx, fy), tl = Math.hypot(tx, ty);
    if (fl < 1e-9 || tl < 1e-9) return true;
    const cos = (fx * tx + fy * ty) / (fl * tl);
    return cos >= Math.cos((fovDeg / 2) * Math.PI / 180);
  }

  // Walk time for a path: explicit seconds, else centroid distance / run speed.
  function pathSeconds(map, path, cfg) {
    if (path.seconds != null) return path.seconds;
    const za = map.zones.find(z => z.id === path.a), zb = map.zones.find(z => z.id === path.b);
    if (!za || !zb) return null;
    const ca = centroid(za.poly), cb = centroid(zb.poly);
    return Math.round(dist(ca[0], ca[1], cb[0], cb[1]) * (map.metersPerUnit || 1) / cfg.runSpeedMps * 10) / 10;
  }

  return { pairKey, segIntersectT, dist, lineOfSight, computeVisibility, pointInPoly, centroid, inFov, pathSeconds };
});
