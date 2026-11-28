(function () {
  const cfg = window.SIM_CONFIG, Geo = window.SimGeo, R = window.SimRender, IO = window.SimMapIO;
  const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
  const inspector = document.getElementById('inspector');

  let map = IO.loadSaved() || IO.builtin('ascent');
  let view = { scale: 1, ox: 0, oy: 0 };
  let tool = 'select';
  let selected = null;          // {type:'zone',id} | {type:'wall',index} | {type:'spot',id} | {type:'path',a,b}
  let draft = null;             // zone: {pts}, wall: {x,y}, path: {a}
  let mouse = { x: 0, y: 0, wx: 0, wy: 0 };
  let drag = null;
  let vis = null;
  const layers = { zones: true, walls: true, paths: true, spots: true, labels: true };
  const bg = { img: null, x: 0, y: 0, scale: 1, opacity: 0.5 };
  const undoStack = [];

  // ---------- helpers
  function changed() { vis = null; IO.save(map); draw(); }
  function pushUndo() { undoStack.push(JSON.stringify(map)); if (undoStack.length > 100) undoStack.shift(); }
  function undo() { const s = undoStack.pop(); if (!s) return; map = JSON.parse(s); selected = null; draft = null; changed(); renderInspector(); }
  function getVis() { if (!vis) vis = Geo.computeVisibility(map, cfg); return vis; }
  function zoneById(id) { return map.zones.find(z => z.id === id); }
  function spotById(id) { return map.spots.find(s => s.id === id); }
  function zoneAt(x, y) { for (let i = map.zones.length - 1; i >= 0; i--) if (map.zones[i].poly.length > 2 && Geo.pointInPoly(x, y, map.zones[i].poly)) return map.zones[i]; return null; }
  function uniqueId(prefix, list) { let n = 1; while (list.some(o => o.id === prefix + n)) n++; return prefix + n; }
  function round(v) { return Math.round(v * 10) / 10; }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

  function distToSeg(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy;
    let t = l2 ? ((px - x1) * dx + (py - y1) * dy) / l2 : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  // Snap a world point to the nearest wall end / zone corner / spot within 8 screen px.
  function snapPoint(wx, wy) {
    if (!document.getElementById('snap').checked) return [round(wx), round(wy)];
    const r = 8 / view.scale;
    let best = null, bd = r;
    const consider = (x, y) => { const d = Math.hypot(x - wx, y - wy); if (d < bd) { bd = d; best = [x, y]; } };
    for (const w of map.walls) { consider(w.x1, w.y1); consider(w.x2, w.y2); }
    for (const z of map.zones) for (const p of z.poly) consider(p[0], p[1]);
    if (draft && draft.pts) for (const p of draft.pts) consider(p[0], p[1]);
    return best || [round(wx), round(wy)];
  }

  function resize() {
    const r = cv.getBoundingClientRect();
    cv.width = r.width; cv.height = r.height;
    draw();
  }

  // ---------- drawing
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    let spotHighlight = null;
    if (selected && selected.type === 'spot' && spotById(selected.id)) {
      const v = getVis(), s = spotById(selected.id);
      spotHighlight = {};
      for (const o of map.spots) {
        if (o.id === s.id) continue;
        const ok = v.get(s.id, o.id);
        spotHighlight[o.id] = ok ? '#4ade80' : '#f8717166';
        if (ok) {
          const [x1, y1] = R.toScreen(view, s.x, s.y), [x2, y2] = R.toScreen(view, o.x, o.y);
          ctx.strokeStyle = 'rgba(74,222,128,.25)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
      }
    }
    R.drawMap(ctx, map, view, { layers, selected, bg, config: cfg, spotHighlight });

    // drafts
    const [mx, my] = R.toScreen(view, ...snapPoint(mouse.wx, mouse.wy));
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
    if (draft && draft.pts) {
      ctx.beginPath();
      draft.pts.forEach((p, k) => { const [x, y] = R.toScreen(view, p[0], p[1]); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.lineTo(mx, my); ctx.stroke();
      draft.pts.forEach(p => { const [x, y] = R.toScreen(view, p[0], p[1]); ctx.fillStyle = '#38bdf8'; ctx.fillRect(x - 3, y - 3, 6, 6); });
    }
    if (draft && draft.wall) {
      const [x, y] = R.toScreen(view, draft.wall[0], draft.wall[1]);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(mx, my); ctx.stroke();
    }
    if (draft && draft.pathFrom) {
      const z = zoneById(draft.pathFrom);
      if (z) { const c = Geo.centroid(z.poly); const [x, y] = R.toScreen(view, c[0], c[1]); ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(mx, my); ctx.stroke(); ctx.setLineDash([]); }
    }
    // status line
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(0, cv.height - 22, cv.width, 22);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif';
    const z = zoneAt(mouse.wx, mouse.wy);
    ctx.fillText('Tool: ' + tool + '   x ' + round(mouse.wx) + '  y ' + round(mouse.wy) + (z ? '   zone: ' + z.name : '') +
      '   ' + map.zones.length + ' zones, ' + map.walls.length + ' walls, ' + map.spots.length + ' spots, ' + map.paths.length + ' paths', 8, cv.height - 7);
  }

  // ---------- hit testing (select tool)
  function hitTest(wx, wy) {
    const r = 7 / view.scale;
    if (selected && selected.type === 'zone') {
      const z = zoneById(selected.id);
      if (z) for (let k = 0; k < z.poly.length; k++) if (Math.hypot(z.poly[k][0] - wx, z.poly[k][1] - wy) < r) return { type: 'zoneVertex', id: z.id, k };
    }
    if (selected && selected.type === 'wall') {
      const w = map.walls[selected.index];
      if (w) {
        if (Math.hypot(w.x1 - wx, w.y1 - wy) < r) return { type: 'wallEnd', index: selected.index, end: 1 };
        if (Math.hypot(w.x2 - wx, w.y2 - wy) < r) return { type: 'wallEnd', index: selected.index, end: 2 };
      }
    }
    if (layers.spots) for (const s of map.spots) if (Math.hypot(s.x - wx, s.y - wy) < r) return { type: 'spot', id: s.id };
    if (layers.walls) {
      let best = -1, bd = r;
      map.walls.forEach((w, i) => { const d = distToSeg(wx, wy, w.x1, w.y1, w.x2, w.y2); if (d < bd) { bd = d; best = i; } });
      if (best >= 0) return { type: 'wall', index: best };
    }
    if (layers.paths) {
      for (const p of map.paths) {
        const za = zoneById(p.a), zb = zoneById(p.b);
        if (!za || !zb) continue;
        const ca = Geo.centroid(za.poly), cb = Geo.centroid(zb.poly);
        if (distToSeg(wx, wy, ca[0], ca[1], cb[0], cb[1]) < r * 0.7) return { type: 'path', a: p.a, b: p.b };
      }
    }
    if (layers.zones) { const z = zoneAt(wx, wy); if (z) return { type: 'zone', id: z.id }; }
    return null;
  }

  // ---------- mouse
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('wheel', e => {
    e.preventDefault();
    const f = Math.exp(-e.deltaY * 0.0015);
    const [wx, wy] = R.toWorld(view, e.offsetX, e.offsetY);
    view.scale = Math.max(0.1, Math.min(20, view.scale * f));
    view.ox = e.offsetX - wx * view.scale; view.oy = e.offsetY - wy * view.scale;
    draw();
  }, { passive: false });

  cv.addEventListener('mousedown', e => {
    const [wx, wy] = R.toWorld(view, e.offsetX, e.offsetY);
    if (e.button === 2 || e.button === 1) { drag = { type: 'pan', sx: e.offsetX, sy: e.offsetY, ox: view.ox, oy: view.oy }; return; }
    const [px, py] = snapPoint(wx, wy);

    if (tool === 'select') {
      const h = hitTest(wx, wy);
      if (!h) { selected = null; renderInspector(); drag = { type: 'pan', sx: e.offsetX, sy: e.offsetY, ox: view.ox, oy: view.oy }; draw(); return; }
      if (h.type === 'zoneVertex' || h.type === 'wallEnd') { pushUndo(); drag = h; return; }
      selected = h.type === 'zoneVertex' ? selected : h;
      pushUndo();
      drag = { type: 'move', target: h, lx: wx, ly: wy, moved: false };
      renderInspector(); draw();
      return;
    }
    if (tool === 'zone') {
      if (!draft) draft = { pts: [] };
      const first = draft.pts[0];
      if (first && draft.pts.length > 2 && Math.hypot(first[0] - wx, first[1] - wy) < 8 / view.scale) { finishZone(); return; }
      draft.pts.push([px, py]); draw(); return;
    }
    if (tool === 'wall') {
      if (!draft) { draft = { wall: [px, py] }; draw(); return; }
      const [x1, y1] = draft.wall;
      if (x1 !== px || y1 !== py) {
        pushUndo();
        map.walls.push({ x1, y1, x2: px, y2: py, base: 0, height: parseFloat(document.getElementById('wallHeight').value) || 3 });
        selected = { type: 'wall', index: map.walls.length - 1 };
        renderInspector(); changed();
      }
      draft = { wall: [px, py] }; draw(); return;
    }
    if (tool === 'spot') {
      pushUndo();
      const z = zoneAt(px, py);
      const id = uniqueId('spot_', map.spots);
      map.spots.push({ id, name: 'New Spot', zone: z ? z.id : null, x: px, y: py, elevation: z ? (z.elevation || 0) : 0, cover: 'none' });
      selected = { type: 'spot', id }; renderInspector(); changed(); return;
    }
    if (tool === 'path') {
      const z = zoneAt(wx, wy);
      if (!z) return;
      if (!draft) { draft = { pathFrom: z.id }; draw(); return; }
      if (z.id !== draft.pathFrom && !map.paths.some(p => (p.a === z.id && p.b === draft.pathFrom) || (p.b === z.id && p.a === draft.pathFrom))) {
        pushUndo();
        map.paths.push({ a: draft.pathFrom, b: z.id, seconds: null });
        selected = { type: 'path', a: draft.pathFrom, b: z.id }; renderInspector(); changed();
      }
      draft = null; draw();
    }
  });

  addEventListener('mousemove', e => {
    const r = cv.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    [mouse.wx, mouse.wy] = R.toWorld(view, mouse.x, mouse.y);
    if (drag) {
      if (drag.type === 'pan') { view.ox = drag.ox + mouse.x - drag.sx; view.oy = drag.oy + mouse.y - drag.sy; }
      else if (drag.type === 'zoneVertex') { const z = zoneById(drag.id); z.poly[drag.k] = snapPoint(mouse.wx, mouse.wy); vis = null; }
      else if (drag.type === 'wallEnd') { const w = map.walls[drag.index]; const [x, y] = snapPoint(mouse.wx, mouse.wy); w['x' + drag.end] = x; w['y' + drag.end] = y; vis = null; }
      else if (drag.type === 'move') {
        const dx = mouse.wx - drag.lx, dy = mouse.wy - drag.ly;
        drag.lx = mouse.wx; drag.ly = mouse.wy; drag.moved = true;
        const t = drag.target;
        if (t.type === 'spot') { const s = spotById(t.id); s.x += dx; s.y += dy; }
        else if (t.type === 'wall') { const w = map.walls[t.index]; w.x1 += dx; w.y1 += dy; w.x2 += dx; w.y2 += dy; }
        else if (t.type === 'zone') {
          const z = zoneById(t.id); z.poly.forEach(p => { p[0] += dx; p[1] += dy; });
          map.spots.forEach(s => { if (s.zone === z.id) { s.x += dx; s.y += dy; } });
        }
        vis = null;
      }
    }
    draw();
  });

  addEventListener('mouseup', () => {
    if (!drag) return;
    if (drag.type === 'move') {
      const t = drag.target;
      if (!drag.moved) undoStack.pop();
      else {
        const roundPt = o => { for (const k of ['x', 'y', 'x1', 'y1', 'x2', 'y2']) if (k in o) o[k] = round(o[k]); };
        if (t.type === 'spot') { const s = spotById(t.id); roundPt(s); const z = zoneAt(s.x, s.y); if (z) s.zone = z.id; }
        if (t.type === 'wall') roundPt(map.walls[t.index]);
        if (t.type === 'zone') { const z = zoneById(t.id); z.poly = z.poly.map(p => [round(p[0]), round(p[1])]); map.spots.forEach(s => { if (s.zone === z.id) roundPt(s); }); }
        changed(); renderInspector();
      }
    } else if (drag.type !== 'pan') { changed(); renderInspector(); }
    drag = null;
  });

  function finishZone() {
    if (!draft || !draft.pts || draft.pts.length < 3) return;
    pushUndo();
    const id = uniqueId('zone_', map.zones);
    map.zones.push({ id, name: 'New Zone', elevation: 0, poly: draft.pts });
    draft = null; selected = { type: 'zone', id }; renderInspector(); changed();
  }

  function deleteSelected() {
    if (!selected) return;
    pushUndo();
    if (selected.type === 'wall') map.walls.splice(selected.index, 1);
    if (selected.type === 'spot') {
      map.spots = map.spots.filter(s => s.id !== selected.id);
      for (const k of Object.keys(map.visOverrides)) if (k.split('|').includes(selected.id)) delete map.visOverrides[k];
    }
    if (selected.type === 'zone') {
      map.zones = map.zones.filter(z => z.id !== selected.id);
      map.paths = map.paths.filter(p => p.a !== selected.id && p.b !== selected.id);
      map.spots.forEach(s => { if (s.zone === selected.id) s.zone = null; });
    }
    if (selected.type === 'path') map.paths = map.paths.filter(p => !(p.a === selected.a && p.b === selected.b));
    selected = null; renderInspector(); changed();
  }

  // ---------- keyboard
  addEventListener('keydown', e => {
    const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); undo(); return; }
    if (typing) return;
    if (e.key === 'Escape') { draft = null; draw(); }
    else if (e.key === 'Enter' && tool === 'zone') finishZone();
    else if (e.key === 'Backspace' && draft && draft.pts) { draft.pts.pop(); if (!draft.pts.length) draft = null; draw(); e.preventDefault(); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { deleteSelected(); e.preventDefault(); }
    else { const t = { v: 'select', z: 'zone', w: 'wall', s: 'spot', p: 'path' }[e.key.toLowerCase()]; if (t) setTool(t); }
  });

  function setTool(t) {
    tool = t; draft = null;
    document.querySelectorAll('#tools button').forEach(b => b.classList.toggle('active', b.dataset.tool === t));
    draw();
  }
  document.querySelectorAll('#tools button').forEach(b => b.onclick = () => setTool(b.dataset.tool));

  // ---------- inspector
  function field(label, html) { return '<div class="field"><label>' + label + '</label>' + html + '</div>'; }
  function inp(key, val, type) { return '<input data-k="' + key + '" type="' + (type || 'text') + '" value="' + esc(val == null ? '' : val) + '"' + (type === 'number' ? ' step="0.1"' : '') + '>'; }

  function renameId(kind, oldId, newId) {
    if (!newId || newId === oldId) return false;
    const list = kind === 'zone' ? map.zones : map.spots;
    if (list.some(o => o.id === newId)) return false;
    list.find(o => o.id === oldId).id = newId;
    if (kind === 'zone') {
      map.paths.forEach(p => { if (p.a === oldId) p.a = newId; if (p.b === oldId) p.b = newId; });
      map.spots.forEach(s => { if (s.zone === oldId) s.zone = newId; });
    } else {
      const next = {};
      for (const [k, v] of Object.entries(map.visOverrides)) {
        const [x, y] = k.split('|').map(i => i === oldId ? newId : i);
        next[Geo.pairKey(x, y)] = v;
      }
      map.visOverrides = next;
    }
    selected.id = newId;
    return true;
  }

  function renderInspector() {
    let h = '';
    const s = selected;
    if (!s) {
      h = '<h3>Map</h3>' + field('Id', inp('id', map.id)) + field('Name', inp('name', map.name)) +
        field('Width', inp('width', map.width, 'number')) + field('Height', inp('height', map.height, 'number')) +
        field('Meters/unit', inp('metersPerUnit', map.metersPerUnit, 'number')) +
        '<p class="hint">Meters per unit sets the real scale. It affects range bands and auto walk times.</p>';
      inspector.innerHTML = h;
      bindInputs(map, { width: 'num', height: 'num', metersPerUnit: 'num' });
      return;
    }
    if (s.type === 'zone') {
      const z = zoneById(s.id);
      h = '<h3>Zone</h3>' + field('Id', inp('id', z.id)) + field('Name', inp('name', z.name)) +
        field('Elevation m', inp('elevation', z.elevation || 0, 'number')) +
        '<p class="hint">Drag white corners to reshape. Spots in zone: ' + map.spots.filter(p => p.zone === z.id).map(p => esc(p.name)).join(', ') + '</p>';
      inspector.innerHTML = h;
      bindInputs(z, { elevation: 'num' }, 'zone');
    } else if (s.type === 'wall') {
      const w = map.walls[s.index];
      h = '<h3>Wall</h3>' + field('Height m', inp('height', w.height, 'number')) + field('Base m', inp('base', w.base || 0, 'number')) +
        field('x1', inp('x1', w.x1, 'number')) + field('y1', inp('y1', w.y1, 'number')) +
        field('x2', inp('x2', w.x2, 'number')) + field('y2', inp('y2', w.y2, 'number')) +
        '<p class="hint">Blocks sight between base and base + height. A railing on a 3.5 m ledge is height 4.4, base 0.</p>';
      inspector.innerHTML = h;
      bindInputs(w, { height: 'num', base: 'num', x1: 'num', y1: 'num', x2: 'num', y2: 'num' });
    } else if (s.type === 'path') {
      const p = map.paths.find(q => q.a === s.a && q.b === s.b);
      const za = zoneById(p.a), zb = zoneById(p.b);
      h = '<h3>Path</h3><p>' + esc(za ? za.name : p.a) + ' &harr; ' + esc(zb ? zb.name : p.b) + '</p>' +
        field('Seconds', inp('seconds', p.seconds == null ? '' : p.seconds, 'number')) +
        '<p class="hint">Leave empty for auto (' + Geo.pathSeconds(map, Object.assign({}, p, { seconds: null }), cfg) + ' s from distance at ' + cfg.runSpeedMps + ' m/s).</p>';
      inspector.innerHTML = h;
      bindInputs(p, { seconds: 'numOrNull' });
    } else if (s.type === 'spot') {
      const sp = spotById(s.id);
      const zoneOpts = '<option value="">(none)</option>' + map.zones.map(z => '<option value="' + esc(z.id) + '"' + (z.id === sp.zone ? ' selected' : '') + '>' + esc(z.name) + '</option>').join('');
      const coverOpts = Object.keys(cfg.cover).map(c => '<option' + (c === (sp.cover || 'none') ? ' selected' : '') + '>' + c + '</option>').join('');
      h = '<h3>Spot</h3>' + field('Id', inp('id', sp.id)) + field('Name', inp('name', sp.name)) +
        field('Zone', '<select data-k="zone">' + zoneOpts + '</select>') +
        field('Elevation m', inp('elevation', sp.elevation || 0, 'number')) +
        field('Cover', '<select data-k="cover">' + coverOpts + '</select>') +
        '<h3 style="margin-top:12px">Can see</h3><p class="hint">Auto = raycast against walls. Override if the raycast is wrong.</p><div class="vislist">';
      const v = getVis();
      for (const o of map.spots) {
        if (o.id === sp.id) continue;
        const k = Geo.pairKey(sp.id, o.id);
        const auto = !!v.auto[k];
        const ov = k in map.visOverrides ? (map.visOverrides[k] ? 'yes' : 'no') : 'auto';
        h += '<div class="vrow"><span class="' + (v.get(sp.id, o.id) ? 'yes' : 'no') + '">' + esc(o.name) + '</span><span class="' + (auto ? 'yes' : 'no') + '">auto ' + (auto ? 'yes' : 'no') + '</span>' +
          '<select data-ov="' + esc(k) + '"><option value="auto"' + (ov === 'auto' ? ' selected' : '') + '>use auto</option><option value="yes"' + (ov === 'yes' ? ' selected' : '') + '>force yes</option><option value="no"' + (ov === 'no' ? ' selected' : '') + '>force no</option></select></div>';
      }
      h += '</div>';
      inspector.innerHTML = h;
      bindInputs(sp, { elevation: 'num', zone: 'strOrNull' }, 'spot');
      inspector.querySelectorAll('select[data-ov]').forEach(el => el.onchange = () => {
        pushUndo();
        if (el.value === 'auto') delete map.visOverrides[el.dataset.ov];
        else map.visOverrides[el.dataset.ov] = el.value === 'yes';
        changed(); renderInspector();
      });
    }
  }

  function bindInputs(obj, types, idKind) {
    types = types || {};
    inspector.querySelectorAll('[data-k]').forEach(el => {
      el.onchange = () => {
        const k = el.dataset.k, t = types[k];
        pushUndo();
        if (k === 'id' && idKind) {
          if (!renameId(idKind, obj.id, el.value.trim())) { undoStack.pop(); el.value = obj.id; return; }
        } else if (t === 'num') obj[k] = parseFloat(el.value) || 0;
        else if (t === 'numOrNull') obj[k] = el.value === '' ? null : parseFloat(el.value);
        else if (t === 'strOrNull') obj[k] = el.value || null;
        else obj[k] = el.value;
        changed(); renderInspector();
      };
    });
  }

  // ---------- header controls
  document.querySelectorAll('[data-layer]').forEach(el => el.onchange = () => { layers[el.dataset.layer] = el.checked; draw(); });
  document.getElementById('undo').onclick = undo;
  document.getElementById('loadAscent').onclick = () => { pushUndo(); map = IO.builtin('ascent'); selected = null; renderInspector(); changed(); fit(); };
  document.getElementById('newMap').onclick = () => { pushUndo(); map = IO.normalize({ id: 'new_map', name: 'New Map' }); selected = null; renderInspector(); changed(); fit(); };
  document.getElementById('importFile').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const m = IO.parse(await IO.readFile(f)); pushUndo(); map = m; selected = null; renderInspector(); changed(); fit(); }
    catch (err) { inspector.innerHTML = '<p class="no">Import failed: ' + esc(err.message) + '</p>'; }
    e.target.value = '';
  };
  document.getElementById('exportJson').onclick = () => IO.download(map.id + '.json', IO.toJson(map));
  document.getElementById('exportJs').onclick = () => IO.download(map.id + '.js', IO.toJs(map));

  // background image
  const bgEls = { opacity: 'bgOpacity', x: 'bgX', y: 'bgY', scale: 'bgScale' };
  for (const [k, id] of Object.entries(bgEls)) document.getElementById(id).oninput = e => { bg[k] = parseFloat(e.target.value) || 0; saveBg(); draw(); };
  document.getElementById('bgFile').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image();
    img.onload = () => { bg.img = img; draw(); };
    img.src = URL.createObjectURL(f);
  };
  document.getElementById('bgFit').onclick = () => {
    if (!bg.img) return;
    bg.scale = round(map.width / bg.img.width * 1000) / 1000; bg.x = 0; bg.y = 0;
    syncBgInputs(); saveBg(); draw();
  };
  function syncBgInputs() { for (const [k, id] of Object.entries(bgEls)) document.getElementById(id).value = bg[k]; }
  function saveBg() { try { localStorage.setItem('sim.editor.bg', JSON.stringify({ x: bg.x, y: bg.y, scale: bg.scale, opacity: bg.opacity })); } catch (e) { } }
  try { Object.assign(bg, JSON.parse(localStorage.getItem('sim.editor.bg')) || {}); } catch (e) { }
  syncBgInputs();

  function fit() { const r = cv.getBoundingClientRect(); view = R.fitView(map, r.width, r.height); draw(); }

  addEventListener('resize', resize);
  setTool('select');
  resize(); fit(); renderInspector();
})();
