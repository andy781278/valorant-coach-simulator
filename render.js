// Shared canvas drawing for the editor and the fight harness.
// view = { scale, ox, oy }: screen = world * scale + offset.
(function (root) {
  const ZONE_COLORS = ['#3b82f6', '#22c55e', '#eab308', '#ef4444', '#a855f7', '#14b8a6', '#f97316', '#ec4899'];

  function toScreen(view, x, y) { return [x * view.scale + view.ox, y * view.scale + view.oy]; }
  function toWorld(view, sx, sy) { return [(sx - view.ox) / view.scale, (sy - view.oy) / view.scale]; }

  function fitView(map, w, h, pad) {
    pad = pad == null ? 20 : pad;
    const scale = Math.min((w - pad * 2) / map.width, (h - pad * 2) / map.height);
    return { scale, ox: (w - map.width * scale) / 2, oy: (h - map.height * scale) / 2 };
  }

  function zoneColor(i) { return ZONE_COLORS[i % ZONE_COLORS.length]; }

  // Wall color by height: low cover = light, full wall = white.
  function wallStyle(w) {
    if (w.height < 1.3) return { color: '#fde68a', width: 2 };   // standing players see over
    if (w.height < 6) return { color: '#fb923c', width: 3 };
    return { color: '#e5e7eb', width: 3 };
  }

  function drawMap(ctx, map, view, opts) {
    opts = opts || {};
    const layers = opts.layers || { zones: true, walls: true, paths: true, spots: true, labels: true };
    const sel = opts.selected || null;

    if (opts.bg && opts.bg.img) {
      const b = opts.bg;
      ctx.save();
      ctx.globalAlpha = b.opacity;
      const [x, y] = toScreen(view, b.x, b.y);
      ctx.drawImage(b.img, x, y, b.img.width * b.scale * view.scale, b.img.height * b.scale * view.scale);
      ctx.restore();
    }

    // map bounds
    const [bx, by] = toScreen(view, 0, 0);
    ctx.strokeStyle = '#333'; ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, map.width * view.scale, map.height * view.scale);

    if (layers.zones) {
      map.zones.forEach((z, i) => {
        if (!z.poly.length) return;
        ctx.beginPath();
        z.poly.forEach((p, k) => { const [x, y] = toScreen(view, p[0], p[1]); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
        ctx.closePath();
        const c = zoneColor(i);
        const isSel = sel && sel.type === 'zone' && sel.id === z.id;
        ctx.fillStyle = c + (isSel ? '55' : (z.elevation ? '38' : '22'));
        ctx.fill();
        ctx.strokeStyle = c + (isSel ? 'ff' : '88'); ctx.lineWidth = isSel ? 2 : 1;
        ctx.stroke();
        if (isSel) {
          z.poly.forEach(p => { const [x, y] = toScreen(view, p[0], p[1]); ctx.fillStyle = '#fff'; ctx.fillRect(x - 3, y - 3, 6, 6); });
        }
      });
    }

    if (layers.paths) {
      const Geo = root.SimGeo;
      ctx.setLineDash([4, 4]);
      for (const p of map.paths) {
        const za = map.zones.find(z => z.id === p.a), zb = map.zones.find(z => z.id === p.b);
        if (!za || !zb || !za.poly.length || !zb.poly.length) continue;
        const ca = Geo.centroid(za.poly), cb = Geo.centroid(zb.poly);
        const [x1, y1] = toScreen(view, ca[0], ca[1]), [x2, y2] = toScreen(view, cb[0], cb[1]);
        const isSel = sel && sel.type === 'path' && sel.a === p.a && sel.b === p.b;
        ctx.strokeStyle = isSel ? '#fff' : 'rgba(255,255,255,.35)'; ctx.lineWidth = isSel ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        if (layers.labels && opts.config) {
          const s = Geo.pathSeconds(map, p, opts.config);
          ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.font = '10px sans-serif';
          ctx.fillText((p.seconds == null ? '~' : '') + s + 's', (x1 + x2) / 2 + 3, (y1 + y2) / 2 - 3);
        }
      }
      ctx.setLineDash([]);
    }

    if (layers.walls) {
      map.walls.forEach((w, i) => {
        const st = wallStyle(w);
        const isSel = sel && sel.type === 'wall' && sel.index === i;
        const [x1, y1] = toScreen(view, w.x1, w.y1), [x2, y2] = toScreen(view, w.x2, w.y2);
        ctx.strokeStyle = isSel ? '#38bdf8' : st.color; ctx.lineWidth = isSel ? st.width + 2 : st.width;
        if (w.base) ctx.setLineDash([6, 3]);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.setLineDash([]);
        if (isSel) { ctx.fillStyle = '#38bdf8'; ctx.fillRect(x1 - 4, y1 - 4, 8, 8); ctx.fillRect(x2 - 4, y2 - 4, 8, 8); }
      });
    }

    if (layers.labels && layers.zones) {
      ctx.font = 'bold 11px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.textAlign = 'center';
      for (const z of map.zones) {
        if (!z.poly.length) continue;
        const c = root.SimGeo.centroid(z.poly);
        const [x, y] = toScreen(view, c[0], c[1]);
        ctx.fillText(z.name + (z.elevation ? ' (' + z.elevation + 'm)' : ''), x, y - 8);
      }
      ctx.textAlign = 'left';
    }

    if (layers.spots) {
      for (const s of map.spots) {
        const [x, y] = toScreen(view, s.x, s.y);
        const isSel = sel && sel.type === 'spot' && sel.id === s.id;
        const hl = opts.spotHighlight && opts.spotHighlight[s.id];
        ctx.beginPath(); ctx.arc(x, y, isSel ? 6 : 4, 0, Math.PI * 2);
        ctx.fillStyle = hl || (isSel ? '#fff' : '#cbd5e1'); ctx.fill();
        ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke();
        if (layers.labels) {
          ctx.font = '10px sans-serif'; ctx.fillStyle = hl || 'rgba(226,232,240,.85)';
          ctx.fillText(s.name, x + 6, y + 3);
        }
      }
    }
  }

  root.SimRender = { toScreen, toWorld, fitView, drawMap, zoneColor };
})(typeof self !== 'undefined' ? self : this);
