// All tunable numbers for the coach sim live here.
// Skills are on a 1-20 scale (like Football Manager attributes).
// A skill turns into a dice modifier with skillMod(): floor((skill - 10) / 2), so 10 = +0, 16 = +3, 20 = +5, 4 = -3.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SIM_CONFIG = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    // ---- Dice
    die: 20,                 // d20
    natOneAlwaysMisses: true,
    natMaxAlwaysHits: true,  // natural 20 always hits

    // ---- Skill to modifier
    skillCenter: 10,         // skill value that gives +0
    skillDivisor: 2,         // every 2 points above/below center = +/-1

    // ---- Armor class
    // AC = baseAC + mod(movement) + stance AC + cover AC + condition AC
    baseAC: 10,

    // ---- Initiative
    // initiative = d20 + mod(reaction) + stance init + condition init
    // Tie: higher reaction skill wins, then coin flip.

    // ---- Attack
    // attack = d20 + mod(aim) + weapon accuracy at range + stance attack + elevation + condition attack
    // hit if attack >= target AC.
    // Headshot (crit) if the natural d20 >= critThreshold - mod(headshot skill), clamped to [critMin, die].
    critThreshold: 20,
    critMin: 16,             // best possible crit range is 16-20 no matter how good the player is
    elevationBonus: 1,       // attack bonus for shooting from higher ground
    elevationMinDiff: 1.5,   // meters of height difference needed for elevationBonus

    // ---- Fight length
    maxTurns: 16,            // total attack turns before both disengage

    // ---- Being caught off guard
    // If the enemy can see you and you are not facing them, they get first shot:
    // they automatically win initiative and attack with advantage on their first turn.
    facingFovDeg: 103,       // horizontal field of view used for "facing" checks
    unawareLosesInitiative: true,
    unawareFirstAttackAdvantage: true,

    // ---- Stances
    stances: {
      holding:  { attack: 2,  ac: 0, init: 1 },   // stationary, crosshair on an angle
      pushing:  { attack: 0,  ac: 1, init: 2 },   // peeker's advantage, harder to hit
      lurking:  { attack: 1,  ac: 0, init: 0 },
      rotating: { attack: -3, ac: 2, init: -2 }   // running between sites
    },

    // ---- Cover at a spot (applies to the defender's AC)
    cover: { none: 0, half: 2, three_quarter: 5 },

    // ---- Conditions (from utility etc.)
    // advantage / disadvantage follow D&D: roll 2d20, keep high / low; one of each cancels out.
    conditions: {
      flashed:  { attackDis: true, initDis: true },
      slowed:   { ac: -2 },
      revealed: { ac: -1 },
      smoked:   { attackDis: true }   // shooting through / into a smoke
    },

    // ---- Armor: damage is split, shieldAbsorb goes to shield until it is empty
    shieldAbsorb: 0.66,
    shields: { none: 0, light: 25, heavy: 50 },

    // ---- Range bands in meters
    range: { close: 10, mid: 30 },   // < close = close, < mid = mid, else long

    // ---- Weapons: body/head damage per hit, accuracy modifier per range band
    weapons: {
      classic:  { body: 26,  head: 78,  acc: { close: 0,  mid: -2, long: -5 } },
      ghost:    { body: 30,  head: 105, acc: { close: 0,  mid: -1, long: -3 } },
      sheriff:  { body: 55,  head: 159, acc: { close: -1, mid: 0,  long: -2 } },
      spectre:  { body: 26,  head: 78,  acc: { close: 1,  mid: -1, long: -4 } },
      phantom:  { body: 39,  head: 156, acc: { close: 1,  mid: 0,  long: -1 } },
      vandal:   { body: 40,  head: 160, acc: { close: 0,  mid: 0,  long: 0 } },
      operator: { body: 150, head: 255, acc: { close: -3, mid: 1,  long: 2 } }
    },

    // ---- Vision
    eyeHeight: { standing: 1.6, crouched: 1.1 },
    maxSightMeters: 120,

    // ---- Movement (used to auto-fill path walk times in the editor)
    runSpeedMps: 5.4         // rifle run speed
  };
});
