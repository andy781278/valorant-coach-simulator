// D&D-style gunfight resolution.
//
// Fighter object:
// {
//   name, team,
//   skills: { aim, reaction, movement, headshot },   // 1-20
//   hp: 100, shield: 50,
//   weapon: 'vandal',
//   stance: 'holding' | 'pushing' | 'lurking' | 'rotating',
//   spot: spotId,
//   facing: { x, y } | null,   // point the player is watching; null = aware of everything
//   conditions: []             // keys of config.conditions, e.g. ['flashed']
// }
//
// resolveFight(a, b, { map, vis, config, rng }) -> { fought, winner, loser, log, a, b }
// The fighters passed in are not modified; copies with final hp/shield are returned.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./geometry.js'));
  else root.SimCombat = factory(root.SimGeo);
})(typeof self !== 'undefined' ? self : this, function (Geo) {

  // Seedable RNG (mulberry32) so fights can be replayed.
  function makeRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function skillMod(skill, cfg) {
    return Math.floor((skill - cfg.skillCenter) / cfg.skillDivisor);
  }

  function rollDie(rng, sides) { return 1 + Math.floor(rng() * sides); }

  // Advantage/disadvantage: if both, they cancel.
  function rollD20(rng, cfg, adv, dis) {
    const r1 = rollDie(rng, cfg.die);
    if (adv === dis) return { natural: r1, rolls: [r1], mode: 'normal' };
    const r2 = rollDie(rng, cfg.die);
    const natural = adv ? Math.max(r1, r2) : Math.min(r1, r2);
    return { natural, rolls: [r1, r2], mode: adv ? 'advantage' : 'disadvantage' };
  }

  function sumParts(parts) { return parts.reduce((s, p) => s + p.value, 0); }

  function fmtParts(parts) {
    return parts.filter(p => p.value !== 0).map(p => (p.value >= 0 ? '+' : '') + p.value + ' ' + p.label).join(' ');
  }

  function fmtRoll(r) {
    if (r.mode === 'normal') return 'd20(' + r.natural + ')';
    return 'd20 ' + (r.mode === 'advantage' ? 'adv' : 'dis') + '(' + r.rolls.join(',') + ' -> ' + r.natural + ')';
  }

  function condFlags(f, cfg) {
    const out = { ac: 0, attack: 0, init: 0, attackAdv: false, attackDis: false, initAdv: false, initDis: false };
    for (const c of f.conditions || []) {
      const d = cfg.conditions[c];
      if (!d) continue;
      out.ac += d.ac || 0; out.attack += d.attack || 0; out.init += d.init || 0;
      if (d.attackAdv) out.attackAdv = true;
      if (d.attackDis) out.attackDis = true;
      if (d.initAdv) out.initAdv = true;
      if (d.initDis) out.initDis = true;
    }
    return out;
  }

  function stanceOf(f, cfg) { return cfg.stances[f.stance] || { attack: 0, ac: 0, init: 0 }; }

  function armorClass(f, spot, cfg) {
    const parts = [
      { label: 'base', value: cfg.baseAC },
      { label: 'movement', value: skillMod(f.skills.movement, cfg) },
      { label: f.stance, value: stanceOf(f, cfg).ac },
      { label: 'cover', value: cfg.cover[spot.cover || 'none'] || 0 },
      { label: 'conditions', value: condFlags(f, cfg).ac }
    ];
    return { total: sumParts(parts), parts };
  }

  function rangeBand(meters, cfg) {
    if (meters < cfg.range.close) return 'close';
    if (meters < cfg.range.mid) return 'mid';
    return 'long';
  }

  function applyDamage(target, dmg, cfg) {
    const absorbed = Math.min(target.shield, Math.round(dmg * cfg.shieldAbsorb));
    target.shield -= absorbed;
    const toHp = dmg - absorbed;
    target.hp = Math.max(0, target.hp - toHp);
    return { absorbed, toHp };
  }

  function resolveFight(aIn, bIn, ctx) {
    const cfg = ctx.config, map = ctx.map, vis = ctx.vis, rng = ctx.rng || Math.random;
    const a = JSON.parse(JSON.stringify(aIn)), b = JSON.parse(JSON.stringify(bIn));
    const log = [];
    const say = (type, text) => log.push({ type, text });

    const spotById = id => map.spots.find(s => s.id === id);
    const sa = spotById(a.spot), sb = spotById(b.spot);
    if (!sa || !sb) throw new Error('Unknown spot');

    if (!vis.get(sa.id, sb.id)) {
      say('info', a.name + ' (' + sa.name + ') and ' + b.name + ' (' + sb.name + ') cannot see each other. No fight.');
      return { fought: false, winner: null, loser: null, log, a, b };
    }

    const meters = Geo.dist(sa.x, sa.y, sb.x, sb.y) * (map.metersPerUnit || 1);
    const band = rangeBand(meters, cfg);
    say('info', a.name + ' at ' + sa.name + ' vs ' + b.name + ' at ' + sb.name + ', ' + meters.toFixed(1) + ' m (' + band + ' range).');

    // Awareness: are you facing the enemy?
    const aware = (f, me, enemy) => !f.facing || Geo.inFov(me, f.facing, enemy, cfg.facingFovDeg);
    const aAware = aware(a, sa, sb), bAware = aware(b, sb, sa);
    if (!aAware) say('info', a.name + ' is not facing ' + b.name + '.');
    if (!bAware) say('info', b.name + ' is not facing ' + a.name + '.');

    const fighters = [
      { f: a, spot: sa, aware: aAware, firstAttackAdv: false },
      { f: b, spot: sb, aware: bAware, firstAttackAdv: false }
    ];

    // AC
    for (const x of fighters) {
      x.ac = armorClass(x.f, x.spot, cfg);
      say('ac', x.f.name + ' AC ' + x.ac.total + ' = ' + fmtParts(x.ac.parts));
    }

    // Initiative
    let order;
    if (cfg.unawareLosesInitiative && aAware !== bAware) {
      const first = aAware ? 0 : 1;
      order = [first, 1 - first];
      say('init', fighters[first].f.name + ' catches ' + fighters[1 - first].f.name + ' off guard and shoots first.');
      if (cfg.unawareFirstAttackAdvantage) fighters[first].firstAttackAdv = true;
    } else {
      const inits = fighters.map(x => {
        const c = condFlags(x.f, cfg);
        const r = rollD20(rng, cfg, c.initAdv, c.initDis);
        const parts = [
          { label: 'reaction', value: skillMod(x.f.skills.reaction, cfg) },
          { label: x.f.stance, value: stanceOf(x.f, cfg).init },
          { label: 'conditions', value: c.init }
        ];
        const total = r.natural + sumParts(parts);
        say('init', x.f.name + ' initiative ' + fmtRoll(r) + ' ' + fmtParts(parts) + ' = ' + total);
        return total;
      });
      let first;
      if (inits[0] !== inits[1]) first = inits[0] > inits[1] ? 0 : 1;
      else if (a.skills.reaction !== b.skills.reaction) first = a.skills.reaction > b.skills.reaction ? 0 : 1;
      else first = rng() < 0.5 ? 0 : 1;
      order = [first, 1 - first];
      say('init', fighters[first].f.name + ' acts first.');
    }

    // Turns
    let turn = 0, winner = null, loser = null;
    while (turn < cfg.maxTurns) {
      const atk = fighters[order[turn % 2]], def = fighters[order[(turn + 1) % 2]];
      const c = condFlags(atk.f, cfg);
      const adv = c.attackAdv || atk.firstAttackAdv;
      atk.firstAttackAdv = false;
      const r = rollD20(rng, cfg, adv, c.attackDis);
      const weapon = cfg.weapons[atk.f.weapon];
      if (!weapon) throw new Error('Unknown weapon ' + atk.f.weapon);
      const elevDiff = (atk.spot.elevation || 0) - (def.spot.elevation || 0);
      const parts = [
        { label: 'aim', value: skillMod(atk.f.skills.aim, cfg) },
        { label: atk.f.weapon + ' ' + band, value: weapon.acc[band] || 0 },
        { label: atk.f.stance, value: stanceOf(atk.f, cfg).attack },
        { label: 'high ground', value: elevDiff >= cfg.elevationMinDiff ? cfg.elevationBonus : 0 },
        { label: 'conditions', value: c.attack }
      ];
      const total = r.natural + sumParts(parts);
      const critAt = Math.max(cfg.critMin, Math.min(cfg.die, cfg.critThreshold - Math.max(0, skillMod(atk.f.skills.headshot, cfg))));
      let hit = total >= def.ac.total;
      if (cfg.natOneAlwaysMisses && r.natural === 1) hit = false;
      if (cfg.natMaxAlwaysHits && r.natural === cfg.die) hit = true;
      const crit = hit && r.natural >= critAt;
      let line = atk.f.name + ' shoots: ' + fmtRoll(r) + ' ' + fmtParts(parts) + ' = ' + total + ' vs AC ' + def.ac.total + ' -> ';
      if (!hit) {
        line += 'MISS';
        say('miss', line);
      } else {
        const dmg = crit ? weapon.head : weapon.body;
        const res = applyDamage(def.f, dmg, cfg);
        line += (crit ? 'HEADSHOT (crit on ' + critAt + '+) ' : 'HIT ') + dmg + ' dmg';
        if (res.absorbed) line += ' (' + res.absorbed + ' to shield)';
        line += '. ' + def.f.name + ' ' + def.f.hp + ' hp / ' + def.f.shield + ' shield';
        say(crit ? 'crit' : 'hit', line);
      }
      turn++;
      if (def.f.hp <= 0) { winner = atk.f; loser = def.f; break; }
    }

    if (winner) say('result', winner.name + ' wins. ' + loser.name + ' is dead.');
    else say('result', 'No kill after ' + cfg.maxTurns + ' turns. Both disengage.');
    return { fought: true, winner: winner ? winner.name : null, loser: loser ? loser.name : null, turns: turn, log, a, b };
  }

  // Run many fights, return win counts. Used for tuning.
  function simulateMany(a, b, ctx, n, seed) {
    const rng = makeRng(seed);
    const out = { n, aWins: 0, bWins: 0, draws: 0, noFight: 0, turns: 0 };
    for (let i = 0; i < n; i++) {
      const r = resolveFight(a, b, Object.assign({}, ctx, { rng }));
      if (!r.fought) { out.noFight++; continue; }
      out.turns += r.turns;
      if (r.winner === a.name) out.aWins++;
      else if (r.winner === b.name) out.bWins++;
      else out.draws++;
    }
    out.avgTurns = out.turns / Math.max(1, n - out.noFight);
    return out;
  }

  return { makeRng, skillMod, rollD20, armorClass, rangeBand, resolveFight, simulateMany };
});
