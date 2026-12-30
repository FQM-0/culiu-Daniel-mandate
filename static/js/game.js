/* MANDATE — interface controller, map renderer and interaction layer. */
(function () {
  "use strict";

  const E = window.MandateEngine;
  const DATA = window.MANDATE_DATA;
  const RULES = E.RULES;
  const COUNTRIES = DATA.countries;
  const BY_ID = {};
  const DEF_BY_MAP = {};
  COUNTRIES.forEach(function (c) { BY_ID[c.id] = c; DEF_BY_MAP[c.m] = c; });
  const LAW_BY_ID = {};
  DATA.laws.forEach(function (l) { LAW_BY_ID[l.id] = l; });

  const REGION_HUE = {
    "North America": 195, "South America": 145, "Europe": 224, "Middle East": 42, "Central Asia": 84,
    "South Asia": 316, "East Asia": 354, "Southeast Asia": 168, "Africa": 22, "Oceania": 270
  };
  const BLOC_LABEL = {
    NATO: "NATO", EU: "EU", G7: "G7", BRICS: "BRICS", SCO: "SCO", CSTO: "CSTO", ASEAN: "ASEAN",
    GCC: "GCC", AU: "African Union", USALLY: "US ally", CNPART: "China partner", ANZAC: "ANZAC",
    USMCA: "USMCA", Mercosur: "Mercosur", Pacific: "Pacific Alliance"
  };
  const FEED_ICON = {
    player: "star", year: "coins", world: "globe", law: "doc", trade: "trade", union: "link",
    war: "swords", battle: "bolt", offer: "link", upheaval: "alert", result: "crown", admin: "crown",
    dilemma: "spark"
  };
  const TOAST_ICON = { success: "check", warn: "alert", danger: "alert", info: "info" };

  // ── tiny helpers ────────────────────────────────────────────────────────
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function ico(name, cls) {
    return '<svg class="ico ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }
  function fmtGDP(gdpB) {
    if (gdpB >= 1000) return "$" + (gdpB / 1000).toFixed(2) + "T";
    if (gdpB >= 100) return "$" + Math.round(gdpB) + "B";
    if (gdpB >= 1) return "$" + gdpB.toFixed(1) + "B";
    return "$" + Math.round(gdpB * 1000) + "M";
  }
  function fmtPerCapita(gdpB, popM) {
    return "$" + Math.round(gdpB / Math.max(0.001, popM) * 1000).toLocaleString("en-US");
  }
  function fmtPop(m) { return m >= 1000 ? (m / 1000).toFixed(2) + "B" : m < 0.1 ? Math.round(m * 1000) + "K" : m.toFixed(1) + "M"; }
  function fmtTroops(k) { return k >= 1000 ? (k / 1000).toFixed(2) + "M" : k < 1 ? Math.round(k * 1000) + " troops" : Math.round(k) + "K"; }
  function fmtGrowth(v) { return (v >= 0 ? "+" : "") + v.toFixed(1) + "%"; }
  function fmtSigned(r) { return (r > 0 ? "+" : "") + Math.round(r); }
  function fmtClock(sec) {
    const s = Math.max(0, Math.ceil(sec));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function round1(v) { return Math.round(v * 10) / 10; }
  function relationTone(r) { return r >= 15 ? "pos" : r <= -15 ? "neg" : "mid"; }
  function relationLabel(r) {
    if (r >= 75) return "Lockstep";
    if (r >= 55) return "Allied";
    if (r >= 35) return "Friendly";
    if (r >= 15) return "Cordial";
    if (r > -15) return "Neutral";
    if (r > -35) return "Strained";
    if (r > -60) return "Hostile";
    return "Nemesis";
  }
  function stabilityWord(v) { return v >= 75 ? "Rock solid" : v >= 60 ? "Stable" : v >= 45 ? "Wavering" : v >= 30 ? "Fragile" : "On the brink"; }
  function approvalWord(v) { return v >= 70 ? "Rising" : v >= 58 ? "Popular" : v >= 45 ? "Mixed" : v >= 32 ? "Uneasy" : "Unpopular"; }
  function barTone(v) { return v >= 60 ? "good" : v >= 40 ? "mid" : "bad"; }
  function blocText(blocs) {
    if (!blocs || !blocs.length) return "Non-aligned";
    return blocs.map(function (b) { return BLOC_LABEL[b] || b; }).join(" · ");
  }
  function inPvp() { return !!(G && G.humanIds && G.humanIds.length > 1); }
  function seatLabel(id) {
    return G && G.players && G.players[id] ? G.players[id].label : "";
  }
  function seatShort(id) {
    const label = seatLabel(id);
    return label ? label.replace("Player ", "P") : "";
  }
  function fmtCityPop(pop) {
    if (!pop || pop <= 0) return "Population n/a";
    if (pop >= 1000000) return (pop / 1000000).toFixed(1) + "M";
    if (pop >= 1000) return Math.round(pop / 1000) + "K";
    return String(pop);
  }
  function citySubtitle(city) {
    if (!city) return "";
    const pop = fmtCityPop(city.pop);
    const lead = pop === "Population n/a" ? "" : pop + " people · ";
    if (city.memberLargest) return lead + "Largest city of its country";
    if (city.rank > 0) return pop + " people · #" + city.rank + " largest city";
    if (city.historic) return lead ? lead + "Historic seat" : "Historic seat";
    return lead ? lead + "Current seat" : "Current seat";
  }

  function capitalRuleSentence(p) {
    const rule = E.capitalRule(p);
    if (rule.mode === "memberLargest") {
      const more = rule.untilTop10;
      return "You have conquered <b>" + rule.conquered + "</b> " + (rule.conquered === 1 ? "country" : "countries") +
        ", so the <b>largest city of every country in your nation</b> is a candidate for the capital. Conquer <b>" + more +
        "</b> more " + (more === 1 ? "country" : "countries") + " and the candidates switch to the <b>top 10 largest cities in your nation</b>.";
    }
    return "You have conquered 10 or more countries, so only the <b>top 10 largest cities in your nation</b> can be chosen as a capital.";
  }
  function cityEffectsHtml(city, cls) {
    const eff = E.capitalEffectLines(city ? city.effects : null);
    return '<div class="' + cls + '"><span class="good"><b>Good:</b> ' + esc(eff.good) + '</span><span class="bad"><b>Bad:</b> ' + esc(eff.bad) + "</span></div>";
  }
  function cityOriginHtml(city, fallbackId) {
    const def = BY_ID[(city && city.countryId) || fallbackId] || BY_ID[fallbackId];
    return '<div class="capital-origin"><span class="capital-origin-label">Original country</span><strong>' + esc(def ? def.name : "") + "</strong></div>";
  }

  // ── colours and chips ──────────────────────────────────────────────────
  (function assignStyles() {
    const totals = {}, seen = {};
    COUNTRIES.forEach(function (c) { totals[c.region] = (totals[c.region] || 0) + 1; });
    COUNTRIES.forEach(function (c) {
      const i = seen[c.region] || 0;
      seen[c.region] = i + 1;
      const count = totals[c.region];
      const spread = count > 1 ? ((i / (count - 1)) - 0.5) * 34 : 0;
      const hue = Math.round(((REGION_HUE[c.region] || 200) + spread + 360) % 360);
      const light = 43 + (i % 3) * 3.5;
      c._style = {
        hue: hue,
        fill: "hsl(" + hue + " 44% " + light.toFixed(1) + "%)",
        playerFill: "hsl(" + hue + " 60% " + (light + 8).toFixed(1) + "%)"
      };
    });
  })();

  function isoChip(id, size) {
    const def = BY_ID[id];
    const hue = def && def._style ? def._style.hue : 200;
    return '<span class="iso iso-' + (size || "sm") + '" style="--h:' + hue + '">' + esc(def ? def.iso : String(id || "??").slice(0, 2)) + "</span>";
  }
  function styleOf(id) { return BY_ID[id] ? BY_ID[id]._style : { hue: 200, fill: "#2c5a72", playerFill: "#3d7d9a" }; }

  const INITIAL_SCORE = {};
  (function rankInitial() {
    const arr = COUNTRIES.map(function (c) {
      const mil = Math.sqrt(c.def * 12 + c.troops * 0.08);
      return { id: c.id, score: c.gdp + mil * 40 + c.pop * 0.5 };
    }).sort(function (a, b) { return b.score - a.score; });
    arr.forEach(function (x, i) { INITIAL_SCORE[x.id] = i + 1; });
  })();

  // ── global UI state ────────────────────────────────────────────────────
  let G = null;
  const ui = {
    screen: "title",
    tab: "decisions",
    selectedId: null,
    modal: null,
    overlay: null,
    paused: false,
    drawnDef: null,
    lastDrawId: null,
    rollTimer: 0,
    rollDoneTimer: 0,
    feed: [],
    lastTs: 0,
    lastClock: "",
    lastTension: -1,
    hoverOwner: null,
    tooltipMapId: null,
    resetScroll: true,
    prevStats: null,
    bannerTimer: 0,
    mode: "solo",
    drafts: [],
    seat: 0,
    lastActiveId: null
  };
  const els = {};

  function cacheEls() {
    els.app = $("#app");
    els.screens = {
      title: $("#screen-title"), assign: $("#screen-assign"), game: $("#screen-game")
    };
    els.previewMap = $("#preview-map");
    els.assignMap = $("#assign-map");
    els.rolling = $("#assign-rolling");
    els.rollName = $("#roll-name");
    els.rollKicker = $("#assign-rolling .kicker");
    els.assignStep = $("#assign-step");
    els.reveal = $("#assign-reveal");
    els.hud = $(".hud");
    els.hudNation = $("#hud-nation");
    els.hudSeats = $("#hud-seats");
    els.legendP2 = $("#legend-p2");
    els.phaseLabel = $("#phase-label");
    els.yearLabel = $("#year-label");
    els.tlFill = $("#tl-fill");
    els.hudClock = $("#hud-clock");
    els.clockLabel = $("#clock-label");
    els.clockValue = $("#clock-value");
    els.btnPause = $("#btn-pause");
    els.pauseIconUse = $("#pause-icon use");
    els.pauseLabel = $("#pause-label");
    els.nationPanel = $("#nation-panel");
    els.mapWrap = $("#map-wrap");
    els.mapStage = $("#map-stage");
    els.gameMap = $("#game-map");
    els.mapPins = $("#map-pins");
    els.mapTooltip = $("#map-tooltip");
    els.mapHint = $("#map-hint");
    els.pauseOverlay = $("#pause-overlay");
    els.feedList = $("#feed-list");
    els.tensionFill = $("#tension-fill");
    els.tensionValue = $("#tension-value");
    els.tabContent = $("#tab-content");
    els.standingsCount = $("#standings-count");
    els.tabs = $$(".tab");
    els.toastStack = $("#toast-stack");
    els.yearBanner = $("#year-banner");
    els.modalLayer = $("#modal-layer");
    els.modalShell = $(".modal-shell");
    els.modalContent = $("#modal-content");
    els.overlay = $("#overlay-layer");
    els.confetti = $("#confetti");
  }

  // ═══════════════════════════════════════════════════════════════════════
  //  WORLD MAP
  // ═══════════════════════════════════════════════════════════════════════
  const MAP = {
    width: 1000, height: 1000 * (84 + 58) / 360, latTop: 84, latBottom: -58,
    polys: [], byMapId: {}
  };
  const SVG_NS = "http://www.w3.org/2000/svg";

  function project(lon, lat) {
    return [((lon + 180) / 360) * MAP.width, ((MAP.latTop - lat) / 360) * MAP.width];
  }

  function buildMap() {
    const topo = window.WORLD_ATLAS;
    if (!topo || !topo.objects || !topo.objects.countries) return;
    const tr = topo.transform;
    const arcs = topo.arcs.map(function (arc) {
      let x = 0, y = 0;
      return arc.map(function (d) {
        x += d[0]; y += d[1];
        return [x * tr.scale[0] + tr.translate[0], y * tr.scale[1] + tr.translate[1]];
      });
    });
    const geoms = topo.objects.countries.geometries;
    for (let gi = 0; gi < geoms.length; gi++) {
      const geom = geoms[gi];
      if (!geom || !geom.arcs) continue;
      const mapId = geom.id != null && geom.id !== "" ? String(geom.id).padStart(3, "0") : "";
      if (mapId === "010") continue; // Antarctica
      const gname = geom.properties && geom.properties.name ? geom.properties.name : "";
      if (mapId === "158" || mapId === "732" || gname === "Kosovo") continue; // excluded from the 196-country world
      const polygons = geom.type === "Polygon" ? [geom.arcs] : geom.arcs;
      let d = "";
      let best = null, bestRing = null;
      for (let pi = 0; pi < polygons.length; pi++) {
        const poly = polygons[pi];
        for (let ri = 0; ri < poly.length; ri++) {
          const ringArcs = poly[ri];
          const ring = [];
          for (let ai = 0; ai < ringArcs.length; ai++) {
            const raw = ringArcs[ai];
            const rev = raw < 0;
            const arc = arcs[rev ? ~raw : raw];
            if (!arc) continue;
            const pts = rev ? arc.slice().reverse() : arc;
            for (let k = ai === 0 ? 0 : 1; k < pts.length; k++) ring.push(project(pts[k][0], pts[k][1]));
          }
          if (ring.length < 3) continue;
          let seg = "M" + ring[0][0].toFixed(1) + "," + ring[0][1].toFixed(1);
          for (let k = 1; k < ring.length; k++) seg += "L" + ring[k][0].toFixed(1) + "," + ring[k][1].toFixed(1);
          d += seg + "Z";
          if (ri === 0) {
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            for (let k = 0; k < ring.length; k++) {
              const px = ring[k][0], py = ring[k][1];
              if (px < minX) minX = px; if (px > maxX) maxX = px;
              if (py < minY) minY = py; if (py > maxY) maxY = py;
            }
            const area = (maxX - minX) * (maxY - minY);
            if (!best || area > best.area) {
              best = { area: area, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, minX: minX, minY: minY, maxX: maxX, maxY: maxY };
              bestRing = ring;
            }
          }
        }
      }
      if (!d || !best) continue;
      const def = mapId ? DEF_BY_MAP[mapId] || null : null;
      const poly = {
        mapId: mapId, name: geom.properties && geom.properties.name ? geom.properties.name : "",
        d: d, cx: best.cx, cy: best.cy, def: def,
        minX: best.minX, minY: best.minY, maxX: best.maxX, maxY: best.maxY,
        pts: bestRing
      };
      MAP.polys.push(poly);
      if (mapId) MAP.byMapId[mapId] = poly;
    }
    COUNTRIES.forEach(function (def) {
      const p = MAP.byMapId[def.m];
      def._center = p ? [p.cx, p.cy] : [500, 200];
    });
  }

  function mapSvgMarkup(prefix) {
    const lines = [];
    for (let lon = -150; lon <= 180; lon += 30) {
      const a = project(lon, 80), b = project(lon, -55);
      lines.push('<line x1="' + a[0].toFixed(0) + '" y1="' + a[1].toFixed(0) + '" x2="' + b[0].toFixed(0) + '" y2="' + b[1].toFixed(0) + '"/>');
    }
    [-45, -15, 15, 45, 75].forEach(function (lat) {
      const a = project(-180, lat), b = project(180, lat);
      lines.push('<line x1="' + a[0].toFixed(0) + '" y1="' + a[1].toFixed(0) + '" x2="' + b[0].toFixed(0) + '" y2="' + b[1].toFixed(0) + '"/>');
    });
    const eqA = project(-180, 0), eqB = project(180, 0);
    let paths = "";
    MAP.polys.forEach(function (p, i) {
      paths += '<path class="country-path' + (p.def ? "" : " is-neutral") + '" data-mapid="' + p.mapId + '" data-i="' + i + '" d="' + p.d + '"></path>';
    });
    return '<svg class="world-svg" viewBox="0 0 ' + MAP.width + " " + MAP.height.toFixed(2) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="World map">' +
      '<defs id="' + prefix + '-war-defs"></defs>' +
      '<g class="graticule">' + lines.join("") +
      '<line class="equator" x1="' + eqA[0] + '" y1="' + eqA[1].toFixed(1) + '" x2="' + eqB[0] + '" y2="' + eqB[1].toFixed(1) + '"/></g>' +
      '<g class="countries">' + paths + "</g>" +
      '<g class="war-occ" id="' + prefix + '-war-occ"></g>' +
      '<g class="war-arcs" id="' + prefix + '-war-arcs"></g></svg>';
  }

  function paintStaticMap(root) {
    $$(".country-path", root).forEach(function (path) {
      const def = DEF_BY_MAP[path.dataset.mapid];
      if (!def) { path.classList.add("is-neutral"); return; }
      const st = styleOf(def.id);
      path.setAttribute("fill", "hsla(" + st.hue + ", 46%, 50%, 0.5)");
    });
  }

  function addPreviewPins() {
    const svg = $("svg", els.previewMap);
    if (!svg) return;
    const top = COUNTRIES.filter(function (c) { return INITIAL_SCORE[c.id] <= 12; });
    top.forEach(function (def, i) {
      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("class", "pv-pin");
      c.setAttribute("cx", def._center[0].toFixed(1));
      c.setAttribute("cy", def._center[1].toFixed(1));
      c.setAttribute("r", "3");
      c.style.animationDelay = (-(i * 0.37)).toFixed(2) + "s";
      svg.appendChild(c);
    });
  }

  function buildAllMaps() {
    buildMap();
    els.previewMap.innerHTML = mapSvgMarkup("pv");
    paintStaticMap(els.previewMap);
    addPreviewPins();
    els.assignMap.innerHTML = mapSvgMarkup("assign");
    paintStaticMap(els.assignMap);
    els.gameMap.innerHTML = mapSvgMarkup("game");
    els.gamePaths = $$(".country-path", els.gameMap);
    els.warArcs = $("#game-war-arcs");
    els.warOcc = $("#game-war-occ");
    els.warDefs = $("#game-war-defs");
    bindMapEvents();
  }

  function fitMapStage() {
    if (ui.screen !== "game" || !els.mapWrap || !els.mapStage) return;
    const w = els.mapWrap.clientWidth, h = els.mapWrap.clientHeight;
    if (w < 20 || h < 20) return;
    const ratio = MAP.width / MAP.height;
    const sw = Math.floor(Math.min(w - 2, (h - 2) * ratio));
    const sh = Math.round(sw / ratio);
    els.mapStage.style.width = Math.max(60, sw) + "px";
    els.mapStage.style.height = Math.max(24, sh) + "px";
  }

  function defaultMapCamera() {
    return { k: 1, cx: MAP.width / 2, cy: MAP.height / 2 };
  }

  function nearestBorderBetween(polyA, polyB) {
    if (!polyA || !polyB || !polyA.pts || !polyB.pts || !polyA.pts.length || !polyB.pts.length) return null;
    function sample(pts) {
      const out = [];
      const step = Math.max(1, Math.floor(pts.length / 180));
      for (let i = 0; i < pts.length; i += step) out.push(pts[i]);
      return out;
    }
    const A = sample(polyA.pts), B = sample(polyB.pts);
    let bestD = Infinity, ax = 0, ay = 0, bx = 0, by = 0;
    for (let i = 0; i < A.length; i++) {
      const x = A[i][0], y = A[i][1];
      for (let j = 0; j < B.length; j++) {
        const dx = x - B[j][0], dy = y - B[j][1];
        const d2 = dx * dx + dy * dy;
        if (d2 < bestD) { bestD = d2; ax = x; ay = y; bx = B[j][0]; by = B[j][1]; }
      }
    }
    if (bestD === Infinity) return null;
    return { a: [ax, ay], b: [bx, by], mid: [(ax + bx) / 2, (ay + by) / 2], dist: Math.sqrt(bestD) };
  }

  function getWarGeometry(war) {
    if (!war) return null;
    const key = war.id + ":" + war.attackerId + ":" + war.defenderId;
    if (ui.warGeom && ui.warGeom.key === key) return ui.warGeom;
    const attDef = BY_ID[war.attackerId], defDef = BY_ID[war.defenderId];
    const attPoly = attDef ? MAP.byMapId[attDef.m] : null;
    const defPoly = defDef ? MAP.byMapId[defDef.m] : null;
    if (!attPoly || !defPoly || attPoly.minX == null || defPoly.minX == null) {
      return (ui.warGeom = { key: key, ok: false });
    }
    const minX = Math.min(attPoly.minX, defPoly.minX);
    const minY = Math.min(attPoly.minY, defPoly.minY);
    const maxX = Math.max(attPoly.maxX, defPoly.maxX);
    const maxY = Math.max(attPoly.maxY, defPoly.maxY);
    const border = nearestBorderBetween(attPoly, defPoly);
    return (ui.warGeom = {
      key: key, ok: true, attDef: attDef, defDef: defDef,
      attPoly: attPoly, defPoly: defPoly,
      minX: minX, minY: minY, maxX: maxX, maxY: maxY, border: border
    });
  }

  function warFrontPoint(war, geom) {
    if (!war || !geom || !geom.ok || !G) return null;
    const attPush = Math.max(0, (war.score - 50) / 50);
    const defPush = Math.max(0, (50 - war.score) / 50);
    let occupier = null, targetDef = null, push = 0;
    if (attPush > 0.01) { occupier = G.nations[war.attackerId]; targetDef = geom.defDef; push = attPush; }
    else if (defPush > 0.01) { occupier = G.nations[war.defenderId]; targetDef = geom.attDef; push = defPush; }
    else return null;
    const poly = MAP.byMapId[targetDef.m];
    if (!occupier || !poly) return null;
    let src = null, bestD = Infinity;
    for (let j = 0; j < occupier.members.length; j++) {
      const od = BY_ID[occupier.members[j]];
      if (!od || !od._center) continue;
      const ddx = od._center[0] - poly.cx, ddy = od._center[1] - poly.cy;
      const d2 = ddx * ddx + ddy * ddy;
      if (d2 < bestD) { bestD = d2; src = od._center; }
    }
    if (!src) return null;
    let ux = poly.cx - src[0], uy = poly.cy - src[1];
    const len = Math.hypot(ux, uy);
    if (len < 0.001) return null;
    ux /= len; uy /= len;
    const minX = poly.minX != null ? poly.minX : poly.cx - 20;
    const maxX = poly.maxX != null ? poly.maxX : poly.cx + 20;
    const minY = poly.minY != null ? poly.minY : poly.cy - 20;
    const maxY = poly.maxY != null ? poly.maxY : poly.cy + 20;
    const corners = [[minX, minY], [minX, maxY], [maxX, minY], [maxX, maxY]];
    let pmin = Infinity, pmax = -Infinity;
    for (let ci = 0; ci < corners.length; ci++) {
      const proj = (corners[ci][0] - poly.cx) * ux + (corners[ci][1] - poly.cy) * uy;
      if (proj < pmin) pmin = proj;
      if (proj > pmax) pmax = proj;
    }
    const along = pmin + Math.max(0, Math.min(1, push)) * (pmax - pmin);
    return { x: poly.cx + ux * along, y: poly.cy + uy * along, push: push };
  }

  function warFrontCameraTarget() {
    const full = defaultMapCamera();
    if (!G || G.spectating) return full;
    const war = E.getPlayerWar(G);
    if (!war) return full;
    const geom = getWarGeometry(war);
    if (!geom || !geom.ok) return full;
    const W = MAP.width, H = MAP.height, aspect = W / H;
    const bw = geom.maxX - geom.minX, bh = geom.maxY - geom.minY;
    let viewW = clamp(Math.max(bw, bh * aspect) * 0.55, 85, 135);
    viewW = Math.min(viewW, W);
    let viewH = viewW / aspect;
    if (viewH > H) { viewH = H; viewW = H * aspect; }
    let cx = geom.border ? geom.border.mid[0] : (geom.minX + geom.maxX) / 2;
    let cy = geom.border ? geom.border.mid[1] : (geom.minY + geom.maxY) / 2;
    const front = warFrontPoint(war, geom);
    if (front) {
      const w = Math.min(1, front.push / 0.3);
      cx += (front.x - cx) * w;
      cy += (front.y - cy) * w;
    }
    const halfW = viewW / 2, halfH = viewH / 2;
    cx = clamp(cx, halfW, W - halfW);
    cy = clamp(cy, halfH, H - halfH);
    return { k: W / viewW, cx: cx, cy: cy };
  }

  function applyMapCamera(cam) {
    if (!els.mapStage) return;
    const px = cam.cx / MAP.width, py = cam.cy / MAP.height;
    const tx = 50 - px * 100 * cam.k;
    const ty = 50 - py * 100 * cam.k;
    els.mapStage.style.transform = "translate(" + tx.toFixed(3) + "%, " + ty.toFixed(3) + "%) scale(" + cam.k.toFixed(4) + ")";
    if (els.mapPins) els.mapPins.style.setProperty("--pin-scale", (1 / cam.k).toFixed(4));
  }

  function resetMapCamera() {
    ui.cam = defaultMapCamera();
    ui.warGeom = null;
    ui.mapFocusKey = "";
    if (els.mapStage) {
      els.mapStage.style.transform = "";
      els.mapStage.classList.remove("is-war-focus");
    }
    if (els.mapWrap) els.mapWrap.classList.remove("is-war-focus");
    if (els.mapPins) els.mapPins.style.setProperty("--pin-scale", "1");
  }

  function updateWarCamera(dt) {
    if (!G || ui.screen !== "game" || !els.mapStage) return;
    const target = warFrontCameraTarget();
    const cur = ui.cam || (ui.cam = defaultMapCamera());
    const t = 1 - Math.exp(-Math.max(0.001, dt) * 4.4);
    cur.k += (target.k - cur.k) * t;
    cur.cx += (target.cx - cur.cx) * t;
    cur.cy += (target.cy - cur.cy) * t;
    if (Math.abs(target.k - cur.k) < 0.002 && Math.abs(target.cx - cur.cx) < 0.25 && Math.abs(target.cy - cur.cy) < 0.25) {
      cur.k = target.k;
      cur.cx = target.cx;
      cur.cy = target.cy;
    }
    applyMapCamera(cur);
    const focus = target.k > 1.05;
    const key = focus ? "war:" + Math.round(target.k * 100) + ":" + Math.round(target.cx) + ":" + Math.round(target.cy) : "";
    if (ui.mapFocusKey !== key) {
      ui.mapFocusKey = key;
      els.mapStage.classList.toggle("is-war-focus", focus);
      if (els.mapWrap) els.mapWrap.classList.toggle("is-war-focus", focus);
    }
  }

  function playerEnemyIds() {
    const out = {};
    if (!G) return out;
    G.wars.forEach(function (w) {
      if (w.attackerId === G.playerId) out[w.defenderId] = true;
      else if (w.defenderId === G.playerId) out[w.attackerId] = true;
    });
    return out;
  }

  function updateWarOverlays() {
    if (!G || !els.warOcc || !els.warDefs) return;
    let sig = "";
    for (let i = 0; i < G.wars.length; i++) {
      const w = G.wars[i];
      const att = G.nations[w.attackerId], def = G.nations[w.defenderId];
      if (!att || !def || !att.alive || !def.alive) continue;
      sig += w.id + ":" + w.attackerId + ":" + w.defenderId + ":" + Math.round(w.score * 4) + ":" + att.members.length + ":" + def.members.length + "|";
    }
    if (ui.lastWarSig === sig) return;
    ui.lastWarSig = sig;
    const defs = [], occ = [], frontLines = [];
    function addPush(wi, side, occupier, target, push, isPlayerWar) {
      if (push <= 0.015) return;
      const hue = styleOf(occupier.id).hue;
      const col = "hsl(" + hue + " 72% 56%)";
      for (let m = 0; m < target.members.length; m++) {
        const md = BY_ID[target.members[m]];
        if (!md) continue;
        const poly = MAP.byMapId[md.m];
        if (!poly) continue;
        let src = null, bestD = Infinity;
        for (let j = 0; j < occupier.members.length; j++) {
          const od = BY_ID[occupier.members[j]];
          if (!od || !od._center) continue;
          const ddx = od._center[0] - poly.cx, ddy = od._center[1] - poly.cy;
          const d2 = ddx * ddx + ddy * ddy;
          if (d2 < bestD) { bestD = d2; src = od._center; }
        }
        if (!src) continue;
        let ux = poly.cx - src[0], uy = poly.cy - src[1];
        const len = Math.hypot(ux, uy);
        if (len < 0.001) { ux = 0; uy = 1; } else { ux /= len; uy /= len; }
        const minX = poly.minX != null ? poly.minX : poly.cx - 20;
        const maxX = poly.maxX != null ? poly.maxX : poly.cx + 20;
        const minY = poly.minY != null ? poly.minY : poly.cy - 20;
        const maxY = poly.maxY != null ? poly.maxY : poly.cy + 20;
        const corners = [[minX, minY], [minX, maxY], [maxX, minY], [maxX, maxY]];
        let pmin = Infinity, pmax = -Infinity;
        for (let ci = 0; ci < corners.length; ci++) {
          const proj = (corners[ci][0] - poly.cx) * ux + (corners[ci][1] - poly.cy) * uy;
          if (proj < pmin) pmin = proj;
          if (proj > pmax) pmax = proj;
        }
        const x1 = poly.cx + ux * pmin, y1 = poly.cy + uy * pmin;
        const x2 = poly.cx + ux * pmax, y2 = poly.cy + uy * pmax;
        const p = Math.min(0.985, Math.max(0.01, push));
        const gid = "occ-" + wi + "-" + side + "-" + md.id;
        defs.push('<linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '">' +
          '<stop offset="0" stop-color="' + col + '" stop-opacity="0.8"/>' +
          '<stop offset="' + p.toFixed(3) + '" stop-color="' + col + '" stop-opacity="0.8"/>' +
          '<stop offset="' + p.toFixed(3) + '" stop-color="#ffffff" stop-opacity="0.8"/>' +
          '<stop offset="' + Math.min(1, p + 0.018).toFixed(3) + '" stop-color="#ffffff" stop-opacity="0"/>' +
          '</linearGradient>');
        occ.push('<path class="occ-path" d="' + poly.d + '" fill="url(#' + gid + ')"/>');
        const cid = "occ-clip-" + wi + "-" + side + "-" + md.id;
        defs.push('<clipPath id="' + cid + '"><path d="' + poly.d + '"/></clipPath>');
        const vx = x2 - x1, vy = y2 - y1;
        const vlen = Math.hypot(vx, vy) || 1;
        const pxv = -vy / vlen, pyv = vx / vlen;
        const reach = Math.max(maxX - minX, maxY - minY) || 20;
        const L = reach * 1.6;
        const fx = x1 + vx * p, fy = y1 + vy * p;
        frontLines.push('<line class="frontline' + (isPlayerWar ? ' is-player-war' : '') + '" clip-path="url(#' + cid + ')" x1="' + (fx - pxv * L).toFixed(1) + '" y1="' + (fy - pyv * L).toFixed(1) + '" x2="' + (fx + pxv * L).toFixed(1) + '" y2="' + (fy + pyv * L).toFixed(1) + '"/>');
      }
    }
    for (let i = 0; i < G.wars.length; i++) {
      const w = G.wars[i];
      const att = G.nations[w.attackerId], def = G.nations[w.defenderId];
      if (!att || !def || !att.alive || !def.alive) continue;
      const attPush = Math.max(0, (w.score - 50) / 50);
      const defPush = Math.max(0, (50 - w.score) / 50);
      const isPlayerWar = w.attackerId === G.playerId || w.defenderId === G.playerId;
      addPush(i, "a", att, def, attPush, isPlayerWar);
      addPush(i, "d", def, att, defPush, isPlayerWar);
    }
    els.warDefs.innerHTML = defs.join("");
    els.warOcc.innerHTML = occ.join("") + frontLines.join("");
  }

  function warCitiesHTML(war) {
    const g = G;
    const front = E.warFront(g, war);
    if (!front) return "";
    const capturedBy = {};
    front.attackerCaptured.forEach(function (c) { capturedBy[c.key] = war.attackerId; });
    front.defenderCaptured.forEach(function (c) { capturedBy[c.key] = war.defenderId; });
    let html = "";
    function addSide(nation, isOwn) {
      if (!nation) return;
      const cities = nation.regions ? nation.regions.slice() : [];
      if (nation.capital && !cities.some(function (c) { return c.key === nation.capital.key; })) {
        cities.push(nation.capital);
      }
      cities.sort(function (a, b) { return (a.pop || 0) - (b.pop || 0); });
      cities.forEach(function (c, ci) {
        if (c.lat == null || c.lon == null) return;
        const pt = project(c.lon, c.lat);
        const capBy = capturedBy[c.key] || null;
        const cls = "city-pin" + (isOwn ? " is-own" : " is-foe") +
          " dir-" + ((ci + (isOwn ? 0 : 2)) % 4) +
          (nation.capital && c.key === nation.capital.key ? " is-capital" : "") +
          (capBy ? " is-captured" : "") +
          (capBy && capBy === g.playerId ? " is-gained" : capBy ? " is-lost" : "");
        let tag = "";
        if (capBy) tag = '<span class="city-tag">' + (capBy === g.playerId ? "CONQUERED" : "LOST") + "</span>";
        html += '<div class="' + cls + '" style="left:' + (pt[0] / MAP.width * 100).toFixed(2) + '%;top:' + (pt[1] / MAP.height * 100).toFixed(2) + '%">' +
          '<span class="city-dot"></span><span class="city-name">' + esc(c.city) + "</span>" + tag + "</div>";
      });
    }
    addSide(g.nations[war.attackerId], war.attackerId === g.playerId);
    addSide(g.nations[war.defenderId], war.defenderId === g.playerId);
    return html;
  }

  function paintMap() {
    if (!G || !els.gamePaths) return;
    const enemies = playerEnemyIds();
    for (let i = 0; i < els.gamePaths.length; i++) {
      const path = els.gamePaths[i];
      const def = DEF_BY_MAP[path.dataset.mapid];
      if (!def) continue;
      const ownerId = G.territory[def.m];
      const owner = ownerId ? G.nations[ownerId] : null;
      if (!owner || !owner.alive) {
        path.setAttribute("fill", "#142732");
        path.classList.add("is-neutral");
        path.classList.remove("is-player", "is-player2", "is-selected", "is-enemy", "is-hover");
        delete path.dataset.owner;
        continue;
      }
      path.classList.remove("is-neutral");
      const st = styleOf(ownerId);
      const isActiveHuman = ownerId === G.playerId;
      const ownerHuman = G.humanIds.indexOf(ownerId) !== -1;
      path.setAttribute("fill", isActiveHuman || ownerHuman ? st.playerFill : st.fill);
      path.dataset.owner = ownerId;
      path.classList.toggle("is-player", isActiveHuman);
      path.classList.toggle("is-player2", ownerHuman && !isActiveHuman);
      path.classList.toggle("is-selected", ownerId === ui.selectedId);
      path.classList.toggle("is-enemy", !!enemies[ownerId]);
      path.classList.toggle("is-hover", !!ui.hoverOwner && ui.hoverOwner === ownerId);
    }
  }

  function applyHoverClasses() {
    if (!els.gamePaths) return;
    for (let i = 0; i < els.gamePaths.length; i++) {
      const p = els.gamePaths[i];
      if (!p.dataset.owner) continue;
      p.classList.toggle("is-hover", !!ui.hoverOwner && p.dataset.owner === ui.hoverOwner);
    }
  }

  function pctX(def) { return (def._center[0] / MAP.width * 100).toFixed(2); }
  function pctY(def) { return (def._center[1] / MAP.height * 100).toFixed(2); }

  function renderPins() {
    if (!G || !els.mapPins) return;
    let html = "";
    let cityHtml = "", frontHtml = "";
    if (!G.spectating) {
      const pDef = BY_ID[G.playerId];
      const activePinLabel = inPvp() ? seatShort(G.playerId) : "YOU";
      html += '<div class="map-pin is-player" style="left:' + pctX(pDef) + '%;top:' + pctY(pDef) + '%"><span class="pin-label">' + esc(activePinLabel) + '</span><span class="pin-dot"></span></div>';
      if (inPvp()) {
        G.humanIds.forEach(function (hid) {
          if (hid === G.playerId) return;
          const hn = G.nations[hid];
          if (!hn || !hn.alive) return;
          const hDef = BY_ID[hid];
          html += '<div class="map-pin is-player2" style="left:' + pctX(hDef) + '%;top:' + pctY(hDef) + '%"><span class="pin-label">' + esc(seatShort(hid)) + '</span><span class="pin-dot"></span></div>';
        });
      }
      const sel = ui.selectedId && G.nations[ui.selectedId] && G.nations[ui.selectedId].alive ? ui.selectedId : null;
      if (sel) {
        const sDef = BY_ID[sel];
        html += '<div class="map-pin is-target" style="left:' + pctX(sDef) + '%;top:' + pctY(sDef) + '%"><span class="pin-label">' + esc(sDef.iso) + '</span><span class="pin-dot"></span></div>';
      }
      const war = E.getPlayerWar(G);
      if (war) {
        const eId = E.warEnemyId(war, G.playerId);
        const eDef = BY_ID[eId];
        html += '<div class="map-pin is-enemy" style="left:' + pctX(eDef) + '%;top:' + pctY(eDef) + '%"><span class="pin-label">WAR</span><span class="pin-dot"></span></div>';
        cityHtml = warCitiesHTML(war);
        const geom = getWarGeometry(war);
        const fp = warFrontPoint(war, geom);
        if (fp) {
          frontHtml = '<div class="front-marker" style="left:' + (fp.x / MAP.width * 100).toFixed(2) + '%;top:' + (fp.y / MAP.height * 100).toFixed(2) + '%"><span class="front-marker-tag">FRONT LINE</span></div>';
        }
      }
    }
    els.mapPins.innerHTML = cityHtml + html + frontHtml;

    if (els.warArcs) {
      let arcs = "";
      G.wars.forEach(function (w) {
        const a = BY_ID[w.attackerId]._center, b = BY_ID[w.defenderId]._center;
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const len = Math.hypot(dx, dy) || 1;
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const curve = Math.min(72, Math.max(16, len * 0.16));
        const nx = -dy / len, ny = dx / len;
        let cx = mx + nx * curve, cy = my + ny * curve;
        if (cy > my) { cx = mx - nx * curve; cy = my - ny * curve; }
        const activeInWar = w.attackerId === G.playerId || w.defenderId === G.playerId;
        arcs += '<path class="war-arc' + (activeInWar ? " is-player-war" : "") + '" d="M' + a[0].toFixed(1) + "," + a[1].toFixed(1) +
          " Q" + cx.toFixed(1) + "," + cy.toFixed(1) + " " + b[0].toFixed(1) + "," + b[1].toFixed(1) + '"/>';
      });
      els.warArcs.innerHTML = arcs;
    }
  }

  function tooltipHTMLForOwner(ownerId) {
    const n = G.nations[ownerId];
    const def = BY_ID[ownerId];
    const isPlayer = ownerId === G.playerId;
    const otherHuman = !isPlayer && G.humanIds.indexOf(ownerId) !== -1;
    const r = E.rel(G, G.playerId, ownerId);
    const war = E.findWar(G, G.playerId, ownerId);
    const otherWar = E.warAmong(G, ownerId);
    const spectating = !!G.spectating;
    let noteClass = "", note = "", fourthLabel = "Relations", fourthValue = fmtSigned(r);
    if (isPlayer) {
      note = "Your nation — click for the 2025 briefing.";
      fourthLabel = "Trade deals"; fourthValue = E.tradePartners(G, ownerId).length + " / " + RULES.tradeMaxPartners;
    } else if (otherHuman) {
      if (war) {
        noteClass = "war"; note = seatLabel(ownerId) + " is at war with you — open the War Room.";
      } else if (otherWar) {
        const otherId = otherWar.attackerId === ownerId ? otherWar.defenderId : otherWar.attackerId;
        note = seatLabel(ownerId) + " is at war with " + G.nations[otherId].name + " — click to View.";
      } else {
        noteClass = r >= 15 ? "pos" : r <= -15 ? "neg" : "";
        note = seatLabel(ownerId) + "'s nation — " + relationLabel(r) + " (" + fmtSigned(r) + ") — click to negotiate.";
      }
    } else if (spectating) {
      fourthLabel = "Status";
      if (otherWar) {
        const otherId = otherWar.attackerId === ownerId ? otherWar.defenderId : otherWar.attackerId;
        fourthValue = "At war";
        noteClass = "neg";
        note = "Fighting " + G.nations[otherId].name + " in the Upheaval.";
      } else {
        fourthValue = "At peace";
        note = "Watching from the sidelines — no active war.";
      }
    } else if (war) {
      noteClass = "war"; note = "AT WAR WITH YOU — open the War Room.";
    } else if (otherWar) {
      const otherId = otherWar.attackerId === ownerId ? otherWar.defenderId : otherWar.attackerId;
      note = "Currently at war with " + G.nations[otherId].name + " — click to View.";
    } else {
      noteClass = r >= 15 ? "pos" : r <= -15 ? "neg" : "";
      note = relationLabel(r) + " toward you (" + fmtSigned(r) + ") — click to negotiate.";
    }
    return '<div class="tt-head">' + isoChip(ownerId, "sm") +
      '<div><strong>' + esc(n.name) + "</strong><small>" + (isPlayer ? "Your nation" : otherHuman ? esc(seatLabel(ownerId)) + " · " + esc(n.leader) + " · " + esc(n.role) : esc(n.leader) + " · " + esc(n.role)) + "</small></div></div>" +
      '<div class="tt-grid">' +
      "<div><span>GDP</span><strong>" + fmtGDP(n.gdp) + "</strong></div>" +
      "<div><span>Military</span><strong>" + n.mil.toFixed(1) + "</strong></div>" +
      "<div><span>Stability</span><strong>" + Math.round(n.stability) + " / 100</strong></div>" +
      "<div><span>" + fourthLabel + "</span><strong>" + fourthValue + "</strong></div>" +
      "</div>" +
      '<div class="tt-note ' + noteClass + '">' + esc(note) + "</div>";
  }

  function tooltipHTMLForNeutral(mapId) {
    const poly = MAP.byMapId[mapId];
    const name = poly && poly.name ? poly.name : "Non-aligned territory";
    return '<div class="tt-head"><div><strong>' + esc(name) + "</strong><small>Not one of the 196 playable countries</small></div></div>" +
      '<div class="tt-note">Neutral territory stays outside this simulation.</div>';
  }

  function tooltipHTMLForFallen(def) {
    return '<div class="tt-head">' + isoChip(def.id, "sm") +
      '<div><strong>' + esc(def.name) + "</strong><small>Fallen state</small></div></div>" +
      '<div class="tt-note">This nation collapsed in turmoil and is no longer part of the simulation.</div>';
  }

  function showTooltip(html, e) {
    els.mapTooltip.innerHTML = html;
    els.mapTooltip.hidden = false;
    positionTooltip(e);
  }

  function positionTooltip(e) {
    const wrapRect = els.mapWrap.getBoundingClientRect();
    const tip = els.mapTooltip;
    const tw = tip.offsetWidth || 236, th = tip.offsetHeight || 130;
    let x = e.clientX - wrapRect.left + 16;
    let y = e.clientY - wrapRect.top + 14;
    if (x + tw > wrapRect.width - 8) x = e.clientX - wrapRect.left - tw - 16;
    if (y + th > wrapRect.height - 8) y = e.clientY - wrapRect.top - th - 12;
    x = Math.max(6, Math.min(wrapRect.width - tw - 6, x));
    y = Math.max(6, Math.min(wrapRect.height - th - 6, y));
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  }

  function clearMapHover() {
    ui.hoverOwner = null;
    ui.tooltipMapId = null;
    if (els.mapTooltip) els.mapTooltip.hidden = true;
    applyHoverClasses();
  }

  function onMapOver(e) {
    if (!G || ui.overlay || ui.modal) return;
    const path = e.target.closest ? e.target.closest(".country-path") : null;
    if (!path) return;
    const mapId = path.dataset.mapid;
    const def = DEF_BY_MAP[mapId];
    if (!def) {
      ui.hoverOwner = null;
      ui.tooltipMapId = mapId || "neutral";
      applyHoverClasses();
      showTooltip(tooltipHTMLForNeutral(mapId), e);
      return;
    }
    const ownerId = G.territory[def.m];
    const owner = ownerId ? G.nations[ownerId] : null;
    if (!ownerId || !owner || !owner.alive) {
      ui.hoverOwner = null;
      ui.tooltipMapId = mapId;
      applyHoverClasses();
      showTooltip(tooltipHTMLForFallen(def), e);
      return;
    }
    ui.hoverOwner = ownerId;
    ui.tooltipMapId = mapId;
    applyHoverClasses();
    showTooltip(tooltipHTMLForOwner(ownerId), e);
  }

  function onMapClick(e) {
    if (!G || G.spectating || ui.overlay || ui.modal) return;
    const path = e.target.closest ? e.target.closest(".country-path") : null;
    if (!path) return;
    const def = DEF_BY_MAP[path.dataset.mapid];
    if (!def) return;
    const ownerId = G.territory[def.m];
    clearMapHover();
    if (ownerId === G.playerId) openBriefing(G.playerId, true);
    else selectCountry(ownerId);
  }

  function bindMapEvents() {
    els.gameMap.addEventListener("mouseover", onMapOver);
    els.gameMap.addEventListener("mousemove", function (e) {
      if (ui.tooltipMapId) positionTooltip(e);
    });
    els.gameMap.addEventListener("mouseout", function (e) {
      const path = e.target.closest ? e.target.closest(".country-path") : null;
      if (!path) return;
      if (e.relatedTarget && path.contains(e.relatedTarget)) return;
      clearMapHover();
    });
    els.gameMap.addEventListener("mouseleave", clearMapHover);
    els.gameMap.addEventListener("click", onMapClick);
  }

  // ═══════════════════════════════════════════════════════════════════════
  //  FEED, TOASTS, BANNERS, PAUSE
  // ═══════════════════════════════════════════════════════════════════════
  function feedItemEl(ev, isNew) {
    const div = document.createElement("div");
    div.className = "feed-item kind-" + ev.kind + (isNew ? " is-new" : "");
    div.innerHTML = '<span class="feed-time">' + ev.year + '</span><span class="feed-ico">' + ico(FEED_ICON[ev.kind] || "globe") + "</span><p>" + esc(ev.text) + "</p>";
    return div;
  }

  function renderFeedList() {
    if (!els.feedList) return;
    els.feedList.innerHTML = "";
    ui.feed.forEach(function (ev) { els.feedList.appendChild(feedItemEl(ev, false)); });
    els.feedList.scrollTop = 0;
  }

  function pushFeedDom(ev) {
    if (!els.feedList) return;
    els.feedList.insertBefore(feedItemEl(ev, true), els.feedList.firstChild);
    while (els.feedList.children.length > 40) els.feedList.removeChild(els.feedList.lastElementChild);
    els.feedList.scrollTop = 0;
  }

  function showToast(message, tone, iconName) {
    if (ui.overlay || !els.toastStack) return;
    const t = document.createElement("div");
    const tn = tone || "info";
    t.className = "toast is-" + tn;
    t.innerHTML = ico(iconName || TOAST_ICON[tn] || "info") + "<span>" + esc(message) + "</span>";
    els.toastStack.appendChild(t);
    while (els.toastStack.children.length > 4) els.toastStack.removeChild(els.toastStack.firstElementChild);
    setTimeout(function () {
      t.classList.add("is-leaving");
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 320);
    }, 3800);
  }

  function showYearBanner(ev) {
    if (!ev.banner || !els.yearBanner) return;
    els.yearBanner.innerHTML = "<strong>" + esc(ev.bannerYear) + "</strong><span>" + esc(ev.bannerSub || "") + "</span>";
    els.yearBanner.classList.remove("is-visible");
    void els.yearBanner.offsetWidth;
    els.yearBanner.classList.add("is-visible");
    clearTimeout(ui.bannerTimer);
    ui.bannerTimer = setTimeout(function () { els.yearBanner.classList.remove("is-visible"); }, 2000);
  }

  function updatePauseOverlay() {
    if (!els.btnPause) return;
    const blocked = !!ui.overlay || !!ui.modal || !G || G.phase === "ended";
    els.btnPause.disabled = blocked;
    els.pauseOverlay.hidden = !(ui.paused && !blocked);
    if (els.pauseIconUse) els.pauseIconUse.setAttribute("href", ui.paused ? "#i-play" : "#i-pause");
    els.pauseLabel.textContent = ui.paused ? "Resume" : "Pause";
    els.btnPause.setAttribute("aria-label", ui.paused ? "Resume game" : "Pause game");
  }

  function togglePause() {
    if (!G || ui.screen !== "game" || ui.overlay || ui.modal || G.phase === "ended") return;
    ui.paused = !ui.paused;
    clearMapHover();
    updatePauseOverlay();
  }

  // ═══════════════════════════════════════════════════════════════════════
  //  SCREENS & THE DRAW
  // ═══════════════════════════════════════════════════════════════════════
  function showScreen(name) {
    ui.screen = name;
    els.app.dataset.screen = name;
    if (name !== "game") els.app.classList.remove("is-spectating");
    Object.keys(els.screens).forEach(function (key) {
      if (els.screens[key]) els.screens[key].classList.toggle("is-active", key === name);
    });
    window.scrollTo(0, 0);
  }

  function stopRolling() {
    clearInterval(ui.rollTimer); ui.rollTimer = 0;
    clearTimeout(ui.rollDoneTimer); ui.rollDoneTimer = 0;
  }

  function goHome() {
    stopRolling();
    hideOverlay();
    closeModal(true);
    G = null;
    ui.mode = "solo";
    ui.drafts = [];
    ui.seat = 0;
    ui.lastActiveId = null;
    ui.paused = false;
    ui.feed = [];
    ui.selectedId = null;
    ui.hoverOwner = null;
    ui.tooltipMapId = null;
    if (els.toastStack) els.toastStack.innerHTML = "";
    showScreen("title");
  }

  function updateAssignChrome() {
    const pvp = ui.mode === "pvp";
    if (els.assignStep) els.assignStep.textContent = pvp ? "PLAYER " + (ui.seat + 1) + " OF 2 · ASSIGNMENT" : "STEP 1 OF 2 · ASSIGNMENT";
    if (els.rollKicker) els.rollKicker.textContent = pvp ? "ASSIGNING PLAYER " + (ui.seat + 1) : "CONVENING THE GENERAL ASSEMBLY";
  }

  function beginSeatDraw(seat) {
    stopRolling();
    ui.seat = seat;
    const excludeId = seat === 1 && ui.drafts[0] ? ui.drafts[0].id : ui.lastDrawId;
    ui.drawnDef = E.drawCountry(Math.random, excludeId);
    ui.lastDrawId = ui.drawnDef.id;
    updateAssignChrome();
    els.rolling.hidden = false;
    els.reveal.hidden = true;
    els.reveal.innerHTML = "";
    const randomName = function () { return COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)].name; };
    els.rollName.textContent = randomName();
    ui.rollTimer = setInterval(function () { els.rollName.textContent = randomName(); }, 70);
    ui.rollDoneTimer = setTimeout(function () {
      clearInterval(ui.rollTimer); ui.rollTimer = 0;
      if (ui.screen !== "assign" || !ui.drawnDef) return;
      els.rolling.hidden = true;
      els.reveal.hidden = false;
      els.reveal.innerHTML = dossierHTML(ui.drawnDef, true);
    }, 1450);
  }

  function startDraw(mode) {
    stopRolling();
    hideOverlay();
    ui.modal = null;
    els.modalLayer.hidden = true;
    els.modalContent.innerHTML = "";
    if (els.toastStack) els.toastStack.innerHTML = "";
    ui.mode = mode === "pvp" ? "pvp" : "solo";
    ui.drafts = [];
    showScreen("assign");
    beginSeatDraw(0);
  }

  function dossierHTML(def, isAssign) {
    const rank = INITIAL_SCORE[def.id];
    const pvp = ui.mode === "pvp";
    const seatName = pvp ? "PLAYER " + (ui.seat + 1) : "";
    const topKicker = pvp ? seatName + " · MANDATE ASSIGNED · 2025" : "MANDATE ASSIGNED · 2025";
    const noteHTML = pvp
      ? '<p class="dossier-note"><strong>' + esc(seatName) + "'s nation.</strong> There is no redraw. Govern for ten years, then keep it alive through the Great Upheaval.</p>"
      : '<p class="dossier-note"><strong>This is your nation.</strong> There is no redraw. Govern for ten years, then keep it alive through the Great Upheaval.</p>';
    const officeLabel = pvp ? "Take Office · Player " + (ui.seat + 1) : "Take Office";
    return '<div class="dossier">' +
      '<div class="dossier-top"><span class="kicker">' + esc(topKicker) + '</span><span class="tag tag-gold">POWER #' + rank + " OF " + COUNTRIES.length + "</span></div>" +
      '<div class="dossier-head">' + isoChip(def.id, "xl") +
      '<div class="dossier-head-text"><h2>' + esc(def.name) + "</h2>" +
      '<div class="dossier-meta"><span>' + esc(def.gov) + '</span><span class="sep">/</span><span>Capital <strong>' + esc(E.countryCapital(def.id)) + '</strong></span><span class="sep">/</span><span><strong>' + esc(def.leader) + "</strong> · " + esc(def.role) + "</span></div></div></div>" +
      '<div class="dossier-stats">' +
      '<div class="dstat"><span>Population · 2025</span><strong>' + fmtPop(def.pop) + "</strong><small>UN estimate</small></div>" +
      '<div class="dstat"><span>GDP · 2025</span><strong>' + fmtGDP(def.gdp) + "</strong><small>nominal, IMF projection</small></div>" +
      '<div class="dstat"><span>GDP per capita</span><strong>' + fmtPerCapita(def.gdp, def.pop) + "</strong><small>nominal</small></div>" +
      '<div class="dstat"><span>Real GDP growth</span><strong>' + fmtGrowth(def.growth) + "</strong><small>2025 projection</small></div>" +
      '<div class="dstat"><span>Defence budget</span><strong>' + fmtGDP(def.def) + "</strong><small>2025 estimate</small></div>" +
      '<div class="dstat"><span>Active troops</span><strong>' + fmtTroops(def.troops) + "</strong><small>active personnel</small></div>" +
      '<div class="dstat"><span>Stability</span><strong>' + def.stability + " / 100</strong><small>" + stabilityWord(def.stability) + "</small></div>" +
      '<div class="dstat"><span>Starting power</span><strong>#' + rank + "</strong><small>of " + COUNTRIES.length + " nations</small></div>" +
      "</div>" +
      '<div class="dossier-body">' +
      '<div class="dossier-fact"><span>THE 2025 SITUATION</span><p>' + esc(def.fact) + "</p></div>" +
      '<div class="dossier-side">' +
      '<div class="dstat"><span>Region</span><strong>' + esc(def.region) + "</strong><small>" + esc(blocText(def.blocs)) + "</small></div>" +
      '<div class="dstat"><span>Starting treasury</span><strong>' + fmtGDP(def.gdp * RULES.startTreasuryPct) + "</strong><small>3% of GDP in reserve</small></div>" +
      "</div></div>" +
      '<div class="dossier-actions">' +
      noteHTML +
      '<button class="btn btn-primary btn-xl" data-action="take-office">' + ico("crown") + "<span>" + esc(officeLabel) + "</span>" + ico("arrow", "ico-end") + "</button>" +
      "</div></div>";
  }

  function resetGameUi() {
    ui.selectedId = null;
    ui.tab = "decisions";
    ui.paused = false;
    ui.feed = [];
    ui.prevStats = null;
    ui.resetScroll = true;
    ui.lastClock = "";
    ui.lastTension = -1;
    ui.lastWarSig = null;
    ui.hoverOwner = null;
    ui.tooltipMapId = null;
    ui.lastActiveId = G ? G.playerId : null;
    resetMapCamera();
  }

  function takeOffice() {
    if (!ui.drawnDef) return;
    if (ui.mode === "pvp" && ui.seat === 0) {
      ui.drafts = [ui.drawnDef];
      beginSeatDraw(1);
      return;
    }
    if (ui.mode === "pvp") {
      ui.drafts.push(ui.drawnDef);
      G = E.createGame(ui.drafts.map(function (d) { return d.id; }));
    } else {
      G = E.createGame(ui.drawnDef.id);
    }
    resetGameUi();
    els.feedList.innerHTML = "";
    els.toastStack.innerHTML = "";
    els.modalLayer.hidden = true;
    els.modalContent.innerHTML = "";
    els.yearBanner.classList.remove("is-visible");
    clearMapHover();
    showScreen("game");
    syncTabs();
    refreshUI();
    drainEvents();
    requestAnimationFrame(fitMapStage);
    setTimeout(function () { if (G) fitMapStage(); }, 80);
    if (inPvp()) {
      const aId = G.humanIds[0], bId = G.humanIds[1];
      showToast("Two-player mode: Player 1 leads " + G.nations[aId].name + " — Player 2 leads " + G.nations[bId].name + ".", "success", "crown");
    } else {
      showToast("You have taken office in " + G.nations[G.playerId].name + ".", "success", "crown");
    }
  }

  // ═══════════════════════════════════════════════════════════════════════
  //  MODALS
  // ═══════════════════════════════════════════════════════════════════════
  function openModal(html, type, wide) {
    clearMapHover();
    ui.modal = type || "generic";
    els.modalContent.innerHTML = html;
    els.modalContent.scrollTop = 0;
    els.modalShell.classList.toggle("is-wide", !!wide);
    els.modalShell.classList.toggle("is-locked", ui.modal === "dilemma");
    els.modalLayer.hidden = false;
    updatePauseOverlay();
  }

  function closeModal(force) {
    if (!ui.modal) return;
    if (ui.modal === "dilemma" && !force) return;
    ui.modal = null;
    els.modalShell.classList.remove("is-locked");
    els.modalLayer.hidden = true;
    els.modalContent.innerHTML = "";
    updatePauseOverlay();
  }

  function openHowTo() {
    const html = '<div class="modal-kicker">FIELD MANUAL · HOW TO PLAY</div>' +
      '<h2 class="modal-title">Ten years, then the storm.</h2>' +
      '<p class="modal-lede">You are the leader of one randomly assigned nation. Your goal is simple: be the last nation standing. The game ends only when your country is conquered or when you rule the world as its sole surviving power. In <b>2-Player Mode</b>, two players share the screen and each rules a different country — use the P1 / P2 buttons in the header to hand over control; the other 194 nations are AI. Open the <b>Capital</b> tab to choose your national capital city from the eligible candidates — while you have conquered fewer than 10 countries, the largest city of every country in your nation is a candidate, and once you have conquered 10 countries the top 10 largest cities in your nation become the candidates; the clock pauses while you decide, and every city has its own unique good and bad yearly effects plus relocation unrest.</p>' +
      '<div class="howto-grid">' +
      '<div class="howto-card"><span class="num">01 · THE LONG DECADE</span><h4>Govern for five minutes</h4><p>Every real second is about 12 days; one game year passes every <b>' + RULES.yearSeconds + ' seconds</b>, so ten years take <b>5:00</b>. Each year your economy grows, the treasury fills and you gain political capital (PC). At key moments a <b>Front Page</b> headline pauses the clock and asks you to make a call — every option has real consequences, and some consequences land years later. In peacetime each run shows 3 neutral dilemmas drawn from a 10-card deck (7 kept in reserve); war brings its own war-front dilemmas.</p></div>' +
      '<div class="howto-card"><span class="num">02 · MAKE LAWS</span><h4>Spend PC, shape the nation</h4><p>Open the <b>Laws</b> tab. Each of the ten laws can be enacted once and stays in force. Trade-offs are real: taxes refill the treasury but anger voters; conscription boosts the army but hurts approval.</p></div>' +
      '<div class="howto-card"><span class="num">03 · DIPLOMACY</span><h4>Trade, missions and unions</h4><p>Click any nation on the map or in <b>Standings</b>. A <b>Diplomatic Mission</b> adds +' + RULES.missionGain + ' relations. <b>Trade</b> needs relations ' + RULES.tradeRelMin + ' or better and adds +' + RULES.tradeGrowth + ' pp growth for both (max ' + RULES.tradeMaxPartners + '). <b>Union</b> needs relations ≥ ' + RULES.unionRelDecade + ' and at least ' + Math.round(RULES.unionPowerDecade * 100) + '% of their power. Real-world politics apply: sworn rivals never unite, and countries too far apart cannot merge.</p></div>' +
      '<div class="howto-card"><span class="num">04 · WAR</span><h4>One war at a time</h4><p>Declaring war costs ' + RULES.warCost + ' PC and ' + (RULES.warGdpPct * 100).toFixed(1) + '% of GDP. Win and you annex the enemy. Lose and your nation is destroyed. War is a slow grind: <b>Mobilize Reserves</b> swings the war +' + RULES.mobilizeSwing + ' points on a ' + RULES.mobilizeCooldown + '-second cooldown, or <b>Sue for Peace</b> for a truce. Wars respect real-world geography and alliances: allied blocs will not fight each other, and distant countries cannot project force. As a front moves the map zooms into the border, shades occupied land, draws the front line and plots every city — captured cities are marked CONQUERED or LOST, and the War Room lists them; war-time dilemmas can swing the front.</p></div>' +
      '<div class="howto-card"><span class="num">05 · THE GREAT UPHEAVAL</span><h4>Every border burns</h4><p>When the clock hits 0:00, all AI nations start wars and unions. The union threshold drops to relations ≥ ' + RULES.unionRelUpheaval + ' and ' + Math.round(RULES.unionPowerUpheaval * 100) + '% of their power. You gain +' + RULES.pcPerPulse + " PC each pulse. Accept incoming union offers to grow without fighting. In the final two, truces no longer hold and peace is impossible — only one nation walks away.</p></div>" +
      '<div class="howto-card"><span class="num">06 · VICTORY & DEFEAT</span><h4>Winner takes the world</h4><p>If your nation is annexed or your stability hits zero, you lose. After defeat you choose: <b>End Game</b> straight away, or enter <b>Spectator Mode</b> and watch the AI powers fight on to a single ruler. The game only ends when you are conquered or when you are the <b>sole surviving nation</b> — conquer or unite with every rival to win. The last three powers take the world podium, with you on top as champion.</p></div>' +
      "</div>" +
      '<div class="key-row"><span class="key"><kbd>SPACE</kbd> pause / resume</span><span class="key"><kbd>ESC</kbd> close dialog</span><span class="key"><kbd>CLICK MAP</kbd> select nation</span></div>' +
      '<div class="howto-foot"><span class="fine-print">Facts reflect 2025 estimates; future events are fictional. The clock only runs while the game screen is visible and unpaused.</span><button class="btn btn-primary" data-action="close-modal">Understood</button></div>';
    openModal(html, "howto", true);
  }

  function openBriefing(id, isSelf) {
    const def = BY_ID[id];
    if (!def) return;
    const n = G ? G.nations[id] : null;
    const membersNote = n && n.alive && n.members && n.members.length > 1
      ? '<div class="brief-members"><strong>In this game:</strong> ' + esc(n.name) + " is a union of " + n.members.length + " nations — " +
        esc(n.members.map(function (m) { return BY_ID[m] ? BY_ID[m].name : m; }).join(", ")) + ".</div>"
      : "";
    const html = '<div class="modal-kicker">2025 COUNTRY BRIEFING · BASELINE FACTS</div>' +
      '<div class="brief-head">' + isoChip(def.id, "xl") +
      '<div><h2>' + esc(def.name) + "</h2><p>" + esc(def.gov) + " · " + esc(def.region) + "</p></div></div>" +
      '<div class="brief-grid">' +
      '<div class="dstat"><span>Leader · 2025</span><strong style="font-size:13.5px">' + esc(def.leader) + "</strong><small>" + esc(def.role) + "</small></div>" +
      '<div class="dstat"><span>Population</span><strong>' + fmtPop(def.pop) + "</strong><small>" + fmtPop(def.pop) + " people</small></div>" +
      '<div class="dstat"><span>GDP · 2025</span><strong>' + fmtGDP(def.gdp) + "</strong><small>" + fmtPerCapita(def.gdp, def.pop) + " per capita</small></div>" +
      '<div class="dstat"><span>Real growth · 2025</span><strong>' + fmtGrowth(def.growth) + "</strong><small>IMF projection</small></div>" +
      '<div class="dstat"><span>Defence budget</span><strong>' + fmtGDP(def.def) + "</strong><small>2025 estimate</small></div>" +
      '<div class="dstat"><span>Active troops</span><strong>' + fmtTroops(def.troops) + "</strong><small>active personnel</small></div>" +
      '<div class="dstat"><span>Stability</span><strong>' + def.stability + " / 100</strong><small>" + stabilityWord(def.stability) + "</small></div>" +
      '<div class="dstat"><span>Blocs & partners</span><strong style="font-size:11px;white-space:normal">' + esc(blocText(def.blocs)) + "</strong><small>as of 2025</small></div>" +
      "</div>" +
      '<div class="brief-fact"><b>THE 2025 SITUATION</b>' + esc(def.fact) + "</div>" +
      membersNote +
      '<div class="howto-foot"><span class="fine-print">2025 estimates / projections: IMF WEO (Apr 2025), UN population data, SIPRI/IISS-style defence figures. Gameplay is fictional.</span><button class="btn btn-primary btn-sm" data-action="close-modal">' + (isSelf ? "Back to Governing" : "Close") + "</button></div>";
    openModal(html, "briefing", true);
  }

  function openCapitalPicker(preselectKey) {
    if (!G) return;
    const p = G.nations[G.playerId];
    const curCity = E.capitalCity(G, p.id) || { city: E.nationCapital(G, p.id), pop: 0, rank: 0, countryId: p.id };
    const war = !!E.getPlayerWar(G);
    const candidates = (p.capitalCandidates || []).filter(function (r) { return r.key !== p.capitalRegion; });
    candidates.sort(function (a, b) {
      if (preselectKey && a.key === preselectKey) return -1;
      if (preselectKey && b.key === preselectKey) return 1;
      return (b.pop || 0) - (a.pop || 0);
    });
    const rows = candidates.map(function (reg) {
      const chk = E.canSetCapital(G, reg.key);
      return '<div class="capital-option' + (preselectKey === reg.key ? " is-preselect" : "") + '">' +
        '<div class="capital-option-head">' +
        isoChip(reg.countryId || p.id, "sm") +
        '<div class="capital-option-main"><strong>' + esc(reg.city) + '</strong><span>' + esc(citySubtitle(reg)) + "</span></div>" +
        '<button class="btn btn-primary btn-sm" data-action="capital-confirm" data-id="' + esc(reg.key) + '" ' + (chk.ok ? "" : "disabled") + ' title="' + esc(chk.ok ? "Make " + reg.city + " the national capital" : chk.reason) + '">Choose</button>' +
        "</div>" +
        cityEffectsHtml(reg, "capital-option-effects") +
        cityOriginHtml(reg, p.id) +
        "</div>";
    }).join("");
    const html = '<div class="modal-kicker">CAPITAL DECISION · GAME PAUSED</div>' +
      '<h2 class="modal-title">Choose the capital city.</h2>' +
      '<p class="modal-lede">The clock is stopped while you decide. Current capital: <strong>' + esc(curCity.city) + "</strong> (" + esc(fmtCityPop(curCity.pop)) + " people). " + capitalRuleSentence(p) + " Moving the government is disruptive: <strong>−" + RULES.capitalMoveApprovalHit + " approval</strong> and <strong>−" + RULES.capitalMoveStabilityHit + " stability</strong> immediately. Every city has its own unique yearly benefits and drawbacks.</p>" +
      (war ? '<div class="admin-rules admin-warning">You are at war — you must be at peace before moving the capital.</div>' : "") +
      '<div class="capital-picker-list">' + (rows || '<div class="law-empty">No other eligible cities are available for the capital.</div>') + "</div>" +
      '<div class="howto-foot"><span class="fine-print">Choosing a city closes this panel and the clock resumes. Press ESC to keep the current capital.</span><button class="btn btn-ghost" data-action="close-modal">Cancel</button></div>';
    openModal(html, "capital-picker", true);
  }

  function openWarConfirm(tid) {
    if (!G) return;
    const t = G.nations[tid];
    const p = G.nations[G.playerId];
    if (!t || !t.alive) return;
    const chk = E.canWar(G, tid);
    if (!chk.ok) { showToast(chk.reason, "warn"); refreshUI(); return; }
    const pEff = p.mil * (1 + (p.stability - 50) * 0.002);
    const tEff = t.mil * 1.15 * (1 + (t.stability - 50) * 0.002);
    const ratio = pEff / Math.max(0.1, tEff);
    const badge = ratio >= 1.6 ? ["Decisive advantage", "good"] : ratio >= 1.15 ? ["Favourable", "good"] : ratio >= 0.85 ? ["Evenly matched", "mid"] : ratio >= 0.6 ? ["Risky", "bad"] : ["Desperate", "bad"];
    const html = '<div class="modal-kicker">DECLARATION OF WAR</div>' +
      '<h2 class="modal-title">Invade ' + esc(t.name) + "?</h2>" +
      '<p class="modal-lede">Once war begins, only total victory or national ruin ends it. You can swing the war with reserves — but the world is watching, and your target\'s friends will not forget.</p>' +
      '<div class="odds-row">' + isoChip(p.id, "sm") + '<span style="color:var(--dim)">vs</span>' + isoChip(t.id, "sm") +
      '<div class="odds-main"><strong>Your forces against ' + esc(t.name) + "</strong>Military index " + p.mil.toFixed(1) + " against " + t.mil.toFixed(1) + ". Defenders fight with a 15% edge.</div>" +
      '<span class="odds-badge ' + badge[1] + '">' + badge[0] + "</span></div>" +
      '<ul class="confirm-list">' +
      "<li><strong>Cost:</strong> " + RULES.warCost + " PC + " + fmtGDP(chk.costTreasury) + " from the treasury.</li>" +
      "<li><strong>If you win:</strong> you annex " + esc(t.name) + ", adding its GDP, population, territory and 60% of its military power.</li>" +
      "<li><strong>If you lose:</strong> " + esc(t.name) + " annexes you. Your nation is destroyed and the game ends.</li>" +
      "<li><strong>Domestic & world reaction:</strong> Approval −5, Stability −3, and relations with other powers fall (sharply with " + esc(t.name) + "\'s friends).</li>" +
      "</ul>" +
      '<div class="confirm-actions"><button class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button class="btn btn-danger" data-action="war-confirm" data-id="' + t.id + '">' + ico("swords") + " Declare War</button></div>";
    openModal(html, "war-confirm", false);
  }

  // ═══════════════════════════════════════════════════════════════════════
  //  FULL-SCREEN OVERLAYS
  // ═══════════════════════════════════════════════════════════════════════
  function hideOverlay() {
    ui.overlay = null;
    if (els.overlay) {
      els.overlay.hidden = true;
      els.overlay.innerHTML = "";
      els.overlay.className = "overlay-layer";
    }
    stopConfetti();
    updatePauseOverlay();
  }

  function showUpheavalOverlay() {
    if (!G || ui.overlay === "result") return;
    clearMapHover();
    clearTimeout(ui.bannerTimer);
    els.yearBanner.classList.remove("is-visible");
    ui.overlay = "upheaval";
    els.overlay.className = "overlay-layer";
    els.overlay.innerHTML = '<div class="upheaval-screen">' +
      '<div class="upheaval-sigil">' + ico("alert") + "</div>" +
      '<span class="upheaval-kicker">2035 · THE TEN-YEAR MANDATE HAS EXPIRED</span>' +
      '<h2 class="upheaval-title">THE GREAT<br><em>UPHEAVAL</em></h2>' +
      '<p class="upheaval-lede">Every border is now in play. Across the world, old allies are merging and old enemies are marching. From this moment, the fighting continues until only one nation is left standing.</p>' +
      '<div class="upheaval-rules">' +
      '<div><span class="ur-no">01 · WAR</span><strong>Armies move</strong><p>AI powers invade weaker neighbours. You can strike first — or mobilize reserves when someone attacks you.</p></div>' +
      '<div><span class="ur-no">02 · UNION</span><strong>Borders dissolve</strong><p>Nations merge by diplomacy and by force. Accept incoming union offers to grow without firing a shot.</p></div>' +
      '<div><span class="ur-no">03 · VICTORY</span><strong>One nation remains</strong><p>Lose your nation and you are out. Outlast every rival to rule the world alone — the last three powers take the podium, with you on top.</p></div>' +
      "</div>" +
      '<button class="btn btn-primary btn-xl" data-action="enter-storm">' + ico("bolt") + "<span>Enter the Storm</span>" + ico("arrow", "ico-end") + "</button>" +
      '<p class="upheaval-foot">The world holds <strong>' + G.aliveIds.length + "</strong> nations. <strong>One</strong> survivor will remain. +" + RULES.pcPerPulse + " PC per pulse.</p>" +
      "</div>";
    els.overlay.hidden = false;
    updatePauseOverlay();
  }

  function headlineForRank() {
    return ["WORLD PODIUM · SOLE SURVIVOR", "The world is <em>yours.</em>", "Your nation outlasted all " + (COUNTRIES.length - 1) + " rivals to stand alone as the sole surviving power on Earth. The last three — you and two fallen rivals — take the world podium, with you on top."];
  }

  function summaryStatsHTML(s, result) {
    const items = [
      ["Final GDP", fmtGDP(s.finalGdp)],
      ["GDP growth", (s.gdpGrowthPct >= 0 ? "+" : "") + Math.round(s.gdpGrowthPct).toLocaleString("en-US") + "%"],
      ["Military", s.finalMil.toFixed(1)],
      ["Nations absorbed", String(s.nationsAbsorbed)],
      ["Wars won", String(s.warsWon)],
      ["Laws passed", String(s.laws)]
    ];
    return '<div class="result-stats">' + items.map(function (it) {
      return '<div class="result-stat"><span>' + it[0] + "</span><strong>" + esc(it[1]) + "</strong></div>";
    }).join("") + "</div>";
  }

  function podiumColsHTML(result) {
    const podium = result.podium || [];
    const multi = (result.playerCount || 1) > 1;
    const order = [2, 0, 1].map(function (idx) { return { col: idx + 1, data: podium[idx] }; }).filter(function (x) { return x.data; });
    return order.map(function (x) {
      const p = x.data;
      const base = x.col === 1 ? "SOLE SURVIVOR" : x.col === 2 ? "RUNNER-UP" : "THIRD PLACE";
      const tag = p.isPlayer
        ? (multi ? esc(p.playerLabel || result.playerLabel || "Player") + " · WINNER" : "YOUR NATION")
        : (p.isHuman ? esc(p.playerLabel || "Player") + " · RIVAL" : "");
      return '<div class="podium-col p' + x.col + (p.isPlayer ? " is-player" : "") + '">' +
        '<div class="podium-card">' +
        '<span class="podium-medal">' + x.col + "</span>" +
        isoChip(p.id, "lg") +
        '<span class="podium-name">' + esc(p.name) + "</span>" +
        '<span class="podium-leader">' + esc(p.leader) + " · " + esc(p.role) + "</span>" +
        '<span class="podium-score">POWER ' + p.score.toLocaleString("en-US") + "</span>" +
        (tag ? '<span class="podium-you">' + tag + "</span>" : "") +
        "</div>" +
        '<div class="podium-base">' + base + "</div>" +
        "</div>";
    }).join("");
  }

  function otherPlayersHTML(result) {
    if (!result.otherPlayers || !result.otherPlayers.length) return "";
    return '<div class="result-section-label">Other player</div><div class="survivor-row">' + result.otherPlayers.map(function (p) {
      return '<span class="survivor">' + isoChip(p.id, "xs") + esc(p.label) + " · " + esc(p.name) + " <small>" + (p.alive ? "still standing" : "eliminated") + "</small></span>";
    }).join("") + "</div>";
  }

  function podiumHTML(result) {
    const head = headlineForRank(result.playerRank);
    const s = result.summary;
    const multi = (result.playerCount || 1) > 1;
    const label = result.playerLabel || "Player";
    const kicker = multi ? esc(label.toUpperCase()) + " · " + head[0] : head[0];
    const title = multi ? "The world has a <em>ruler.</em>" : head[1];
    const subText = multi
      ? (s.finalName + " outlasted all " + (COUNTRIES.length - 1) + " rivals to stand alone as the sole surviving power on Earth. The last three powers take the world podium, with " + label + " on top.")
      : head[2];
    return '<div class="result-wrap">' +
      '<span class="result-kicker">' + kicker + "</span>" +
      '<h2 class="result-title">' + title + "</h2>" +
      '<p class="result-sub">' + esc(subText) + " " + (multi ? esc(label) : "You") + " ruled as <strong>" + esc(s.leader) + "</strong> of <strong>" + esc(s.finalName) + "</strong> for " + esc(s.yearsRuled) + ".</p>" +
      '<div class="podium">' + podiumColsHTML(result) + "</div>" +
      summaryStatsHTML(s, result) +
      otherPlayersHTML(result) +
      '<div class="result-actions"><button class="btn btn-primary btn-xl" data-action="play-again">' + ico("shuffle") + "<span>" + (multi ? "Play Again" : "Draw Again") + "</span>" + ico("arrow", "ico-end") + '</button><button class="btn btn-ghost btn-xl" data-action="title">Title Screen</button></div>' +
      "</div>";
  }

  function spectatorHTML(result) {
    const podium = result.podium || [];
    const champion = podium[0];
    if (!champion) return defeatHTML(result);
    const multi = (result.playerCount || 1) > 1;
    const subEnd = multi
      ? "Both player nations fell, but the simulation ran to its final survivor — this is how the world ended."
      : "Your nation fell, but the simulation ran to its final survivor — this is how the world ended.";
    return '<div class="result-wrap">' +
      '<span class="result-kicker">SPECTATOR FINALE · SOLE SURVIVOR</span>' +
      '<h2 class="result-title">A new world <em>order.</em></h2>' +
      '<p class="result-sub"><strong>' + esc(champion.name) + "</strong> conquered the world while you watched. " + subEnd + "</p>" +
      '<div class="podium">' + podiumColsHTML(result) + "</div>" +
      '<div class="result-stats">' +
      '<div class="result-stat"><span>World ruler</span><strong>' + esc(champion.name) + "</strong></div>" +
      '<div class="result-stat"><span>Power score</span><strong>' + champion.score.toLocaleString("en-US") + "</strong></div>" +
      '<div class="result-stat"><span>Final GDP</span><strong>' + fmtGDP(champion.gdp) + "</strong></div>" +
      '<div class="result-stat"><span>Military</span><strong>' + champion.mil.toFixed(1) + "</strong></div>" +
      '<div class="result-stat"><span>Nations absorbed</span><strong>' + String(champion.members.length - 1) + "</strong></div>" +
      '<div class="result-stat"><span>World population</span><strong>' + fmtPop(champion.pop) + "</strong></div>" +
      "</div>" +
      '<div class="result-actions"><button class="btn btn-primary btn-xl" data-action="play-again">' + ico("shuffle") + "<span>" + (multi ? "Play Again" : "Draw Again") + "</span>" + ico("arrow", "ico-end") + '</button><button class="btn btn-ghost btn-xl" data-action="title">Title Screen</button></div>' +
      "</div>";
  }

  function defeatChoiceHTML(result) {
    const s = result.summary;
    const multi = (result.playerCount || 1) > 1;
    const label = result.playerLabel || "Player";
    const banner = multi ? "ALL PLAYER NATIONS HAVE FALLEN" : "YOUR NATION HAS FALLEN";
    const sub = multi
      ? esc(result.reason) + " " + esc(label) + " ruled as <strong>" + esc(s.leader) + "</strong> of <strong>" + esc(s.finalName) + "</strong> for " + esc(s.yearsRuled) + ". The game is over for the players — now choose how to close the book."
      : esc(result.reason) + " You ruled as <strong>" + esc(s.leader) + "</strong> of <strong>" + esc(s.finalName) + "</strong> for " + esc(s.yearsRuled) + ". The game is over for you — now choose how to close the book.";
    return '<div class="result-wrap">' +
      '<span class="defeat-banner">' + ico("alert") + " " + banner + "</span>" +
      '<h2 class="result-title">The mandate <em>ends here.</em></h2>' +
      '<p class="result-sub">' + sub + "</p>" +
      summaryStatsHTML(s, result) +
      otherPlayersHTML(result) +
      '<div class="result-section-label">What happens next?</div>' +
      '<div class="choice-grid">' +
      '<button class="choice-card is-end" data-action="defeat-end"><span class="choice-no">OPTION 1</span><strong>End Game</strong><p>Stop here and view the final defeat summary. ' + (multi ? "The simulation ends with the players' fall." : "The simulation ends with your nation.") + "</p></button>" +
      '<button class="choice-card is-spectate" data-action="spectate"><span class="choice-no">OPTION 2</span><strong>Spectator Mode</strong><p>Let the countries fight on to the end and watch from the sidelines until one nation rules the world.</p></button>' +
      "</div></div>";
  }

  function defeatHTML(result) {
    const s = result.summary;
    const multi = (result.playerCount || 1) > 1;
    const label = result.playerLabel || "Player";
    const survivors = (result.survivors || []).map(function (p) {
      return '<span class="survivor">' + isoChip(p.id, "xs") + esc(p.name) + " <small>#" + p.score.toLocaleString("en-US") + "</small></span>";
    }).join("");
    const banner = multi ? "THE GAME IS OVER" : "YOUR NATION HAS FALLEN";
    const sub = multi
      ? esc(result.reason) + " " + esc(label) + " ruled as <strong>" + esc(s.leader) + "</strong> of <strong>" + esc(s.finalName) + "</strong> for " + esc(s.yearsRuled) + ". The world moves on without the players."
      : esc(result.reason) + " You ruled as <strong>" + esc(s.leader) + "</strong> of <strong>" + esc(s.finalName) + "</strong> for " + esc(s.yearsRuled) + ". The world moves on without you.";
    return '<div class="result-wrap">' +
      '<span class="defeat-banner">' + ico("alert") + " " + banner + "</span>" +
      '<h2 class="result-title">The mandate <em>ends here.</em></h2>' +
      '<p class="result-sub">' + sub + "</p>" +
      summaryStatsHTML(s, result) +
      otherPlayersHTML(result) +
      (survivors ? '<div class="result-section-label">Powers still standing</div><div class="survivor-row">' + survivors + "</div>" : "") +
      '<div class="result-actions"><button class="btn btn-primary btn-xl" data-action="play-again">' + ico("shuffle") + "<span>" + (multi ? "Play Again" : "Draw Again") + "</span>" + ico("arrow", "ico-end") + '</button><button class="btn btn-ghost btn-xl" data-action="title">Title Screen</button></div>' +
      "</div>";
  }

  function showResultOverlay(result) {
    if (!result) return;
    clearMapHover();
    stopConfetti();
    clearTimeout(ui.bannerTimer);
    els.yearBanner.classList.remove("is-visible");
    ui.overlay = "result";
    ui.paused = false;
    const victory = result.outcome === "victory";
    const spectating = result.outcome === "spectator";
    let cls = "overlay-layer", html;
    if (victory) { cls += " is-podium"; html = podiumHTML(result); }
    else if (spectating) { cls += " is-spectator"; html = spectatorHTML(result); }
    else { cls += " is-defeat"; html = result.canSpectate === false ? defeatHTML(result) : defeatChoiceHTML(result); }
    els.overlay.className = cls;
    els.overlay.innerHTML = html;
    els.overlay.hidden = false;
    els.overlay.scrollTop = 0;
    updatePauseOverlay();
    if (victory) startConfetti();
  }

  // confetti
  let confettiRaf = 0, confettiParts = [], confettiEnd = 0;
  const CONFETTI_COLORS = ["#f0b45c", "#ffd28a", "#57d6c2", "#ffffff", "#ff8178", "#67aefc"];
  function stopConfetti() {
    cancelAnimationFrame(confettiRaf); confettiRaf = 0; confettiParts = [];
    if (els.confetti) {
      els.confetti.hidden = true;
      const ctx = els.confetti.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, els.confetti.width, els.confetti.height);
    }
  }
  function startConfetti() {
    if (!els.confetti || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = els.confetti;
    const w = window.innerWidth, h = window.innerHeight;
    canvas.width = w; canvas.height = h; canvas.hidden = false;
    confettiParts = [];
    for (let i = 0; i < 170; i++) {
      confettiParts.push({
        x: Math.random() * w, y: -30 - Math.random() * h * 0.9,
        w: 5 + Math.random() * 7, h: 8 + Math.random() * 9,
        vx: -0.7 + Math.random() * 1.4, vy: 1.6 + Math.random() * 2.8,
        rot: Math.random() * Math.PI, vr: -0.12 + Math.random() * 0.24,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        sway: Math.random() * Math.PI * 2
      });
    }
    confettiEnd = performance.now() + 5600;
    cancelAnimationFrame(confettiRaf);
    confettiRaf = requestAnimationFrame(stepConfetti);
  }
  function stepConfetti(now) {
    if (ui.overlay !== "result" || now > confettiEnd || !els.confetti) { stopConfetti(); return; }
    const ctx = els.confetti.getContext("2d");
    const w = els.confetti.width, h = els.confetti.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < confettiParts.length; i++) {
      const p = confettiParts[i];
      p.x += p.vx + Math.sin((now / 420) + p.sway) * 0.9;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.9;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    confettiRaf = requestAnimationFrame(stepConfetti);
  }

  // ═══════════════════════════════════════════════════════════════════════
  //  GAME RENDERING
  // ═══════════════════════════════════════════════════════════════════════
  function rankOf(id) {
    const sorted = G.aliveIds.slice().sort(function (a, b) { return E.powerOf(G.nations[b]) - E.powerOf(G.nations[a]); });
    return sorted.indexOf(id) + 1;
  }

  function syncTabs() {
    els.tabs.forEach(function (btn) {
      const active = btn.dataset.tab === ui.tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (els.standingsCount) els.standingsCount.textContent = G ? G.aliveIds.length : COUNTRIES.length;
  }

  function renderHudSeats() {
    if (!els.hudSeats) return;
    if (!G || !inPvp() || G.spectating) {
      els.hudSeats.hidden = true;
      els.hudSeats.innerHTML = "";
      return;
    }
    els.hudSeats.hidden = false;
    els.hudSeats.innerHTML = G.humanIds.map(function (hid) {
      const n = G.nations[hid];
      const alive = !!(n && n.alive);
      const active = hid === G.playerId;
      const title = seatLabel(hid) + " — " + (alive ? n.name : "eliminated") + (active ? " (current)" : " (click to switch)");
      return '<button class="hud-seat' + (active ? " is-active" : "") + (alive ? "" : " is-fallen") + '" data-action="switch-player" data-id="' + hid + '" ' + (!alive || active ? "disabled" : "") + ' title="' + esc(title) + '">' +
        '<span class="hs-label">' + esc(seatShort(hid)) + '</span><span class="hs-name">' + esc(alive ? n.name : "Fallen") + "</span></button>";
    }).join("");
  }

  function renderHud() {
    const g = G;
    const spectating = !!g.spectating;
    const decade = g.phase === "decade";
    els.hud.classList.toggle("is-upheaval", !decade && !spectating);
    els.hud.classList.toggle("is-spectating", spectating);
    els.phaseLabel.textContent = spectating ? "SPECTATOR MODE" : decade ? "THE LONG DECADE" : "THE GREAT UPHEAVAL";
    els.yearLabel.textContent = spectating ? "2035 · THE WORLD FIGHTS ON" : decade
      ? (2025 + g.year) + " · YEAR " + Math.min(10, g.year + 1) + " OF 10"
      : "2035 · EVERY BORDER IN PLAY";
    els.clockLabel.textContent = decade ? "UPHEAVAL IN" : "NATIONS LEFT · TARGET 1";
    els.hudClock.classList.toggle("is-danger", !decade && !spectating);
    els.tlFill.classList.toggle("is-upheaval", !decade && !spectating);
    els.tlFill.classList.toggle("is-spectating", spectating);
    els.hudNation.textContent = spectating ? "World Watch" : (inPvp() ? seatShort(g.playerId) + " · " : "") + g.nations[g.playerId].name;
    els.tlFill.style.width = decade ? (clamp(g.elapsed / RULES.decadeSeconds, 0, 1) * 100).toFixed(2) + "%" : "100%";
    if (els.legendP2) els.legendP2.hidden = !inPvp() || spectating;
    renderHudSeats();
    ui.lastClock = "";
    ui.lastTension = -1;
  }

  function updateLiveDom() {
    if (!G) return;
    const g = G;
    const decade = g.phase === "decade";
    const frac = decade ? clamp(g.elapsed / RULES.decadeSeconds, 0, 1) : 1;
    els.tlFill.style.width = (frac * 100).toFixed(2) + "%";
    const clockStr = decade ? fmtClock(RULES.decadeSeconds - g.elapsed) : String(g.aliveIds.length);
    if (ui.lastClock !== clockStr) { ui.lastClock = clockStr; els.clockValue.textContent = clockStr; }
    const tPct = Math.round(g.tension);
    if (ui.lastTension !== tPct) {
      ui.lastTension = tPct;
      els.tensionValue.textContent = tPct + "%";
      els.tensionFill.style.width = tPct + "%";
      els.tensionFill.classList.toggle("is-hot", tPct >= 75);
    }
    updateWarOverlays();
  }

  function updateMapHint() {
    if (!G || !els.mapHint) return;
    if (G.spectating) {
      els.mapHint.classList.remove("is-selected");
      els.mapHint.innerHTML = ico("globe") + "<span>Spectator mode — hover any nation to inspect it as the map redraws in real time</span>";
      return;
    }
    const sel = ui.selectedId && G.nations[ui.selectedId] && G.nations[ui.selectedId].alive ? ui.selectedId : null;
    els.mapHint.classList.toggle("is-selected", !!sel);
    let text;
    if (sel) text = "Selected: " + G.nations[sel].name + " — click another nation to switch";
    else if (G.phase === "upheaval") text = "Click a nation to unite or strike — the map is redrawing in real time";
    else text = "Click any nation to open diplomatic channels";
    els.mapHint.innerHTML = ico(sel ? "target" : "info") + "<span>" + esc(text) + "</span>";
  }

  function panelStatClass(key, value) {
    const prev = ui.prevStats;
    let cls = "stat";
    if (prev && prev[key] != null) {
      const d = value - prev[key];
      if (Math.abs(d) > 1e-9) cls += d > 0 ? " is-flash-up" : " is-flash-down";
    }
    return cls;
  }

  function renderSpectatorNation() {
    const g = G;
    const deadDef = BY_ID[g.playerId];
    const alive = g.aliveIds.map(function (id) { return g.nations[id]; }).sort(function (a, b) { return E.powerOf(b) - E.powerOf(a); });
    const top = alive[0];
    let topHtml = "";
    if (top) {
      const topSub = "Led by " + top.leader + " · " + top.members.length + " nation" + (top.members.length === 1 ? "" : "s");
      topHtml = '<div class="side-section-head"><h3>Strongest power</h3><span>' + alive.length + " left</span></div>" +
        '<div class="spectator-top">' + isoChip(top.id, "sm") +
        "<div><strong>" + esc(top.name) + "</strong><small>" + esc(topSub) + '</small></div><span class="spectator-score">' + Math.round(E.powerOf(top)).toLocaleString("en-US") + "</span></div>";
    }
    const multi = g.humanIds.length > 1;
    const reason = g.fallenReason || (g.result && g.result.reason) || (multi ? "The player nations have fallen." : "Your nation has fallen.");
    els.nationPanel.innerHTML =
      '<div class="spectator-panel-banner"><span class="live-dot"></span><span class="tag tag-teal">SPECTATOR MODE</span></div>' +
      '<div class="nation-head">' + isoChip(deadDef.id, "lg") +
      '<div class="nation-head-text"><span class="kicker">' + (multi ? "PLAYER NATIONS ELIMINATED" : "YOUR FALLEN NATION") + '</span><h2 class="nation-name">' + esc(g.fallenName || deadDef.name) + '</h2><p class="nation-gov">' + (multi ? "Both players eliminated" : "Eliminated") + "</p></div></div>" +
      '<div class="law-empty" style="text-align:left">' + esc(reason) + "<br><br>" + (multi ? "The players are out of the game." : "You are out of the game.") + " The surviving powers now fight on their own until one nation rules the world.</div>" +
      '<div class="pact-grid"><div class="pact"><span>Nations left</span><strong>' + alive.length + '</strong></div><div class="pact"><span>Wars raging</span><strong>' + g.wars.length + "</strong></div></div>" +
      topHtml +
      '<div class="nation-foot"><button class="btn btn-ghost btn-sm" data-action="howto">' + ico("info") + " How to Play</button></div>";
    ui.prevStats = null;
  }

  function renderNationPanel() {
    const g = G;
    if (g.spectating) { renderSpectatorNation(); return; }
    const p = g.nations[g.playerId];
    const def = BY_ID[p.id];
    const rank = rankOf(p.id);
    const prog = E.forecastGrowth(g, p);
    const rate = E.pcRate(g);
    const war = E.getPlayerWar(g);
    const tradeCount = E.tradePartners(g, p.id).length;
    const capCity = E.capitalCity(g, p.id);

    let tags = '<span class="tag tag-gold">POWER #' + rank + " OF " + g.aliveIds.length + "</span>";
    if (p.members.length > 1) tags += '<span class="tag tag-gold">UNION OF ' + p.members.length + "</span>";
    if (war) tags += '<span class="tag tag-red">AT WAR</span>';
    if (p.members.length === 1 && p.isUnion) tags += '<span class="tag tag-gold">UNION</span>';

    let lawChips = "";
    if (g.laws.length) {
      lawChips = g.laws.map(function (id) {
        const law = LAW_BY_ID[id];
        return '<div class="law-chip" title="' + esc(law.effects.join(" · ")) + '">' + ico(law.icon) + "<span>" + esc(law.title) + "</span><em>IN FORCE</em></div>";
      }).join("");
    } else {
      lawChips = '<div class="law-empty">No legislation yet. Open the <strong>Laws</strong> tab to spend political capital and reshape your nation.</div>';
    }

    const pcCls = panelStatClass("pc", g.pc) + " is-pc";
    els.nationPanel.innerHTML =
      '<div class="nation-head">' + isoChip(p.id, "lg") +
      '<div class="nation-head-text"><span class="kicker">' + (inPvp() ? esc(seatLabel(p.id).toUpperCase()) + " · " : "") + "YOUR NATION · #" + rank + " POWER</span>" +
      '<h2 class="nation-name">' + esc(p.name) + "</h2>" +
      '<p class="nation-gov">' + esc(def.gov) + "</p></div></div>" +
      '<div class="nation-tags">' + tags + "</div>" +
      '<div class="leader-row"><span class="leader-label">LEADER</span><strong>' + esc(p.leader) + '</strong><span class="leader-role">' + esc(def.role) + "</span></div>" +
      '<div class="leader-row"><span class="leader-label">CAPITAL</span><strong>' + esc(E.nationCapital(g, p.id)) + '</strong><span class="leader-role">' + esc(capCity ? fmtCityPop(capCity.pop) + " people" : "") + "</span></div>" +
      '<div class="stat-grid">' +
      '<div class="' + panelStatClass("gdp", p.gdp) + '" data-stat="gdp"><span class="stat-label">GDP</span><span class="stat-value">' + fmtGDP(p.gdp) + '</span><span class="stat-sub ' + (prog >= 0 ? "up" : "down") + '">' + fmtGrowth(prog) + " / yr</span></div>" +
      '<div class="' + panelStatClass("treasury", p.treasury) + '" data-stat="treasury"><span class="stat-label">Treasury</span><span class="stat-value">' + fmtGDP(p.treasury) + '</span><span class="stat-sub">+' + fmtGDP(p.gdp * RULES.treasuryRate) + " / yr</span></div>" +
      '<div class="' + panelStatClass("mil", p.mil) + '" data-stat="mil"><span class="stat-label">Military power</span><span class="stat-value">' + p.mil.toFixed(1) + '</span><span class="stat-sub">' + fmtTroops(p.troops) + " active</span></div>" +
      '<div class="' + pcCls + '" data-stat="pc"><span class="stat-label">Pol. capital</span><span class="stat-value">' + Math.floor(g.pc) + '<small>/ 100</small></span><span class="stat-sub gold">+' + rate.amount + " / " + rate.unit + "</span></div>" +
      '<div class="' + panelStatClass("stability", p.stability) + '" data-stat="stability"><span class="stat-label">Stability</span><span class="stat-value">' + Math.round(p.stability) + '<small>/ 100</small></span><div class="stat-bar"><i class="' + barTone(p.stability) + '" style="width:' + clamp(p.stability, 0, 100).toFixed(1) + '%"></i></div><span class="stat-sub">' + stabilityWord(p.stability) + "</span></div>" +
      '<div class="' + panelStatClass("approval", p.approval) + '" data-stat="approval"><span class="stat-label">Approval</span><span class="stat-value">' + Math.round(p.approval) + '<small>%</small></span><div class="stat-bar"><i class="' + barTone(p.approval) + '" style="width:' + clamp(p.approval, 0, 100).toFixed(1) + '%"></i></div><span class="stat-sub">' + approvalWord(p.approval) + "</span></div>" +
      "</div>" +
      '<div class="side-section-head"><h3>Active laws</h3><span>' + g.laws.length + " / " + DATA.laws.length + "</span></div>" +
      '<div class="law-chips">' + lawChips + "</div>" +
      '<div class="pact-grid">' +
      '<div class="pact"><span>Trade deals</span><strong>' + tradeCount + " / " + RULES.tradeMaxPartners + "</strong></div>" +
      '<div class="pact"><span>Union members</span><strong>' + p.members.length + "</strong></div>" +
      "</div>" +
      '<div class="nation-foot"><button class="btn btn-ghost btn-sm" data-action="brief-self">' + ico("doc") + " 2025 Country Briefing</button></div>";

    ui.prevStats = { gdp: p.gdp, treasury: p.treasury, mil: p.mil, approval: p.approval, stability: p.stability, pc: g.pc };
  }

  function renderSpectatorWatch() {
    const g = G;
    const list = g.aliveIds.map(function (id) { return g.nations[id]; }).sort(function (a, b) { return E.powerOf(b) - E.powerOf(a); });
    let h = '<div class="choose-intro"><span class="big-ico">' + ico("globe") + "</span>" +
      "<h3>World Watch</h3><p>You are out of the game. " + list.length + " power" + (list.length === 1 ? "" : "s") +
      " remain; wars and unions continue until one nation stands alone.</p></div>" +
      '<div class="pick-label">Surviving powers · ' + list.length + ' left</div><div class="quick-list">';
    list.slice(0, 30).forEach(function (n, i) {
      const w = E.warAmong(g, n.id);
      let sub;
      if (w) {
        const otherId = w.attackerId === n.id ? w.defenderId : w.attackerId;
        sub = "At war with " + g.nations[otherId].name;
      } else {
        sub = "Led by " + n.leader + " · GDP " + fmtGDP(n.gdp) + " · military " + n.mil.toFixed(1);
      }
      h += '<div class="quick-row spectator-row">' + isoChip(n.id, "sm") +
        '<span class="quick-main"><strong>' + esc(n.name) + "</strong><small>" + esc(sub) + "</small></span>" +
        '<span class="quick-rel">#' + (i + 1) + "</span></div>";
    });
    h += "</div>";
    if (list.length > 30) {
      h += '<p class="fine-print" style="margin-top:9px">Showing the 30 strongest of ' + list.length + ' surviving powers. The rest appear on the map and in the situation room.</p>';
    }
    return h;
  }

  function renderTabs(keepScroll) {
    const scroller = els.tabContent;
    const prev = keepScroll ? scroller.scrollTop : 0;
    let html;
    if (G && G.spectating) html = renderSpectatorWatch();
    else if (ui.tab === "laws") html = renderLaws();
    else if (ui.tab === "standings") html = renderStandings();
    else if (ui.tab === "capital") html = renderCapitalTab();
    else html = renderDecisions();
    scroller.innerHTML = html;
    scroller.scrollTop = keepScroll ? Math.min(prev, Math.max(0, scroller.scrollHeight - scroller.clientHeight)) : 0;
  }

  // ── Decisions tab ──────────────────────────────────────────────────────
  function renderDecisions() {
    const g = G;
    const p = g.nations[g.playerId];
    let h = "";
    if (g.offer) h += offerHTML(g.offer);
    const war = E.getPlayerWar(g);
    if (war) h += warRoomHTML(war);
    const tid = ui.selectedId;
    if (tid && tid !== p.id && g.nations[tid] && g.nations[tid].alive) h += targetHTML(tid);
    else h += chooseHTML();
    return h;
  }

  function offerHTML(offer) {
    const g = G;
    const c = g.nations[offer.fromId];
    if (!c || !c.alive) return "";
    const left = Math.max(0, offer.expiresPulse - g.pulses);
    const atWar = !!E.getPlayerWar(g);
    const pcOk = g.pc >= RULES.offerCost;
    const disabled = atWar || !pcOk;
    let why = "";
    if (atWar) why = "Unavailable while you are at war.";
    else if (!pcOk) why = "You need " + RULES.offerCost + " PC to finalise the union.";
    return '<div class="offer-card">' +
      '<div class="offer-head">' + ico("link") + " UNION OFFER <span class=\"offer-expire\">expires in " + left + " pulse" + (left === 1 ? "" : "s") + "</span></div>" +
      '<div class="offer-title">' + isoChip(c.id, "sm") + "<strong>" + esc(c.name) + " wants to join you</strong></div>" +
      "<p>Their parliament has voted to seek union. Accept and you remain leader — their GDP, military, territory and people become yours.</p>" +
      '<div class="offer-actions">' +
      '<button class="btn btn-primary btn-sm" data-action="accept-offer" ' + (disabled ? "disabled" : "") + ">" + ico("check") + " Accept · " + RULES.offerCost + " PC</button>" +
      '<button class="btn btn-ghost btn-sm" data-action="decline-offer">Decline</button></div>' +
      (why ? '<p style="margin-top:7px;color:#ffb08a;font-size:10.5px">' + esc(why) + "</p>" : "") +
      "</div>";
  }

  function warRoomHTML(war) {
    const g = G;
    const p = g.nations[g.playerId];
    const enemyId = E.warEnemyId(war, p.id);
    const enemy = g.nations[enemyId];
    const adv = Math.round(E.warAdv(war, p.id));
    const enemyAdv = 100 - adv;
    const front = E.warFront(g, war);
    const isAttacker = E.warSideFor(war, p.id) === "attacker";
    const role = isAttacker
      ? "You are attacking " + esc(enemy.name) + ". Win to annex them; lose and your nation falls."
      : esc(enemy.name) + " attacked you. Hold out, then repel the invader and annex them.";
    const status = adv >= 85 ? "Breakthrough — victory is within reach."
      : adv >= 65 ? "Advancing — keep up the pressure."
      : adv >= 45 ? "Stalemate — reserves could tip the balance."
      : adv >= 20 ? "Losing ground — mobilize or seek peace."
      : "Collapse is near — mobilize now.";
    const mob = E.canMobilize(g);
    const cf = E.canCeasefire(g);
    const mobSub = mob.ok ? "+" + RULES.mobilizeSwing + " pts · " + RULES.mobilizeCost + " PC"
      : mob.remaining > 0.05 ? "Ready in " + Math.ceil(mob.remaining) + "s"
      : (mob.reason || "Unavailable");
    const youPush = front ? (isAttacker ? front.attackerPushPct : front.defenderPushPct) : 0;
    const theirPush = front ? (isAttacker ? front.defenderPushPct : front.attackerPushPct) : 0;
    const yourCaptured = front ? (isAttacker ? front.attackerCaptured : front.defenderCaptured) : [];
    const theirCaptured = front ? (isAttacker ? front.defenderCaptured : front.attackerCaptured) : [];
    const cityChips = function (list) {
      return list.map(function (c) { return '<span class="wr-city">' + esc(c.city) + "</span>"; }).join("");
    };
    const lostCities = theirCaptured;
    const rows = [];
    if (yourCaptured.length) {
      rows.push('<div class="wr-conquest-row"><span class="wr-conq-tag you">You captured</span><span class="wr-cities">' + cityChips(yourCaptured) + "</span></div>");
    } else if (adv >= 50) {
      rows.push('<div class="wr-conquest-row"><span class="wr-conq-tag">You</span><span class="wr-conq-none">' + (youPush > 0 ? "Pushing — no city taken yet" : "No lands captured yet") + "</span></div>");
    }
    if (lostCities.length) {
      rows.push('<div class="wr-conquest-row"><span class="wr-conq-tag enemy">You lost</span><span class="wr-cities is-lost">' + cityChips(lostCities) + "</span></div>");
    } else if (adv < 50) {
      rows.push('<div class="wr-conquest-row"><span class="wr-conq-tag">You</span><span class="wr-conq-none">Losing ground — no city lost yet</span></div>');
    }
    if (!rows.length) rows.push('<div class="wr-conquest-row"><span class="wr-conq-tag">You</span><span class="wr-conq-none">No lands captured yet</span></div>');
    const conquestHTML = '<div class="wr-conquest"><div class="wr-conquest-title">CONQUERED LANDS <span>· shaded on the map</span></div>' + rows.join("") + "</div>";
    return '<div class="war-room">' +
      '<div class="wr-head">' + ico("alert") + ' WAR ROOM <span class="wr-vs">' + isoChip(enemy.id, "xs") + " vs " + esc(enemy.name) + "</span></div>" +
      '<div class="wr-role">' + role + "</div>" +
      '<div class="wr-front">' +
      '<div class="wr-front-labels">' +
      '<span class="wr-side you"><i class="wr-dot you"></i>YOU <strong>' + adv + "</strong></span>" +
      '<span class="wr-front-state">FRONT LINE</span>' +
      '<span class="wr-side enemy"><strong>' + enemyAdv + "</strong> " + esc(enemy.iso) + '<i class="wr-dot enemy"></i></span>' +
      "</div>" +
      '<div class="wr-front-bar"><span class="wr-front-you" style="width:' + clamp(adv, 0, 100) + '%"></span>' +
      '<span class="wr-front-enemy" style="width:' + clamp(enemyAdv, 0, 100) + '%"></span>' +
      '<span class="wr-front-line" style="left:' + clamp(adv, 0, 100) + '%"></span></div>' +
      '<div class="wr-front-meta"><span>YOU PUSH ' + youPush + '%</span><span>' + esc(enemy.short || enemy.name).toUpperCase() + " PUSH " + theirPush + "%</span></div>" +
      "</div>" +
      '<div class="wr-status">' + status + "</div>" +
      conquestHTML +
      '<div class="wr-actions">' +
      '<button class="btn btn-ghost" data-action="mobilize" ' + (mob.ok ? "" : "disabled") + ' title="' + esc(mob.reason || "Commit reserves to swing the war") + '">Mobilize Reserves<small>' + esc(mobSub) + "</small></button>" +
      '<button class="btn btn-ghost" data-action="ceasefire" ' + (cf.ok ? "" : "disabled") + ' title="' + esc(cf.reason || "End the war with no annexation; a truce follows") + '">Sue for Peace<small>' + (cf.ok ? RULES.ceasefireCost + " PC · truce" : (g.aliveIds.length <= 2 ? "No peace possible" : "Unavailable")) + "</small></button>" +
      "</div>" +
      '<div class="wr-labels" style="margin-top:8px"><span>Reserves cost: ' + RULES.mobilizeCost + " PC + " + fmtGDP(p.gdp * RULES.mobilizeGdpPct) + "</span><span>" + (mob.ok ? "Cooldown " + RULES.mobilizeCooldown + "s" : "") + "</span></div>" +
      "</div>";
  }

  function unionDesc(un, r) {
    const relSpan = '<span class="' + (un.checks[0] && un.checks[0].ok ? "ok" : "bad") + '">Relation ' + fmtSigned(r) + "/" + un.relationNeed + "</span>";
    const powSpan = '<span class="' + (un.checks[1] && un.checks[1].ok ? "ok" : "bad") + '">Power ' + Math.round(un.ratio * 100) + "%/" + Math.round(un.powerNeed * 100) + "%</span>";
    let extra = "";
    if (un.nemesis) extra = ' · <span class="bad">sworn rivals</span>';
    else if (un.nearOk === false) extra = ' · <span class="bad">too far (' + Number(un.distanceKm || 0).toLocaleString("en-US") + " km)</span>";
    else if (!un.checks[2].ok) extra = ' · <span class="bad">both must be at peace</span>';
    else if (!un.checks[3].ok) extra = ' · <span class="bad">need ' + RULES.unionCost + " PC</span>";
    else if (un.ok) extra = " · they join you, you stay leader";
    return relSpan + " · " + powSpan + extra;
  }

  function actionButton(o) {
    const cls = "action-btn " + (o.cls || "") + (o.enabled ? "" : " is-locked");
    return '<button class="' + cls + '" data-action="' + o.action + '" data-id="' + (o.id || "") + '" ' + (o.enabled ? "" : "disabled") + ' title="' + esc(o.title || "") + '">' +
      '<span class="ab-ico">' + ico(o.icon) + "</span>" +
      '<span class="ab-main"><strong>' + o.label + "</strong><small>" + o.desc + "</small></span>" +
      '<span class="ab-cost">' + o.cost + "</span></button>";
  }

  function targetHTML(tid) {
    const g = G;
    const p = g.nations[g.playerId];
    const t = g.nations[tid];
    const def = BY_ID[t.id];
    const r = E.rel(g, p.id, tid);
    const rt = relationText(r);
    const rw = Math.min(50, Math.abs(r) / 2);
    const fillStyle = r >= 0 ? "left:50%;width:" + rw.toFixed(1) + "%" : "left:" + (50 - rw).toFixed(1) + "%;width:" + rw.toFixed(1) + "%";

    const otherWar = E.warAmong(g, tid);
    let tags = "";
    if (t.isUnion) tags += '<span class="tag tag-gold">UNION OF ' + t.members.length + "</span>";
    if (E.hasTrade(g, p.id, tid)) tags += '<span class="tag tag-teal">TRADE PARTNER</span>';
    if (otherWar) {
      const otherId = otherWar.attackerId === tid ? otherWar.defenderId : otherWar.attackerId;
      tags += '<span class="tag tag-red">AT WAR WITH ' + esc(g.nations[otherId].name) + "</span>";
    }
    const truce = E.truceLeft(g, p.id, tid);
    if (truce > 0) tags += '<span class="tag">TRUCE · ' + Math.ceil(truce) + " " + (g.phase === "decade" ? "s" : "pulses") + " left</span>";

    const m = E.canMission(g, tid);
    const tr = E.canTrade(g, tid);
    const un = E.canUnion(g, tid);
    const wr = E.canWar(g, tid);

    const missionDesc = m.ok ? "State visit: relations +" + RULES.missionGain + ", approval +1." : esc(m.reason);
    const tradeDesc = tr.ok ? "+" + RULES.tradeGrowth.toFixed(2) + " pp growth for both · relations +" + RULES.tradeRelGain + "." : esc(tr.reason);
    const warDesc = wr.ok ? "Win to annex them. Lose and your nation falls." : esc(wr.reason);

    return '<div class="target-card">' +
      '<div class="target-head">' + isoChip(t.id, "md") +
      '<div class="target-title"><h3>' + esc(t.name) + "</h3><p>" + esc(def.gov) + "</p></div>" +
      '<button class="icon-btn sm" data-action="deselect" aria-label="Clear selection" title="Clear selection">' + ico("close") + "</button></div>" +
      '<div class="target-leader"><span>LEADER</span><strong>' + esc(t.leader) + "</strong><em>" + esc(def.role) + "</em></div>" +
      (tags ? '<div class="nation-tags">' + tags + "</div>" : "") +
      '<div class="rel-block">' +
      '<div class="rel-top"><span>RELATION TOWARD YOU</span><strong class="rel-val ' + rt.tone + '">' + fmtSigned(r) + " · " + relationLabel(r) + "</strong></div>" +
      '<div class="rel-bar"><span class="rel-zero"></span><div class="rel-fill ' + (r >= 0 ? "pos" : "neg") + '" style="' + fillStyle + '"></div></div>' +
      '<div class="rel-scale"><span>−100</span><span>Neutral</span><span>+100</span></div>' +
      "</div>" +
      '<div class="mini-stats">' +
      "<div><span>GDP</span><strong>" + fmtGDP(t.gdp) + '</strong><small class="' + (E.forecastGrowth(g, t) >= 0 ? "" : "") + '">' + fmtGrowth(E.forecastGrowth(g, t)) + " / yr</small></div>" +
      "<div><span>Military</span><strong>" + t.mil.toFixed(1) + "</strong><small>#" + rankOf(t.id) + " power</small></div>" +
      "<div><span>Stability</span><strong>" + Math.round(t.stability) + "</strong><small>" + stabilityWord(t.stability) + "</small></div>" +
      "</div>" +
      '<div class="target-tools"><button class="link-btn" data-action="brief-target">' + ico("doc") + " 2025 profile</button><span>" +
      esc(t.members.length > 1 ? "Union of " + t.members.length + " nations" : def.region) + "</span></div>" +
      '<div class="action-list">' +
      actionButton({ action: "mission", id: t.id, icon: "chat", label: "Diplomatic Mission", desc: missionDesc, cost: RULES.missionCost + " PC", enabled: m.ok, title: m.reason || "Send envoys to improve relations" }) +
      actionButton({ action: "trade", id: t.id, icon: "trade", label: "Propose Trade Deal", desc: tradeDesc, cost: RULES.tradeCost + " PC", enabled: tr.ok, title: tr.reason || "Sign a trade agreement" }) +
      actionButton({ action: "propose-union", id: t.id, icon: "link", label: "Propose Union", desc: unionDesc(un, r), cost: RULES.unionCost + " PC", enabled: un.ok, cls: "is-union", title: un.reason || "Invite them into your union" }) +
      actionButton({ action: "war-request", id: t.id, icon: "swords", label: "Declare War", desc: warDesc, cost: RULES.warCost + " PC<small>+ " + fmtGDP(wr.costTreasury) + "</small>", enabled: wr.ok, cls: "is-war", title: wr.reason || "Open war for total annexation" }) +
      "</div></div>";
  }

  function relationText(r) {
    return { tone: relationTone(r), text: fmtSigned(r) + " · " + relationLabel(r) };
  }

  function chooseHTML() {
    const g = G;
    const p = g.nations[g.playerId];
    const upheaval = g.phase === "upheaval";
    const top = g.aliveIds
      .filter(function (id) { return id !== g.playerId; })
      .map(function (id) { return g.nations[id]; })
      .sort(function (a, b) { return E.powerOf(b) - E.powerOf(a); })
      .slice(0, 6);
    const rows = top.map(function (n) {
      const r = E.rel(g, p.id, n.id);
      const tone = relationTone(r);
      return '<button class="quick-row" data-action="select-target" data-id="' + n.id + '" data-hover-id="' + n.id + '">' +
        isoChip(n.id, "sm") +
        '<span class="quick-main"><strong>' + esc(n.name) + "</strong><small>#" + rankOf(n.id) + " power · GDP " + fmtGDP(n.gdp) + " · military " + n.mil.toFixed(1) + "</small></span>" +
        '<span class="quick-rel ' + tone + '">' + fmtSigned(r) + "</span>" + ico("chevron") + "</button>";
    }).join("");
    const rules = upheaval
      ? "<strong>Upheaval rules:</strong> Union needs relations ≥ " + RULES.unionRelUpheaval + " and " + Math.round(RULES.unionPowerUpheaval * 100) + "% of their power. Accept union offers, settle wars one at a time, and outlast every rival until only your nation remains. When two are left, no truce holds."
      : "<strong>Decade rules:</strong> Trade needs relations ≥ " + RULES.tradeRelMin + ". Union needs relations ≥ " + RULES.unionRelDecade + " and " + Math.round(RULES.unionPowerDecade * 100) + "% of their power. War is one at a time — win to annex, lose and you are out.";
    return '<div class="choose-intro">' +
      '<span class="big-ico">' + ico(upheaval ? "swords" : "globe") + "</span>" +
      "<h3>" + (upheaval ? "Pick your next move." : "Who will you deal with?") + "</h3>" +
      "<p>" + (upheaval
        ? "Every pulse redraws the map. Select a nation to propose a union, open trade, or strike before they do."
        : "Select any nation on the map, or choose one of the world's leading powers below, to open diplomatic channels.") + "</p></div>" +
      '<div class="pick-label">Major powers in play</div><div class="quick-list">' + rows + "</div>" +
      '<div class="rule-box">' + ico("info") + rules + "</div>";
  }

  // ── Laws tab ───────────────────────────────────────────────────────────
  function renderLaws() {
    const g = G;
    const p = g.nations[g.playerId];
    const rate = E.pcRate(g);
    let h = '<div class="law-intro"><div class="law-intro-top"><span>Political capital</span><strong>' + Math.floor(g.pc) + " / 100 · +" + rate.amount + " / " + rate.unit + "</strong></div>" +
      "<p>Each law can be enacted once and stays in force. Popular, stable governments earn up to +4 extra PC per year. Every action also spends PC, so choose your legacy carefully.</p></div>" +
      '<div class="pick-label">Legislation · ' + g.laws.length + " of " + DATA.laws.length + " enacted</div>";
    DATA.laws.forEach(function (law) {
      const chk = E.canEnactLaw(g, law.id);
      const costT = chk.costTreasury != null ? chk.costTreasury : p.gdp * law.costGdpPct / 100;
      const eff = law.effects.map(function (e) {
        const m = e.match(/[+−]/);
        return '<span class="eff ' + (m && m[0] === "+" ? "pos" : "neg") + '">' + esc(e) + "</span>";
      }).join("");
      let foot;
      if (chk.enacted) {
        foot = '<span class="law-enacted-tag">' + ico("check") + " In force</span>";
      } else {
        foot = '<span class="law-reason">' + (chk.ok ? "" : esc(chk.reason)) + "</span>" +
          '<button class="btn ' + (chk.ok ? "btn-primary" : "btn-ghost") + ' law-btn" data-action="enact-law" data-law="' + law.id + '" ' + (chk.ok ? "" : "disabled") + ">" + (chk.ok ? "Enact Law" : "Unavailable") + "</button>";
      }
      h += '<div class="law-card' + (chk.enacted ? " is-enacted" : "") + '">' +
        '<div class="law-top"><span class="law-ico">' + ico(law.icon) + "</span>" +
        '<div class="law-title-wrap"><div class="law-title">' + esc(law.title) + '</div><span class="law-tag">' + esc(law.tag) + "</span></div>" +
        '<span class="law-cost">' + law.costPc + " PC<small>" + (law.costGdpPct > 0 ? fmtGDP(costT) + " treasury" : "No treasury cost") + "</small></span></div>" +
        '<p class="law-blurb">' + esc(law.blurb) + "</p>" +
        '<div class="law-effects">' + eff + "</div>" +
        '<div class="law-foot">' + foot + "</div></div>";
    });
    return h;
  }

  // ── Standings tab ──────────────────────────────────────────────────────
  function renderStandings() {
    const g = G;
    const list = g.aliveIds.slice().sort(function (a, b) { return E.powerOf(g.nations[b]) - E.powerOf(g.nations[a]); });
    let h = '<div class="choose-intro"><span class="big-ico">' + ico("crown") + "</span>" +
      "<h3>Power ranking</h3><p>Score blends GDP, military power and population. Click any nation to open diplomatic channels; hover a row to find it on the map.</p></div>" +
      '<div class="stand-list">';
    list.forEach(function (id, i) {
      const n = g.nations[id];
      const isPlayer = id === g.playerId;
      const otherHuman = !isPlayer && g.humanIds.indexOf(id) !== -1;
      const r = E.rel(g, g.playerId, id);
      const war = E.findWar(g, g.playerId, id);
      const relHtml = isPlayer ? '<span class="stand-rel you">YOU</span>'
        : war ? '<span class="stand-rel neg">WAR</span>'
        : '<span class="stand-rel ' + relationTone(r) + '">' + fmtSigned(r) + "</span>";
      h += '<button class="stand-row' + (isPlayer ? " is-player" : "") + (otherHuman ? " is-human" : "") + (id === ui.selectedId ? " is-selected" : "") + '" data-action="' + (isPlayer ? "brief-self" : "select-target") + '" data-id="' + id + '" data-hover-id="' + id + '">' +
        '<span class="stand-rank">' + (i + 1) + "</span>" + isoChip(id, "xs") +
        '<span class="stand-name">' + esc(n.name) + (n.members.length > 1 ? "<small>×" + n.members.length + "</small>" : "") + (otherHuman ? "<small>" + esc(seatShort(id)) + "</small>" : "") + "</span>" +
        '<span class="stand-score">' + Math.round(E.powerOf(n)).toLocaleString("en-US") + "</span>" + relHtml + "</button>";
    });
    return h + "</div>";
  }

  // ── Capital tab ───────────────────────────────────────────────────────
  function renderCapitalTab() {
    const g = G;
    const p = g.nations[g.playerId];
    const capCity = E.capitalCity(g, p.id) || { city: E.nationCapital(g, p.id), pop: 0, rank: 0, countryId: p.id };
    const rule = E.capitalRule(p);
    const cities = (p.capitalCandidates || []).slice().sort(function (a, b) {
      if (a.key === p.capitalRegion) return -1;
      if (b.key === p.capitalRegion) return 1;
      return (b.pop || 0) - (a.pop || 0);
    });
    const atWar = !!E.getPlayerWar(g);
    const peaceNote = atWar ? '<div class="admin-rules admin-warning">You are at war — you must be at peace before moving the capital.</div>' : "";
    let h = '<div class="choose-intro"><span class="big-ico">' + ico("crown") + "</span>" +
      "<h3>Capital Cities</h3>" +
      "<p>Choose the capital city of your nation. " + capitalRuleSentence(p) + " The game pauses while you decide; moving the government costs <b>−" + RULES.capitalMoveApprovalHit + " approval</b> and <b>−" + RULES.capitalMoveStabilityHit + " stability</b>. Every city has unique good and bad effects, shown at the bottom of its card together with the country it originally belonged to.</p></div>" +
      '<div class="admin-summary">' +
      '<div class="admin-summary-main"><span class="kicker">CURRENT CAPITAL CITY</span><strong>' + esc(capCity.city) + "</strong><small>" + esc(citySubtitle(capCity)) + "</small>" +
      cityEffectsHtml(capCity, "capital-current-effects") +
      cityOriginHtml(capCity, p.id) +
      '<button class="admin-btn admin-capital-btn" data-action="open-capital-picker">' + ico("crown") + "<span>Change Capital City</span></button></div>" +
      "</div>" +
      peaceNote +
      '<div class="pick-label">' + (rule.mode === "memberLargest" ? "Largest city of each country in your nation" : "Top 10 largest cities in your nation") + " · " + cities.length + "</div>" +
      '<div class="capital-list">';
    h += cities.map(function (reg) {
      const isCapital = reg.key === p.capitalRegion;
      const originDef = BY_ID[reg.countryId] || BY_ID[p.id];
      const action = isCapital
        ? '<span class="admin-fixed">Current capital</span>'
        : '<button class="admin-btn" data-action="open-capital-picker" data-id="' + esc(reg.key) + '" title="Open the capital decision (game pauses) for ' + esc(reg.city) + '">' + ico("crown") + "<span>Set Capital</span></button>";
      return '<div class="capital-card' + (isCapital ? " is-current" : "") + '">' +
        '<div class="capital-card-top">' +
        isoChip(originDef ? originDef.id : p.id, "sm") +
        '<div class="capital-card-main"><strong>' + esc(reg.city) + "</strong><span>" + esc(citySubtitle(reg)) + "</span></div>" +
        action +
        "</div>" +
        cityEffectsHtml(reg, "capital-card-effects") +
        cityOriginHtml(reg, p.id) +
        "</div>";
    }).join("");
    h += "</div>";
    return h;
  }

  // ── Front Page dilemmas ───────────────────────────────────────────────
  function openDilemmaModal(ev) {
    const opts = (ev.options || []).map(function (opt, i) {
      const lines = E.dilemmaEffectLines(opt.effects);
      const later = opt.later ? E.dilemmaEffectLines(opt.later) : null;
      const delay = Math.max(1, Number(opt.delay) || 1);
      const delayLabel = "In " + delay + " yr" + (delay > 1 ? "s" : "");
      return '<button class="dilemma-option" data-action="dilemma-choice" data-id="' + esc(ev.id) + '" data-opt="' + i + '">' +
        '<span class="dilemma-option-num">' + (i + 1) + '</span>' +
        '<span class="dilemma-option-main"><strong>' + esc(opt.label) + '</strong>' +
        (lines.good ? '<span class="dilemma-fx good"><b>Good:</b> ' + esc(lines.good) + '</span>' : '') +
        (lines.bad ? '<span class="dilemma-fx bad"><b>Bad:</b> ' + esc(lines.bad) + '</span>' : '') +
        (later && later.good ? '<span class="dilemma-fx good later"><b>' + delayLabel + ':</b> ' + esc(later.good) + '</span>' : '') +
        (later && later.bad ? '<span class="dilemma-fx bad later"><b>' + delayLabel + ':</b> ' + esc(later.bad) + '</span>' : '') +
        '</span>' +
        '<span class="dilemma-option-go">' + ico("chevron") + '</span>' +
        '</button>';
    }).join("");
    let warLine = "";
    if (ev.war && G && !G.spectating) {
      const w = E.getPlayerWar(G);
      if (w) {
        const enemyId = E.warEnemyId(w, G.playerId);
        const enemy = G.nations[enemyId];
        const p = G.nations[G.playerId];
        if (enemy && p) {
          warLine = '<div class="dilemma-war-line">' + isoChip(enemyId, "xs") + '<span>WAR FRONT · ' + esc(p.name) + " vs " + esc(enemy.name) + " · Position " + Math.round(E.warAdv(w, G.playerId)) + "/100</span></div>";
        }
      }
    }
    let kicker = "FRONT PAGE · DECISION PAUSES THE CLOCK";
    if (ev.war) {
      kicker = "WAR FRONT · DECISION PAUSES THE CLOCK";
    } else if (G && G.neutralDecks && G.neutralDecks[G.playerId] && G.neutralDecks[G.playerId].shown) {
      kicker = "FRONT PAGE · DECISION " + Math.min(3, G.neutralDecks[G.playerId].shown) + " OF 3 · CLOCK PAUSED";
    }
    const foot = ev.war
      ? "Every choice is final. Some consequences land years later. The clock resumes the moment you decide."
      : "Every choice is final. Some consequences land years later. Neutral deck: 3 cards shown per run, 7 held in reserve.";
    const html = '<div class="modal-kicker dilemma-kicker"><span class="live-dot"></span> ' + esc(kicker) + '</div>' +
      '<div class="dilemma-head"><span class="dilemma-ico">' + ico(ev.icon || "spark") + '</span>' +
      '<div><h2 class="dilemma-title">' + esc(ev.title) + '</h2><p class="dilemma-blurb">' + esc(ev.blurb) + '</p></div></div>' +
      warLine +
      '<div class="dilemma-options">' + opts + '</div>' +
      '<div class="dilemma-foot">' + esc(foot) + '</div>';
    openModal(html, "dilemma", true);
  }

  function maybeOpenDilemma() {
    if (!G || ui.screen !== "game" || ui.modal || ui.overlay || G.spectating || G.phase === "ended") return;
    const pending = E.peekDilemma(G, G.playerId);
    if (!pending) return;
    openDilemmaModal(pending.event);
  }

  // ── refresh everything ────────────────────────────────────────────────
  function refreshUI() {
    if (!G || ui.screen !== "game") return;
    els.app.classList.toggle("is-spectating", !!G.spectating);
    if (ui.lastActiveId !== G.playerId) {
      ui.lastActiveId = G.playerId;
      ui.selectedId = null;
      ui.tab = "decisions";
      ui.prevStats = null;
      ui.resetScroll = true;
      clearMapHover();
    }
    if (G.spectating && ui.selectedId) { ui.selectedId = null; ui.resetScroll = true; }
    if (ui.selectedId) {
      const t = G.nations[ui.selectedId];
      if (!t || !t.alive || ui.selectedId === G.playerId) { ui.selectedId = null; ui.resetScroll = true; }
    }
    if (ui.hoverOwner && (!G.nations[ui.hoverOwner] || !G.nations[ui.hoverOwner].alive)) {
      ui.hoverOwner = null;
      ui.tooltipMapId = null;
      els.mapTooltip.hidden = true;
    } else if (ui.hoverOwner && ui.tooltipMapId && !els.mapTooltip.hidden) {
      els.mapTooltip.innerHTML = tooltipHTMLForOwner(ui.hoverOwner);
    }
    renderHud();
    renderNationPanel();
    syncTabs();
    const keepScroll = !ui.resetScroll;
    ui.resetScroll = false;
    renderTabs(keepScroll);
    paintMap();
    renderPins();
    updateMapHint();
    updateLiveDom();
    updatePauseOverlay();
    maybeOpenDilemma();
  }

  function handleEngineEvent(ev) {
    ui.feed.unshift(ev);
    if (ui.feed.length > 40) ui.feed.length = 40;
    pushFeedDom(ev);
    if (ev.toast) showToast(ev.toastText || ev.text, ev.tone || "info", FEED_ICON[ev.kind] || TOAST_ICON[ev.tone || "info"]);
    if (ev.banner) showYearBanner(ev);
    if (ev.kind === "upheaval" && G && !G.spectating) showUpheavalOverlay();
    if (ev.kind === "result" && G && G.result) showResultOverlay(G.result);
  }

  function drainEvents() {
    if (!G) return;
    let changed = false;
    while (G.events.length) {
      const ev = G.events.shift();
      handleEngineEvent(ev);
      changed = true;
    }
    if (changed && ui.screen === "game") refreshUI();
  }

  // ═══════════════════════════════════════════════════════════════════════
  //  INTERACTION & GAME LOOP
  // ═══════════════════════════════════════════════════════════════════════
  function selectCountry(id) {
    if (!G || G.spectating) return;
    const n = G.nations[id];
    if (!n || !n.alive) return;
    if (id === G.playerId) { openBriefing(G.playerId, true); return; }
    ui.selectedId = id;
    ui.tab = "decisions";
    ui.resetScroll = true;
    clearMapHover();
    refreshUI();
  }

  function switchPlayer(id) {
    if (!G || !inPvp() || G.spectating) return;
    if (!E.setActivePlayer(G, id)) return;
    ui.selectedId = null;
    ui.tab = "decisions";
    ui.prevStats = null;
    ui.resetScroll = true;
    clearMapHover();
    refreshUI();
    showToast("Now governing as " + seatLabel(id) + " — " + G.nations[id].name + ".", "info", "users");
  }

  function finishPlayerAction(res) {
    if (!res) return;
    showToast(res.message || (res.ok ? "Done." : "Not possible."), res.tone || (res.ok ? "success" : "warn"));
    if (res.ok) drainEvents();
    if (G && ui.screen === "game") refreshUI();
  }

  function onActionClick(e) {
    const target = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!target) return;
    if (target.disabled) return;
    const action = target.dataset.action;
    const id = target.dataset.id || "";

    switch (action) {
      case "home":
        goHome(); break;
      case "title":
        goHome(); break;
      case "draw":
        startDraw("solo"); break;
      case "draw-pvp":
        startDraw("pvp"); break;
      case "take-office":
        takeOffice(); break;
      case "howto":
        openHowTo(); break;
      case "close-modal":
        closeModal(); break;
      case "pause":
        togglePause(); break;
      case "resume":
        ui.paused = false;
        updatePauseOverlay();
        break;
      case "play-again": {
        const prevMode = ui.mode;
        hideOverlay();
        G = null;
        startDraw(prevMode === "pvp" ? "pvp" : "solo");
        break;
      }
      case "enter-storm":
        hideOverlay();
        showToast("The Great Upheaval has begun. Every border is in play.", "danger", "bolt");
        refreshUI();
        break;
      case "defeat-end":
        if (G && G.result && G.result.outcome === "defeat") {
          els.overlay.className = "overlay-layer is-defeat";
          els.overlay.innerHTML = defeatHTML(G.result);
          els.overlay.hidden = false;
          els.overlay.scrollTop = 0;
          ui.overlay = "result";
          updatePauseOverlay();
        }
        break;
      case "spectate":
        if (G && G.result && G.result.outcome === "defeat") {
          const started = E.beginSpectating(G);
          hideOverlay();
          if (!started || !started.ok) {
            showToast((started && started.message) || "Spectator mode is unavailable.", "warn");
            if (G && G.result) showResultOverlay(G.result);
            break;
          }
          drainEvents();
          refreshUI();
          if (G && G.phase !== "ended") showToast(G.humanIds.length > 1 ? "Spectator mode — the world fights on without the players." : "Spectator mode — the world fights on without you.", "info", "globe");
        }
        break;
      case "deselect":
        ui.selectedId = null;
        ui.resetScroll = true;
        refreshUI();
        break;
      case "brief-self":
        if (G) openBriefing(G.playerId, true);
        break;
      case "brief-target":
        if (G && ui.selectedId) openBriefing(ui.selectedId, false);
        break;
      case "select-target":
        selectCountry(id);
        break;
      case "switch-player":
        switchPlayer(id);
        break;
      case "mission":
        if (G) finishPlayerAction(E.diplomaticMission(G, id));
        break;
      case "trade":
        if (G) finishPlayerAction(E.proposeTrade(G, id));
        break;
      case "propose-union":
        if (G) { ui.resetScroll = true; finishPlayerAction(E.proposeUnion(G, id)); }
        break;
      case "war-request":
        if (G) openWarConfirm(id);
        break;
      case "war-confirm":
        if (G) {
          closeModal();
          finishPlayerAction(E.declareWar(G, id));
        }
        break;
      case "mobilize":
        if (G) finishPlayerAction(E.mobilize(G));
        break;
      case "ceasefire":
        if (G) finishPlayerAction(E.ceasefire(G));
        break;
      case "enact-law":
        if (G) finishPlayerAction(E.enactLaw(G, target.dataset.law));
        break;
      case "accept-offer":
        if (G) finishPlayerAction(E.acceptOffer(G));
        break;
      case "decline-offer":
        if (G) finishPlayerAction(E.declineOffer(G));
        break;
      case "open-capital-picker":
        if (G) openCapitalPicker(id || null);
        break;
      case "capital-confirm":
        if (G) { closeModal(); ui.resetScroll = true; finishPlayerAction(E.setCapital(G, id)); }
        break;
      case "dilemma-choice":
        if (G) {
          const res = E.resolveDilemma(G, id, Number(target.dataset.opt));
          closeModal(true);
          ui.resetScroll = true;
          finishPlayerAction(res);
        }
        break;
      default:
        break;
    }
  }

  function onTabClick(btn) {
    if (!G || G.spectating || ui.overlay || ui.modal) return;
    const tab = btn.dataset.tab;
    if (!tab || tab === ui.tab) return;
    ui.tab = tab;
    ui.resetScroll = true;
    clearMapHover();
    refreshUI();
  }

  function onListOver(e) {
    if (!G || G.spectating || ui.overlay || ui.modal) return;
    const row = e.target.closest ? e.target.closest("[data-hover-id]") : null;
    if (!row) return;
    const hid = row.dataset.hoverId;
    if (G.nations[hid] && G.nations[hid].alive) {
      ui.hoverOwner = hid;
      applyHoverClasses();
    }
  }

  function onListOut(e) {
    if (!G) return;
    const row = e.target.closest ? e.target.closest("[data-hover-id]") : null;
    if (!row) return;
    if (e.relatedTarget && row.contains(e.relatedTarget)) return;
    if (ui.tooltipMapId) return; // pointer is on the map; let map handling own it
    ui.hoverOwner = null;
    applyHoverClasses();
  }

  function onKeyDown(e) {
    if (e.key === "Escape") {
      if (ui.modal) {
        closeModal();
        e.preventDefault();
      } else if (ui.screen === "game" && G && !ui.overlay && ui.selectedId) {
        ui.selectedId = null;
        ui.resetScroll = true;
        refreshUI();
      }
      return;
    }
    if (e.code === "Space" || e.key === " ") {
      if (ui.screen !== "game" || ui.modal || ui.overlay) return;
      const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
      if (tag === "button" || tag === "input" || tag === "textarea" || tag === "select" || tag === "a") return;
      e.preventDefault();
      togglePause();
    }
  }

  function bindUi() {
    document.addEventListener("click", onActionClick);
    els.tabs.forEach(function (btn) {
      btn.addEventListener("click", function () { onTabClick(btn); });
    });
    els.tabContent.addEventListener("mouseover", onListOver);
    els.tabContent.addEventListener("mouseout", onListOut);
    document.addEventListener("keydown", onKeyDown);
  }

  function canStep() {
    return !!(G && ui.screen === "game" && !ui.paused && !ui.modal && !ui.overlay && G.phase !== "ended");
  }

  function frame(ts) {
    requestAnimationFrame(frame);
    if (!ui.lastTs) ui.lastTs = ts;
    let dt = (ts - ui.lastTs) / 1000;
    ui.lastTs = ts;
    if (!(dt > 0)) return;
    if (dt > 0.1) dt = 0.1;
    if (canStep()) {
      E.update(G, dt);
      drainEvents();
    }
    if (G && ui.screen === "game") {
      updateLiveDom();
      updateWarCamera(dt);
    }
  }

  function init() {
    cacheEls();
    buildAllMaps();
    bindUi();
    syncTabs();
    if ("ResizeObserver" in window) {
      try {
        const ro = new ResizeObserver(function () { fitMapStage(); });
        ro.observe(els.mapWrap);
      } catch (err) { /* ignore */ }
    }
    window.addEventListener("resize", fitMapStage);
    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
