(function () {
  const cfg = window.SIM_CONFIG, Geo = window.SimGeo, C = window.SimCombat, R = window.SimRender, IO = window.SimMapIO;
  const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
  const logEl = document.getElementById('log');

  let map = null, vis = null, view = { scale: 1, ox: 0, oy: 0 };
  const players = {
    a: { label: 'A', color: '#f87171', name: 'Attacker', spot: 'a_main_mouth', facing: 'enemy', stance: 'pushing', weapon: 'vandal', shieldType: 'heavy', hp: 100,
      skills: { aim: 14, reaction: 14, movement: 12, headshot: 12 }, conditions: [] },
    b: { label: 'B', color: '#60a5fa', name: 'Defender', spot: 'a_default', facing: 'enemy', stance: 'holding', weapon: 'vandal', shieldType: 'heavy', hp: 100,
      skills: { aim: 14, reaction: 14, movement: 12, headshot: 12 }, conditions: [] }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  function setMap(m, label) {
    map = m; vis = Geo.computeVisibility(map, cfg);
    for (const p of Object.values(players)) {
      if (!map.spots.some(s => s.id === p.spot)) p.spot = map.spots.length ? map.spots[0].id : null;
      if (typeof p.facing === 'string' && p.facing.includes(':') && !facingPoint(p, null)) p.facing = 'enemy';
    }
    document.getElementById('mapName').textContent = label + ': ' + map.name + ' (' + map.spots.length + ' spots)';
    renderPanels(); fit();
  }

  // Facing values: 'none' (aware of everything), 'enemy', 'zone:<id>', 'spot:<id>', or {x,y} from a map click.
  function facingPoint(p, enemy) {
    const f = p.facing;
    if (f === 'none') return null;
    if (f === 'enemy') { const s = enemy && map.spots.find(x => x.id === enemy.spot); return s ? { x: s.x, y: s.y } : null; }
    if (typeof f === 'object') return f;
    const [kind, id] = f.split(':');
    if (kind === 'zone') { const z = map.zones.find(x => x.id === id); if (!z) return null; const c = Geo.centroid(z.poly); return { x: c[0], y: c[1] }; }
    if (kind === 'spot') { const s = map.spots.find(x => x.id === id); return s ? { x: s.x, y: s.y } : null; }
    return null;
  }

  function toFighter(key) {
    const p = players[key], enemy = players[key === 'a' ? 'b' : 'a'];
    return {
      name: p.name, team: key, skills: Object.assign({}, p.skills), hp: p.hp, shield: cfg.shields[p.shieldType] || 0,
      weapon: p.weapon, stance: p.stance, spot: p.spot, facing: facingPoint(p, enemy), conditions: p.conditions.slice()
    };
  }

  // ---------- panels
  function opt(v, label, cur) { return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(label) + '</option>'; }
  function renderPanels() {
    for (const key of ['a', 'b']) {
      const p = players[key], el = document.getElementById('p' + key);
      const fcur = typeof p.facing === 'object' ? 'point' : p.facing;
      let facingOpts = opt('enemy', 'the enemy', fcur) + opt('none', '(aware of everything)', fcur);
      if (fcur === 'point') facingOpts += opt('point', 'clicked point', fcur);
      facingOpts += '<optgroup label="Zones">' + map.zones.map(z => opt('zone:' + z.id, z.name, fcur)).join('') + '</optgroup>';
      facingOpts += '<optgroup label="Spots">' + map.spots.map(s => opt('spot:' + s.id, s.name, fcur)).join('') + '</optgroup>';
      let h = '<h4>' + p.label + '</h4>' +
        '<div class="field"><label>Name</label><input type="text" data-k="name" value="' + esc(p.name) + '"></div>' +
        '<div class="field"><label>Spot</label><select data-k="spot">' + map.spots.map(s => opt(s.id, s.name, p.spot)).join('') + '</select></div>' +
        '<div class="field"><label>Facing</label><select data-k="facing">' + facingOpts + '</select></div>' +
        '<div class="field"><label>Stance</label><select data-k="stance">' + Object.keys(cfg.stances).map(s => opt(s, s, p.stance)).join('') + '</select></div>' +
        '<div class="field"><label>Weapon</label><select data-k="weapon">' + Object.keys(cfg.weapons).map(s => opt(s, s, p.weapon)).join('') + '</select></div>' +
        '<div class="field"><label>Shield</label><select data-k="shieldType">' + Object.keys(cfg.shields).map(s => opt(s, s + ' (' + cfg.shields[s] + ')', p.shieldType)).join('') + '</select></div>' +
        '<div class="field"><label>HP</label><input type="number" data-k="hp" min="1" max="100" value="' + p.hp + '"></div>';
      for (const sk of ['aim', 'reaction', 'movement', 'headshot']) {
        h += '<div class="field"><label>' + sk + '</label><span><input type="range" min="1" max="20" data-skill="' + sk + '" value="' + p.skills[sk] + '"> <b>' + p.skills[sk] + '</b> (' + fmtMod(C.skillMod(p.skills[sk], cfg)) + ')</span></div>';
      }
      h += '<div class="field"><label>Conditions</label><span>' + Object.keys(cfg.conditions).map(c =>
        '<label><input type="checkbox" data-cond="' + c + '"' + (p.conditions.includes(c) ? ' checked' : '') + '>' + c + '</label> ').join('') + '</span></div>';
      el.innerHTML = h;
      el.querySelectorAll('[data-k]').forEach(i => i.onchange = () => {
        const k = i.dataset.k;
        if (k === 'hp') p.hp = Math.max(1, Math.min(100, parseInt(i.value) || 100));
        else if (k === 'facing') { if (i.value !== 'point') p.facing = i.value; }
        else p[k] = i.value;
        renderPanels(); draw();
      });
      el.querySelectorAll('[data-skill]').forEach(i => i.oninput = () => { p.skills[i.dataset.skill] = parseInt(i.value); i.nextElementSibling.textContent = i.value; i.parentElement.lastChild.textContent = ' (' + fmtMod(C.skillMod(p.skills[i.dataset.skill], cfg)) + ')'; });
      el.querySelectorAll('[data-cond]').forEach(i => i.onchange = () => {
        p.conditions = p.conditions.filter(c => c !== i.dataset.cond);
        if (i.checked) p.conditions.push(i.dataset.cond);
      });
    }
    draw();
  }
  function fmtMod(m) { return (m >= 0 ? '+' : '') + m; }

  // ---------- drawing
  function draw() {
    if (!map) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    const sa = map.spots.find(s => s.id === players.a.spot), sb = map.spots.find(s => s.id === players.b.spot);
    const hl = {};
    R.drawMap(ctx, map, view, { config: cfg, spotHighlight: hl, layers: { zones: true, walls: true, paths: false, spots: true, labels: true } });
    if (sa && sb) {
      const ok = vis.get(sa.id, sb.id);
      const [x1, y1] = R.toScreen(view, sa.x, sa.y), [x2, y2] = R.toScreen(view, sb.x, sb.y);
      ctx.strokeStyle = ok ? '#4ade80' : '#f87171'; ctx.lineWidth = 2; ctx.setLineDash(ok ? [] : [6, 4]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = ok ? '#4ade80' : '#f87171'; ctx.font = 'bold 12px sans-serif';
      const m = Geo.dist(sa.x, sa.y, sb.x, sb.y) * map.metersPerUnit;
      ctx.fillText((ok ? 'line of sight ' : 'no line of sight ') + m.toFixed(1) + ' m', (x1 + x2) / 2 + 6, (y1 + y2) / 2);
    }
    for (const key of ['a', 'b']) {
      const p = players[key], s = map.spots.find(x => x.id === p.spot);
      if (!s) continue;
      const [x, y] = R.toScreen(view, s.x, s.y);
      const fp = facingPoint(p, players[key === 'a' ? 'b' : 'a']);
      if (fp) {
        const ang = Math.atan2(fp.y - s.y, fp.x - s.x), half = cfg.facingFovDeg / 2 * Math.PI / 180, r = 90;
        ctx.fillStyle = p.color + '30';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, ang - half, ang + half); ctx.closePath(); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fillStyle = p.color; ctx.fill();
      ctx.strokeStyle = '#000'; ctx.stroke();
      ctx.fillStyle = '#000'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.label, x, y + 4); ctx.textAlign = 'left';
    }
  }

  function resize() { const r = cv.getBoundingClientRect(); cv.width = r.width; cv.height = r.height; draw(); }
  function fit() { if (!map) return; const r = cv.getBoundingClientRect(); view = R.fitView(map, r.width, r.height); draw(); }
  addEventListener('resize', () => { resize(); fit(); });

  cv.addEventListener('click', e => {
    if (!map) return;
    const [wx, wy] = R.toWorld(view, e.offsetX, e.offsetY);
    const key = document.querySelector('input[name=clickFor]:checked').value;
    if (document.getElementById('clickFacing').checked) {
      players[key].facing = { x: Math.round(wx), y: Math.round(wy) };
    } else {
      let best = null, bd = Infinity;
      for (const s of map.spots) { const d = Math.hypot(s.x - wx, s.y - wy); if (d < bd) { bd = d; best = s; } }
      if (best) players[key].spot = best.id;
    }
    renderPanels();
  });

  // ---------- fight
  function nextSeed() {
    const el = document.getElementById('seed');
    if (document.getElementById('randomSeed').checked) el.value = Math.floor(Math.random() * 1e9);
    return parseInt(el.value) || 0;
  }

  function checkNames() {
    if (players.a.name === players.b.name) { players.b.name += ' 2'; renderPanels(); }
  }

  document.getElementById('fight').onclick = () => {
    checkNames();
    const seed = nextSeed();
    const r = C.resolveFight(toFighter('a'), toFighter('b'), { map, vis, config: cfg, rng: C.makeRng(seed) });
    const block = document.createElement('div');
    block.innerHTML = '<div class="sep">---- seed ' + seed + ' ----</div>' + r.log.map(l => '<div class="' + l.type + '">' + esc(l.text) + '</div>').join('');
    logEl.prepend(block);
  };
  document.getElementById('sim').onclick = () => {
    checkNames();
    const seed = nextSeed();
    const s = C.simulateMany(toFighter('a'), toFighter('b'), { map, vis, config: cfg }, 1000, seed);
    const pct = n => (n / s.n * 100).toFixed(1) + '%';
    document.getElementById('simOut').textContent = s.noFight === s.n ? 'No line of sight, no fights.' :
      players.a.name + ' ' + pct(s.aWins) + ', ' + players.b.name + ' ' + pct(s.bWins) + ', no kill ' + pct(s.draws) + '. Avg ' + s.avgTurns.toFixed(1) + ' turns. (seed ' + seed + ')';
  };
  document.getElementById('clear').onclick = () => { logEl.innerHTML = ''; };

  // ---------- map source
  document.getElementById('useBuiltin').onclick = () => setMap(IO.builtin('ascent'), 'Built-in');
  document.getElementById('useEditor').onclick = () => { const m = IO.loadSaved(); if (m) setMap(m, 'Editor'); else document.getElementById('mapName').textContent = 'No editor map saved in this browser yet.'; };
  document.getElementById('importFile').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { setMap(IO.parse(await IO.readFile(f)), 'File'); } catch (err) { document.getElementById('mapName').textContent = 'Import failed: ' + err.message; }
    e.target.value = '';
  };

  resize();
  const saved = IO.loadSaved();
  if (saved) setMap(saved, 'Editor'); else setMap(IO.builtin('ascent'), 'Built-in');
})();
