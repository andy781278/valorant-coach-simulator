// Map import/export and browser autosave shared by the editor and the fight harness.
(function (root) {
  const STORAGE_KEY = 'sim.editor.map';

  function normalize(m) {
    m.zones = m.zones || []; m.paths = m.paths || []; m.walls = m.walls || [];
    m.spots = m.spots || []; m.visOverrides = m.visOverrides || {};
    m.width = m.width || 1000; m.height = m.height || 1000; m.metersPerUnit = m.metersPerUnit || 0.12;
    m.id = m.id || 'map'; m.name = m.name || 'Untitled';
    return m;
  }

  // Accepts a .json file or a .js file written by toJs().
  function parse(text) {
    const b = text.indexOf('// SIM_MAP_BEGIN'), e = text.indexOf('// SIM_MAP_END');
    if (b >= 0 && e > b) text = text.slice(b + '// SIM_MAP_BEGIN'.length, e);
    return normalize(JSON.parse(text));
  }

  function toJson(map) { return JSON.stringify(map, null, 1); }

  function toJs(map) {
    return "// Map data. Edit with sim/editor.html, then use Export .js to replace this file.\n" +
      "(function (root, data) {\n" +
      "  if (typeof module === 'object' && module.exports) module.exports = data;\n" +
      "  else (root.SIM_MAPS = root.SIM_MAPS || {})[data.id] = data;\n" +
      "})(typeof self !== 'undefined' ? self : this,\n// SIM_MAP_BEGIN\n" + toJson(map) + "\n// SIM_MAP_END\n);\n";
  }

  function download(name, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function save(map) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); return true; } catch (e) { return false; }
  }

  function loadSaved() {
    try { const t = localStorage.getItem(STORAGE_KEY); return t ? normalize(JSON.parse(t)) : null; } catch (e) { return null; }
  }

  function builtin(id) {
    const m = root.SIM_MAPS && root.SIM_MAPS[id];
    return m ? normalize(JSON.parse(JSON.stringify(m))) : null;
  }

  function readFile(file) {
    return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(file); });
  }

  root.SimMapIO = { parse, toJson, toJs, download, save, loadSaved, builtin, readFile, normalize };
})(typeof self !== 'undefined' ? self : this);
