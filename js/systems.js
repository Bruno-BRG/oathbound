/* ==========================================================================
   OATHBOUND — systems

   A system is a setting skin over the same Oathbound engine. Waystone is the
   original high-fantasy Amarin. Nocturne is a Lovecraftian noir city in 1936.
   The active system belongs to the campaign, so one browser can hold both.
   ========================================================================== */
(function (OB) {
  'use strict';

  const BASE = {
    ORACLES: OB.ORACLES,
    ORACLE_GROUPS: OB.ORACLE_GROUPS,
    TRUTHS: OB.TRUTHS,
    REGIONS: OB.REGIONS,
    REGION_INFO: OB.REGION_INFO,
    FOES: OB.FOES,
    ARTIFACTS: OB.ARTIFACTS,
    MAGIC_SOURCES: OB.MAGIC_SOURCES,
    SCOPES: OB.SCOPES,
    SPELL_RULES: OB.SPELL_RULES,
    RITUALS: OB.RITUALS,
    GODS: OB.GODS,
    PATRONS: OB.PATRONS,
    CONSUMABLES: OB.CONSUMABLES,
    TRAVEL: OB.TRAVEL,
    HERITAGES: OB.HERITAGES,
    HERITAGE: OB.HERITAGE,
    UPBRINGINGS: OB.UPBRINGINGS,
    UPBRINGING: OB.UPBRINGING,
    CLASSES: OB.CLASSES,
    CLASS: OB.CLASS,
    CLASS_INFO: OB.CLASS_INFO,
    PATH_CARDS: OB.PATH_CARDS,
    CATALOG: OB.CATALOG
  };

  OB.BASE_DATA = BASE;
  OB.SYSTEM_CONTENT = OB.SYSTEM_CONTENT || {};
  OB.SYSTEM_ORDER = ['waystone', 'nocturne'];
  const DEFAULT_SYSTEM = 'waystone';
  const THEME_PREFIX = 'oathbound.theme.';
  const LAST_SYSTEM = 'oathbound.system.last';
  const DEFAULT_KEY = 'oathbound.system.default';

  OB.SYSTEMS = {
    waystone: {
      id: 'waystone',
      name: 'Oathbound',
      subtitle: 'Waystone',
      genre: 'High fantasy',
      tags: ['Oaths', 'The Amarin', 'Ancient ruins'],
      tagline: 'Oaths, ruins, and the wide Amarin.',
      blurb: 'The original Oathbound: old kingdoms, ruined empires, wild magic, and vows that shape the fate of a whole land.',
      theme: 'frost',
      icon: 'logo',
      documentTitle: 'Oathbound — Character Sheet',
      metaColor: '#2d3340',
      defaultRegion: 'The Crownlands',
      defaultSystem: false,
      description: 'Oathbound character sheet: campaign truths, challenges, moves, oracles, and the Amarin. High fantasy or Lovecraftian noir, in your browser.',
      terms: {
        heritage: 'Heritage (race)',
        upbringing: 'Upbringing',
        classRole: 'Class',
        region: 'Region',
        regions: 'Regions',
        world: 'The Amarin'
      }
    },
    nocturne: {
      id: 'nocturne',
      name: 'Oathbound',
      subtitle: 'Nocturne',
      genre: 'Lovecraftian noir',
      tags: ['Vesper, 1936', 'Occult cases', 'Cosmic dread'],
      tagline: 'The city remembers what the sea forgot.',
      blurb: 'Rain, jazz, and a signal under the harbor. Private eyes and old-blood families share a city built over something that should have stayed drowned.',
      theme: 'moss',
      icon: 'moon',
      documentTitle: 'Oathbound: Nocturne — Character Sheet',
      metaColor: '#0c1011',
      defaultRegion: 'The Docks',
      defaultSystem: false,
      description: 'Oathbound: Nocturne — a Lovecraftian noir character sheet set in Vesper, 1936. Same rules, a darker city, new truths, oracles, and foes.',
      terms: {
        heritage: 'Origin',
        upbringing: 'Upbringing',
        classRole: 'Role',
        region: 'District',
        regions: 'Districts',
        world: 'Vesper'
      }
    }
  };

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
  }

  OB.systemId = id => (OB.SYSTEMS[id] ? id : DEFAULT_SYSTEM);
  OB.systemFor = id => OB.SYSTEMS[OB.systemId(id)];
  OB.systemOf = c => OB.systemId(c && c.system);

  OB.activeSystemId = function () {
    let c = null;
    try { c = OB.char && OB.char(); } catch (e) { /* not loaded yet */ }
    return c ? OB.systemOf(c) : OB.defaultSystemId();
  };
  OB.system = function () { return OB.systemFor(OB.activeSystemId()); };
  OB.systemContent = function (id) { return OB.SYSTEM_CONTENT[OB.systemId(id || OB.activeSystemId())] || {}; };

  OB.defaultSystemId = function () { return OB.systemId(safeGet(DEFAULT_KEY)); };
  OB.rememberSystem = function (id) {
    id = OB.systemId(id);
    safeSet(LAST_SYSTEM, id);
    safeSet(DEFAULT_KEY, id);
  };
  OB.lastSystemId = function () { return OB.systemId(safeGet(LAST_SYSTEM)); };

  OB.systemTheme = function (id) {
    const sys = OB.systemFor(id || OB.activeSystemId());
    const saved = safeGet(THEME_PREFIX + sys.id);
    const themes = (OB.THEMES || []).map(t => t[0]);
    return saved && (!themes.length || themes.includes(saved)) ? saved : sys.theme;
  };
  OB.saveSystemTheme = function (theme, id) {
    const sysId = OB.systemId(id || OB.activeSystemId());
    safeSet(THEME_PREFIX + sysId, theme);
  };
  OB.migrateTheme = function () {
    const old = safeGet('oathbound.theme');
    if (old && !safeGet(THEME_PREFIX + 'waystone')) safeSet(THEME_PREFIX + 'waystone', old);
  };

  OB.terms = function () { return OB.system().terms || {}; };
  OB.term = function (key, fallback) {
    const t = OB.terms();
    return t[key] || fallback || key;
  };
  OB.worldName = function () { return OB.term('world', 'The Amarin'); };
  OB.regionsFor = function (id) { return OB.systemContent(id).regions || BASE.REGIONS; };
  OB.regionNamesFor = function (id) { return OB.regionsFor(id).map(r => r.name); };
  OB.defaultRegionFor = function (id) {
    const sys = OB.systemFor(id);
    if (sys.defaultRegion) return sys.defaultRegion;
    return (OB.regionsFor(id)[0] || {}).name || '';
  };

  OB.classRole = key => (OB.systemContent().classRoles || {})[key] || key;
  OB.heritageRole = key => (OB.systemContent().heritageRoles || {})[key] || key;
  /* Waystone uses 13 heritages and 6 upbringings. Nocturne replaces both with a
     single list of human origins, so the second axis is simply empty. */
  OB.heritageList = function () { return OB.systemContent().origins || BASE.HERITAGES || []; };
  OB.upbringingList = function () {
    const pack = OB.systemContent();
    if (pack.origins) return pack.upbringings || [];
    return BASE.UPBRINGINGS || [];
  };
  OB.upbringingRole = key => (OB.systemContent().upbringingRoles || {})[key] || key;
  OB.pathRole = (cls, path) => {
    const roles = (OB.systemContent().pathRoles || {})[cls] || {};
    return roles[path] || path;
  };
  OB.oracleName = (key, fallback) => {
    const table = OB.ORACLES && OB.ORACLES[key];
    return table && table.title ? table.title : (fallback || key);
  };
  OB.oracleGroupLabel = group => (OB.systemContent().oracleGroupLabels || {})[group] || group;
  OB.comboTitle = (id, fallback) => (OB.systemContent().comboLabels || {})[id] || fallback;

  OB.applySystemChrome = function () {
    const sys = OB.system();
    document.documentElement.dataset.system = sys.id;
    document.title = sys.documentTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', sys.description);
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.setAttribute('content', sys.metaColor);
    const apple = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (apple) apple.setAttribute('content', sys.id === 'nocturne' ? 'Nocturne' : 'Oathbound');
  };

  OB.setSystem = function (id, opts) {
    opts = opts || {};
    id = OB.systemId(id);
    const c = OB.char && OB.char();
    if (c) {
      c.system = id;
      const names = OB.regionNamesFor(id);
      if (!c.region || !names.includes(c.region)) c.region = OB.defaultRegionFor(id);
      if (OB.save) OB.save();
    }
    OB.rememberSystem(id);
    if (OB.applySystemChrome) OB.applySystemChrome();
    if (OB.applyTheme) OB.applyTheme(id);
    if (opts.refresh !== false && OB.refresh) OB.refresh();
  };

  /* Content getters. The mechanics (classes, paths, moves, stats) stay in the
     base files; only the setting-facing tables swap. */
  function systemTable(prop, contentKey) {
    Object.defineProperty(OB, prop, {
      configurable: true,
      enumerable: true,
      get() {
        const pack = OB.systemContent();
        return pack[contentKey] || BASE[prop];
      }
    });
  }
  const TABLE_KEYS = {
    TRUTHS: 'truths', REGIONS: 'regions', REGION_INFO: 'regionInfo', FOES: 'foes',
    ARTIFACTS: 'artifacts', MAGIC_SOURCES: 'magicSources', SCOPES: 'scopes',
    SPELL_RULES: 'spellRules', RITUALS: 'rituals', GODS: 'gods', PATRONS: 'patrons',
    CONSUMABLES: 'consumables', TRAVEL: 'travel'
  };
  Object.keys(TABLE_KEYS).forEach(prop => systemTable(prop, TABLE_KEYS[prop]));

  /* Oracle tables are a full themed set; no accidental fantasy entries leak in. */
  Object.defineProperty(OB, 'ORACLES', {
    configurable: true,
    enumerable: true,
    get() { return OB.systemContent().oracles || BASE.ORACLES; }
  });
  Object.defineProperty(OB, 'ORACLE_GROUPS', {
    configurable: true,
    enumerable: true,
    get() { return OB.systemContent().oracleGroups || BASE.ORACLE_GROUPS; }
  });
})(window.OB);
