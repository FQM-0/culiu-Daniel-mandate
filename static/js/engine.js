/* MANDATE — simulation engine. Pure logic, no DOM. */
(function (root) {
  "use strict";

  const DATA = root.MANDATE_DATA;
  const CITY_DATA = root.MANDATE_CITIES || {};
  const COUNTRY_BY_ID = {};
  DATA.countries.forEach(function (c) { COUNTRY_BY_ID[c.id] = c; });
  const LAW_BY_ID = {};
  DATA.laws.forEach(function (l) { LAW_BY_ID[l.id] = l; });

  const RULES = {
    decadeSeconds: 300,
    yearSeconds: 30,
    totalYears: 10,
    startYear: 2025,
    pcStart: 56,
    pcCap: 100,
    pcPerYear: 8,
    pcPerPulse: 3,
    pcUpheavalBonus: 8,
    missionCost: 8,
    missionGain: 10,
    missionCooldownDecade: 30,
    missionCooldownUpheaval: 5,
    tradeCost: 12,
    tradeGrowth: 0.18,
    tradeRelGain: 8,
    tradeRelMin: -10,
    tradeMaxPartners: 5,
    unionCost: 26,
    unionRelDecade: 60,
    unionRelUpheaval: 15,
    unionPowerDecade: 0.65,
    unionPowerUpheaval: 0.55,
    warCost: 22,
    warGdpPct: 0.008,
    mobilizeCost: 6,
    mobilizeGdpPct: 0.004,
    mobilizeSwing: 8,
    mobilizeCooldown: 10,
    ceasefireCost: 10,
    offerCost: 8,
    offerExpiryPulses: 8,
    startTreasuryPct: 0.03,
    treasuryRate: 0.0025,
    decadeBattleSeconds: 4.0,
    upheavalPulseSeconds: 1.35,
    finalTarget: 1,
    podiumSize: 3,
    aiWarMaxTicks: 12,
    showdownWarMaxTicks: 18,
    warScoreStart: 50,
    tensionStart: 22,
    truceYears: 3,
    trucePulses: 8,
    unionMaxDistanceKm: 4500,
    warMaxDistanceKm: 6500,
    capitalMoveCostPc: 0,
    capitalMoveApprovalHit: 4,
    capitalMoveStabilityHit: 2
  };

  // Shared memberships that warm or chill relations at the 2025 starting point.
  const REL_WEIGHTS = {
    NATO: 30, USALLY: 22, CNPART: 26, CSTO: 30, ANZAC: 30,
    EU: 26, BRICS: 14, ASEAN: 20, GCC: 24, SCO: 10, AU: 7,
    USMCA: 20, Mercosur: 16, Pacific: 16
  };
  const REGION_BONUS = 10;

  const RIVALS = [
    ["USA", "RUS", -50], ["USA", "CHN", -35], ["USA", "IRN", -50], ["USA", "PRK", -50], ["USA", "VEN", -40],
    ["RUS", "UKR", -65], ["RUS", "GBR", -35], ["RUS", "FRA", -25], ["RUS", "DEU", -30], ["RUS", "POL", -40], ["RUS", "SWE", -25], ["RUS", "NOR", -20], ["RUS", "FIN", -30],
    ["CHN", "IND", -35], ["CHN", "JPN", -30], ["CHN", "PHL", -25], ["CHN", "AUS", -15], ["CHN", "KOR", -10], ["CHN", "VNM", -12],
    ["IND", "PAK", -55],
    ["ISR", "IRN", -65], ["ISR", "TUR", -20], ["ISR", "QAT", -20], ["ISR", "PAK", -30], ["ISR", "IDN", -15], ["ISR", "MYS", -20], ["ISR", "BGD", -15],
    ["SAU", "IRN", -40], ["ARE", "IRN", -18],
    ["PRK", "KOR", -55], ["PRK", "JPN", -35],
    ["UKR", "BLR", -40], ["POL", "BLR", -25],
    ["DZA", "MAR", -35], ["ETH", "EGY", -20],
    ["TUR", "GRC", -18],
    ["VEN", "COL", -25]
  ];
  const RIVAL_MAP = {};
  RIVALS.forEach(function (r) { RIVAL_MAP[pairKey(r[0], r[1])] = r[2]; });

  // Real-world country centres [lat, lon] derived from the Natural Earth 1:110m map geometry.
  const COUNTRY_LL = {};
  (function () {
    const raw = "AFG:33.9,66.1|AGO:-12.3,17.5|ALB:41.1,20.0|AND:42.5,1.6|ARE:23.9,54.2|ARG:-35.2,-65.2|ARM:40.2,45.0|ATG:17.2,-61.2|AUS:-25.6,134.4|AUT:47.6,14.1|AZE:40.3,47.7|BDI:-3.4,29.9|BEL:50.6,4.6|BEN:9.7,2.3|BFA:12.3,-1.8|BGD:23.8,90.3|BGR:42.8,25.2|BHR:26.0,50.5|BHS:24.5,-77.9|BIH:44.2,17.8|BLR:53.5,28.0|BLZ:17.2,-88.7|BOL:-16.7,-64.6|BRA:-10.8,-53.0|BRB:13.3,-59.2|BRN:4.7,114.9|BTN:27.4,90.5|BWA:-22.1,23.8|CAF:6.5,20.4|CAN:57.8,-101.6|CHE:46.8,8.1|CHL:-37.3,-71.7|CHN:36.6,103.9|CIV:7.5,-5.6|CMR:5.7,12.6|COD:-2.9,23.6|COG:-0.8,15.1|COK:-21.2,-159.8|COL:3.9,-73.1|COM:-11.7,43.4|CPV:15.9,-23.9|CRI:10.0,-84.2|CUB:21.6,-79.0|CYP:34.9,33.0|CZE:49.8,15.3|DEU:51.1,10.3|DJI:11.8,42.5|DMA:15.6,-61.1|DNK:56.2,9.3|DOM:18.9,-70.5|DZA:28.2,2.6|ECU:-1.5,-78.4|EGY:26.5,29.8|ERI:15.4,38.7|ESP:40.4,-3.6|EST:58.6,25.8|ETH:8.7,39.5|FIN:64.5,26.2|FJI:-17.8,178.0|FRA:46.6,2.3|FSM:6.9,158.2|GAB:-0.7,11.7|GBR:53.9,-2.7|GEO:42.2,43.5|GHA:7.9,-1.2|GIN:10.4,-11.1|GMB:13.5,-15.4|GNB:12.0,-15.1|GNQ:1.6,10.4|GRC:39.3,22.6|GRD:11.8,-60.1|GTM:15.7,-90.4|GUY:4.8,-59.0|HND:14.8,-86.6|HRV:45.0,16.6|HTI:18.9,-72.7|HUN:47.2,19.4|IDN:-0.2,114.0|IND:22.9,79.6|IRL:53.2,-8.0|IRN:32.5,54.3|IRQ:33.0,43.8|ISL:65.1,-18.8|ISR:31.5,35.0|ITA:43.5,12.2|JAM:18.1,-77.3|JOR:31.2,36.8|JPN:36.0,136.9|KAZ:48.2,67.3|KEN:0.6,37.8|KGZ:41.5,74.6|KHM:12.7,104.9|KIR:1.4,173.0|KNA:17.4,-63.0|KOR:36.4,127.8|KWT:29.3,47.6|LAO:18.4,103.8|LBN:33.9,35.9|LBR:6.4,-9.4|LBY:27.0,18.0|LCA:14.2,-60.6|LIE:47.1,9.6|LKA:7.7,80.7|LSO:-29.6,28.2|LTU:55.3,23.9|LUX:49.8,6.0|LVA:56.8,24.8|MAR:29.9,-8.4|MCO:43.7,7.4|MDA:47.2,28.4|MDG:-19.4,46.7|MDV:3.6,73.3|MEX:23.9,-102.6|MHL:7.1,171.2|MKD:41.6,21.7|MLI:17.3,-3.5|MLT:35.9,14.4|MMR:21.0,96.5|MNE:42.8,19.3|MNG:46.8,103.0|MOZ:-17.2,35.5|MRT:20.2,-10.3|MUS:-20.2,57.6|MWI:-13.2,34.2|MYS:3.5,114.7|NAM:-22.1,17.2|NER:17.4,9.3|NGA:9.6,8.0|NIC:12.8,-85.0|NLD:52.3,5.5|NOR:64.5,14.2|NPL:28.2,84.0|NRU:-0.5,166.9|NZL:-44.0,170.5|OMN:20.6,56.1|PAK:30.0,69.4|PAN:8.5,-80.1|PER:-9.2,-74.4|PHL:15.8,121.5|PLW:7.5,134.6|PNG:-6.7,144.3|POL:52.1,19.3|PRK:40.1,127.2|PRT:39.6,-8.1|PRY:-23.2,-58.4|PSE:31.9,35.3|QAT:25.3,51.2|ROU:45.9,24.9|RUS:61.7,99.9|RWA:-2.0,29.9|SAU:24.1,44.5|SDN:16.0,29.9|SEN:14.3,-14.5|SGP:1.4,103.8|SLB:-7.9,159.1|SLE:8.5,-11.8|SLV:13.7,-88.9|SMR:43.9,12.5|SOM:4.8,45.7|SRB:44.2,20.8|SSD:7.3,30.2|STP:0.3,6.7|SUR:4.1,-55.9|SVK:48.7,19.5|SVN:46.1,14.9|SWE:62.8,16.6|SWZ:-26.5,31.4|SYC:-4.6,55.5|SYR:35.0,38.5|TCD:15.3,18.6|TGO:8.4,1.0|THA:15.0,101.0|TJK:38.6,71.0|TKM:39.1,59.3|TLS:-8.8,126.0|TON:-21.2,-175.2|TTO:10.4,-61.3|TUN:34.2,9.5|TUR:39.0,35.4|TUV:-8.5,179.2|TZA:-6.3,34.8|UGA:1.3,32.4|UKR:49.1,31.2|URY:-32.8,-56.0|USA:39.5,-99.1|UZB:41.8,63.2|VAT:41.9,12.4|VCT:12.8,-61.5|VEN:7.2,-66.2|VNM:16.7,106.3|VUT:-15.2,166.9|WSM:-13.8,-171.8|YEM:15.9,47.5|ZAF:-29.0,25.1|ZMB:-13.4,27.7|ZWE:-18.9,29.8";
    raw.split("|").forEach(function (entry) {
      const parts = entry.split(":");
      const ll = parts[1].split(",");
      COUNTRY_LL[parts[0]] = [parseFloat(ll[0]), parseFloat(ll[1])];
    });
  })();
  // Real-world capital cities for all 196 playable countries (US State Department list, 2026).
  const CAPITALS = {};
  (function () {
    const raw = "ATG:Saint John's|BHS:Nassau|BRB:Bridgetown|BLZ:Belmopan|CAN:Ottawa|CRI:San Jose|CUB:Havana|DMA:Roseau|DOM:Santo Domingo|SLV:San Salvador|GRD:Saint George's|GTM:Guatemala City|HTI:Port-au-Prince|HND:Tegucigalpa|JAM:Kingston|MEX:Mexico City|NIC:Managua|PAN:Panama City|KNA:Basseterre|LCA:Castries|VCT:Kingstown|TTO:Port of Spain|USA:Washington, D.C.|ARG:Buenos Aires|BOL:La Paz|BRA:Brasilia|CHL:Santiago|COL:Bogota|ECU:Quito|GUY:Georgetown|PRY:Asuncion|PER:Lima|SUR:Paramaribo|URY:Montevideo|VEN:Caracas|ALB:Tirana|AND:Andorra la Vella|ARM:Yerevan|AUT:Vienna|AZE:Baku|BLR:Minsk|BEL:Brussels|BIH:Sarajevo|BGR:Sofia|HRV:Zagreb|CYP:Nicosia|CZE:Prague|DNK:Copenhagen|EST:Tallinn|FIN:Helsinki|FRA:Paris|GEO:Tbilisi|DEU:Berlin|GRC:Athens|HUN:Budapest|ISL:Reykjavik|IRL:Dublin|ITA:Rome|LVA:Riga|LIE:Vaduz|LTU:Vilnius|LUX:Luxembourg|MLT:Valletta|MDA:Chisinau|MCO:Monaco|MNE:Podgorica|NLD:Amsterdam|MKD:Skopje|NOR:Oslo|POL:Warsaw|PRT:Lisbon|ROU:Bucharest|RUS:Moscow|SMR:San Marino|SRB:Belgrade|SVK:Bratislava|SVN:Ljubljana|ESP:Madrid|SWE:Stockholm|CHE:Bern|UKR:Kyiv|GBR:London|VAT:Vatican City|BHR:Manama|EGY:Cairo|IRN:Tehran|IRQ:Baghdad|ISR:Jerusalem|JOR:Amman|KWT:Kuwait City|LBN:Beirut|OMN:Muscat|PSE:Ramallah|QAT:Doha|SAU:Riyadh|SYR:Damascus|TUR:Ankara|ARE:Abu Dhabi|YEM:Sanaa|KAZ:Astana|KGZ:Bishkek|TJK:Dushanbe|TKM:Ashgabat|UZB:Tashkent|AFG:Kabul|BGD:Dhaka|BTN:Thimphu|IND:New Delhi|MDV:Male|NPL:Kathmandu|PAK:Islamabad|LKA:Sri Jayawardenepura Kotte|CHN:Beijing|JPN:Tokyo|MNG:Ulaanbaatar|PRK:Pyongyang|KOR:Seoul|BRN:Bandar Seri Begawan|KHM:Phnom Penh|IDN:Jakarta|LAO:Vientiane|MYS:Kuala Lumpur|MMR:Nay Pyi Taw|PHL:Manila|SGP:Singapore|THA:Bangkok|TLS:Dili|VNM:Hanoi|DZA:Algiers|AGO:Luanda|BEN:Porto-Novo|BWA:Gaborone|BFA:Ouagadougou|BDI:Gitega|CPV:Praia|CMR:Yaounde|CAF:Bangui|TCD:N'Djamena|COM:Moroni|CIV:Yamoussoukro|DJI:Djibouti|COD:Kinshasa|GNQ:Malabo|ERI:Asmara|SWZ:Mbabane|ETH:Addis Ababa|GAB:Libreville|GMB:Banjul|GHA:Accra|GIN:Conakry|GNB:Bissau|KEN:Nairobi|LSO:Maseru|LBR:Monrovia|LBY:Tripoli|MDG:Antananarivo|MWI:Lilongwe|MLI:Bamako|MRT:Nouakchott|MUS:Port Louis|MAR:Rabat|MOZ:Maputo|NAM:Windhoek|NER:Niamey|NGA:Abuja|COG:Brazzaville|RWA:Kigali|SEN:Dakar|SYC:Victoria|SLE:Freetown|SOM:Mogadishu|ZAF:Pretoria|SSD:Juba|SDN:Khartoum|STP:Sao Tome|TZA:Dodoma|TGO:Lome|TUN:Tunis|UGA:Kampala|ZMB:Lusaka|ZWE:Harare|AUS:Canberra|COK:Avarua|FSM:Palikir|FJI:Suva|KIR:Tarawa|MHL:Majuro|NRU:Yaren District|NZL:Wellington|PLW:Ngerulmud|PNG:Port Moresby|WSM:Apia|SLB:Honiara|TON:Nuku'alofa|TUV:Funafuti|VUT:Port-Vila";
    raw.split("|").forEach(function (entry) {
      const idx = entry.indexOf(":");
      CAPITALS[entry.slice(0, idx)] = entry.slice(idx + 1);
    });
  })();
  function countryCapital(id) { return CAPITALS[id] || id; }
  function nationCapitalRegion(g, id) {
    const n = g.nations[id];
    if (!n) return null;
    if (n.capital) return n.capital;
    if (!n.regions) return null;
    for (let i = 0; i < n.regions.length; i++) {
      if (n.regions[i].key === n.capitalRegion) return n.regions[i];
    }
    return null;
  }
  function nationCapital(g, id) {
    const n = g.nations[id];
    const region = nationCapitalRegion(g, id);
    if (region && region.city) return region.city;
    return countryCapital(n ? n.id : id);
  }
  function findRegion(n, key) {
    if (!n || !n.regions) return null;
    for (let i = 0; i < n.regions.length; i++) {
      if (n.regions[i].key === key) return n.regions[i];
    }
    return null;
  }

  // ─────────────────────── Capital city effect profiles ───────────────────────
  // Every city in the world gets its own deterministic, globally unique package of
  // yearly bonuses and penalties, derived from its stable key and name.
  function hash32(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }
  function pickPart(seed, part, count) {
    const h = hash32(part + "|" + seed);
    return Math.min(count - 1, Math.floor((h / 4294967296) * count));
  }
  function makeCapitalEffects(seed) {
    for (let attempt = 0; attempt < 2000; attempt++) {
      const s = seed + "~" + attempt;
      const gi = pickPart(s, "g", 17);   // -0.20 .. +0.60 pp GDP growth
      const si = pickPart(s, "s", 23);   // -0.30 .. +0.80 stability
      const ai = pickPart(s, "a", 15);   // -0.40 .. +0.30 approval
      const ti = pickPart(s, "t", 36);   // -0.10% .. +0.25% of GDP to treasury
      const mi = pickPart(s, "m", 15);   // -0.6 pp .. +0.8 pp military growth
      const eff = {
        growth: Math.round((-0.20 + gi * 0.05) * 100) / 100,
        stability: Math.round((-0.30 + si * 0.05) * 100) / 100,
        approval: Math.round((-0.40 + ai * 0.05) * 100) / 100,
        treasuryPct: Math.round((-0.0010 + ti * 0.0001) * 10000) / 10000,
        mil: Math.round((-0.006 + mi * 0.001) * 1000) / 1000,
        sig: gi + ":" + si + ":" + ai + ":" + ti + ":" + mi
      };
      const good = eff.growth > 0 || eff.stability > 0 || eff.approval > 0 || eff.treasuryPct > 0 || eff.mil > 0;
      const bad = eff.growth < 0 || eff.stability < 0 || eff.approval < 0 || eff.treasuryPct < 0 || eff.mil < 0;
      if (good && bad) return eff;
    }
    return { growth: 0.1, stability: 0.1, approval: -0.1, treasuryPct: 0, mil: 0, sig: "fallback" };
  }
  const CAPITAL_EFFECTS = {};
  (function buildCapitalEffects() {
    const used = Object.create(null);
    function assign(key, name) {
      let eff = makeCapitalEffects(key + "|" + name);
      let bump = 0;
      while (used[eff.sig]) {
        bump += 1;
        eff = makeCapitalEffects(key + "|" + name + "@" + bump);
      }
      used[eff.sig] = key;
      CAPITAL_EFFECTS[key] = {
        growth: eff.growth, stability: eff.stability, approval: eff.approval,
        treasuryPct: eff.treasuryPct, mil: eff.mil
      };
    }
    DATA.countries.forEach(function (def) {
      const entry = CITY_DATA[def.id] || {};
      const cities = entry.cities && entry.cities.length ? entry.cities : [[countryCapital(def.id), 0]];
      const cap = entry.capital || [countryCapital(def.id), 0, -1];
      for (let i = 0; i < cities.length; i++) assign(def.id + ":" + i, cities[i][0]);
      if (cap[2] < 0) assign(def.id + ":cap", cap[0]);
    });
  })();
  function capitalEffectLines(eff) {
    if (!eff) return { good: "", bad: "" };
    const good = [], bad = [];
    if (eff.growth > 0) good.push("+" + eff.growth.toFixed(2) + " pp GDP growth / yr");
    else if (eff.growth < 0) bad.push("−" + Math.abs(eff.growth).toFixed(2) + " pp GDP growth / yr");
    if (eff.stability > 0) good.push("+" + eff.stability.toFixed(2) + " stability / yr");
    else if (eff.stability < 0) bad.push("−" + Math.abs(eff.stability).toFixed(2) + " stability / yr");
    if (eff.approval > 0) good.push("+" + eff.approval.toFixed(2) + " approval / yr");
    else if (eff.approval < 0) bad.push("−" + Math.abs(eff.approval).toFixed(2) + " approval / yr");
    if (eff.treasuryPct > 0) good.push("+" + (eff.treasuryPct * 100).toFixed(2) + "% of GDP to treasury / yr");
    else if (eff.treasuryPct < 0) bad.push("−" + (Math.abs(eff.treasuryPct) * 100).toFixed(2) + "% of GDP from treasury / yr");
    if (eff.mil > 0) good.push("+" + (eff.mil * 100).toFixed(1) + " pp military growth / yr");
    else if (eff.mil < 0) bad.push("−" + (Math.abs(eff.mil) * 100).toFixed(1) + " pp military growth / yr");
    return { good: good.join(" · "), bad: bad.join(" · ") };
  }

  const EARTH_RADIUS_KM = 6371;
  function haversineKm(a, b) {
    const lat1 = a[0] * Math.PI / 180, lon1 = a[1] * Math.PI / 180;
    const lat2 = b[0] * Math.PI / 180, lon2 = b[1] * Math.PI / 180;
    const dLat = lat2 - lat1, dLon = lon2 - lon1;
    const h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
  }
  const COUNTRY_DIST = {};
  (function () {
    const ids = DATA.countries.map(function (c) { return c.id; });
    for (let i = 0; i < ids.length; i++) {
      const a = ids[i];
      const map = {};
      for (let j = 0; j < ids.length; j++) {
        const b = ids[j];
        if (a === b) { map[b] = 0; continue; }
        const la = COUNTRY_LL[a], lb = COUNTRY_LL[b];
        map[b] = la && lb ? Math.round(haversineKm(la, lb)) : 0;
      }
      COUNTRY_DIST[a] = map;
    }
  })();
  function countryDistanceKm(a, b) { return Math.round((COUNTRY_DIST[a] && COUNTRY_DIST[a][b]) || 0); }
  function nationDistanceKm(g, idA, idB) {
    if (idA === idB) return 0;
    const a = g.nations[idA], b = g.nations[idB];
    if (!a || !b) return countryDistanceKm(idA, idB);
    let best = Infinity;
    for (let i = 0; i < a.members.length; i++) {
      const ma = a.members[i];
      for (let j = 0; j < b.members.length; j++) {
        const mb = b.members[j];
        const d = (COUNTRY_DIST[ma] && COUNTRY_DIST[ma][mb]) || 0;
        if (d < best) best = d;
      }
    }
    return isFinite(best) ? best : countryDistanceKm(idA, idB);
  }
  // Real-world blocs whose members do not go to war with each other.
  const NO_WAR_BLOCS = ["NATO", "EU", "CSTO", "USALLY", "CNPART", "ANZAC", "GCC", "USMCA", "Mercosur", "ASEAN", "Pacific", "G7"];
  function arePacted(a, b) {
    if (!a || !b || !a.blocs || !b.blocs) return false;
    for (let i = 0; i < NO_WAR_BLOCS.length; i++) {
      const k = NO_WAR_BLOCS[i];
      if (a.blocs.indexOf(k) !== -1 && b.blocs.indexOf(k) !== -1) return true;
    }
    return false;
  }
  function isNemesisPair(g, aId, bId) {
    if (RIVAL_MAP[pairKey(aId, bId)] != null) return true;
    return rel(g, aId, bId) <= -35;
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function pairKey(a, b) { return a < b ? a + "|" + b : b + "|" + a; }
  function round1(v) { return Math.round(v * 10) / 10; }
  function fmtMoney(gdpB) {
    if (gdpB >= 1000) return "$" + (gdpB / 1000).toFixed(2) + "T";
    if (gdpB >= 100) return "$" + gdpB.toFixed(0) + "B";
    if (gdpB >= 1) return "$" + gdpB.toFixed(1) + "B";
    return "$" + (gdpB * 1000).toFixed(0) + "M";
  }
  function fmtRel(r) { return (r > 0 ? "+" : "") + Math.round(r); }
  function fmtSignedPct(v) { return (v >= 0 ? "+" : "") + v.toFixed(1) + "%"; }

  function baseRelation(a, b) {
    let r = 0;
    for (const key in REL_WEIGHTS) {
      if (a.blocs.indexOf(key) !== -1 && b.blocs.indexOf(key) !== -1) r += REL_WEIGHTS[key];
    }
    if (a.region === b.region) r += REGION_BONUS;
    r += RIVAL_MAP[pairKey(a.id, b.id)] || 0;
    return clamp(r, -90, 85);
  }

  function initialMil(def) {
    return Math.sqrt(def.def * 12 + def.troops * 0.08);
  }

  function buildCityRegion(countryId, index) {
    const entry = CITY_DATA[countryId] || {};
    const list = entry.cities && entry.cities.length ? entry.cities : [[countryCapital(countryId), 0]];
    const item = list[index];
    if (!item) return null;
    const key = countryId + ":" + index;
    return {
      key: key,
      city: item[0],
      pop: item[1] || 0,
      lat: item[2] != null ? item[2] : null,
      lon: item[3] != null ? item[3] : null,
      rank: index + 1,
      countryId: countryId,
      effects: CAPITAL_EFFECTS[key]
    };
  }

  function memberLargestCandidates(members) {
    const out = [];
    const seen = {};
    for (let i = 0; i < members.length; i++) {
      const mid = members[i];
      if (!mid || seen[mid]) continue;
      seen[mid] = true;
      const city = buildCityRegion(mid, 0);
      if (!city) continue;
      city.rank = 1;
      city.memberLargest = true;
      out.push(city);
    }
    out.sort(function (a, b) {
      if ((b.pop || 0) !== (a.pop || 0)) return (b.pop || 0) - (a.pop || 0);
      return a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    });
    return out;
  }

  function capitalCandidateRule(nation) {
    const members = nation && nation.members ? nation.members.length : 1;
    const conquered = Math.max(0, members - 1);
    return {
      mode: conquered < 10 ? "memberLargest" : "top10",
      conquered: conquered,
      untilTop10: Math.max(0, 10 - conquered)
    };
  }

  function buildCapitalCandidates(nation) {
    const rule = capitalCandidateRule(nation);
    if (rule.mode === "memberLargest") return memberLargestCandidates(nation.members || [nation.id]);
    const pool = [];
    const seen = {};
    const members = nation.members || [nation.id];
    for (let mi = 0; mi < members.length; mi++) {
      const mid = members[mi];
      if (!mid || seen[mid]) continue;
      seen[mid] = true;
      for (let i = 0; i < 10; i++) {
        const reg = buildCityRegion(mid, i);
        if (reg) pool.push(reg);
      }
    }
    pool.sort(function (a, b) {
      if ((b.pop || 0) !== (a.pop || 0)) return (b.pop || 0) - (a.pop || 0);
      return a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    });
    const top = pool.slice(0, 10);
    for (let i = 0; i < top.length; i++) top[i].rank = i + 1;
    return top;
  }

  function findCapitalCandidate(n, key) {
    if (!n || !n.capitalCandidates) return null;
    for (let i = 0; i < n.capitalCandidates.length; i++) {
      if (n.capitalCandidates[i].key === key) return n.capitalCandidates[i];
    }
    return null;
  }

  function makeNation(def) {
    const entry = CITY_DATA[def.id] || {};
    const source = entry.cities && entry.cities.length ? entry.cities : [[countryCapital(def.id), 0]];
    const capInfo = entry.capital || [countryCapital(def.id), 0, -1];
    const regions = [];
    let capital = null;
    for (let i = 0; i < source.length; i++) {
      const item = source[i];
      const key = def.id + ":" + i;
      regions.push({
        key: key,
        city: item[0],
        pop: item[1] || 0,
        lat: item[2] != null ? item[2] : null,
        lon: item[3] != null ? item[3] : null,
        rank: i + 1,
        countryId: def.id,
        effects: CAPITAL_EFFECTS[key]
      });
      if (capInfo[2] === i) capital = regions[i];
    }
    if (!capital) {
      const key = def.id + ":cap";
      capital = {
        key: key,
        city: capInfo[0],
        pop: capInfo[1] || 0,
        lat: capInfo[3] != null ? capInfo[3] : null,
        lon: capInfo[4] != null ? capInfo[4] : null,
        rank: 0,
        historic: true,
        countryId: def.id,
        effects: CAPITAL_EFFECTS[key]
      };
    }
    const nation = {
      id: def.id, iso: def.iso, mapId: def.m, name: def.name, short: def.short, adj: def.adj,
      leader: def.leader, role: def.role, gov: def.gov, region: def.region, blocs: def.blocs.slice(),
      pop: def.pop, gdp: def.gdp, baseGrowth: def.growth, growthMod: 0, milGrowthMod: 0,
      mil: round1(initialMil(def)), defenseBudget: def.def, troops: def.troops,
      treasury: def.gdp * RULES.startTreasuryPct,
      stability: def.stability, baseStability: def.stability,
      approval: clamp(Math.round(42 + def.stability * 0.35), 45, 82),
      alive: true, absorbedBy: null, members: [def.id], isUnion: false,
      regions: regions,
      capitalCandidates: [],
      capitalRegion: capital.key,
      capital: capital,
      capitalEffects: capital.effects
    };
    nation.capitalCandidates = buildCapitalCandidates(nation);
    const capCand = findCapitalCandidate(nation, nation.capitalRegion);
    if (capCand) {
      nation.capital = capCand;
      nation.capitalEffects = capCand.effects;
    }
    return nation;
  }

  function powerOf(n) {
    return n.gdp + n.mil * 40 + n.pop * 0.5;
  }

  function initRelations(g) {
    const ids = g.aliveIds;
    for (let i = 0; i < ids.length; i++) {
      g.relations[ids[i]] = {};
      for (let j = 0; j < ids.length; j++) {
        if (i === j) { g.relations[ids[i]][ids[j]] = 100; continue; }
        g.relations[ids[i]][ids[j]] = baseRelation(COUNTRY_BY_ID[ids[i]], COUNTRY_BY_ID[ids[j]]);
      }
    }
  }

  function drawCountry(rng, excludeId) {
    const pool = excludeId ? DATA.countries.filter(function (c) { return c.id !== excludeId; }) : DATA.countries;
    const r = (rng || Math.random)();
    return pool[Math.min(pool.length - 1, Math.floor(r * pool.length))];
  }

  function isHuman(g, id) { return !!g && g.humanIds.indexOf(id) !== -1; }
  function HP(g, pid) { return g.players[pid || g.playerId]; }
  function aliveHumans(g) {
    return g.humanIds.filter(function (id) {
      const n = g.nations[id];
      return !!(n && n.alive);
    });
  }

  function defineHumanAliases(g) {
    ["pc", "laws", "stats", "missions", "offer", "offerCooldownPulse"].forEach(function (key) {
      Object.defineProperty(g, key, {
        enumerable: true,
        configurable: true,
        get: function () { const h = g.players[g.playerId]; return h ? h[key] : undefined; },
        set: function (v) { const h = g.players[g.playerId]; if (h) h[key] = v; }
      });
    });
  }

  function createGame(playerIds, opts) {
    opts = opts || {};
    const rawIds = Array.isArray(playerIds) ? playerIds.slice() : [playerIds];
    const humanIds = [];
    rawIds.forEach(function (id) {
      if (!COUNTRY_BY_ID[id]) throw new Error("Unknown country: " + id);
      if (humanIds.indexOf(id) === -1) humanIds.push(id);
    });
    if (!humanIds.length) throw new Error("At least one player country is required.");
    const playerId = humanIds[0];
    const def = COUNTRY_BY_ID[playerId];
    const g = {
      rng: typeof opts.rng === "function" ? opts.rng : Math.random,
      phase: "decade",
      result: null,
      elapsed: 0,
      year: 0,
      tension: RULES.tensionStart,
      totalSeconds: 0,
      battleTimer: 0,
      pulseTimer: 0,
      pulses: 0,
      pcCap: RULES.pcCap,
      playerId: playerId,
      humanIds: humanIds,
      players: {},
      nations: {},
      aliveIds: [],
      relations: {},
      trades: {},
      wars: [],
      warSeq: 0,
      truces: {},
      finalThree: null,
      spectating: false,
      fallenName: null,
      fallenReason: null,
      territory: {},
      events: [],
      dilemmaQueue: [],
      dilemmasUsed: {},
      neutralDecks: {},
      pendingEffects: [],
      _seq: 0,
      startCountryName: def.name,
      startGdp: def.gdp,
      startPop: def.pop,
      lastPlayerGrowth: def.growth
    };
    humanIds.forEach(function (hid, idx) {
      const cdef = COUNTRY_BY_ID[hid];
      g.players[hid] = {
        id: hid,
        label: humanIds.length > 1 ? "Player " + (idx + 1) : "Player",
        pc: RULES.pcStart,
        laws: [],
        stats: { laws: 0, warsDeclared: 0, warsWon: 0, unions: 0, annexed: 0, battles: 0, mobilizations: 0 },
        missions: {},
        offer: null,
        offerCooldownPulse: 0,
        lastGrowth: cdef.growth,
        startName: cdef.name,
        startGdp: cdef.gdp,
        startPop: cdef.pop,
        eliminated: false,
        eliminatedReason: null
      };
    });
    defineHumanAliases(g);
    DATA.countries.forEach(function (c) {
      const n = makeNation(c);
      g.nations[c.id] = n;
      g.aliveIds.push(c.id);
      g.territory[c.m] = c.id;
    });
    initRelations(g);
    const p = g.nations[playerId];
    g.startGdp = p.gdp;
    g.startPop = p.pop;
    if (humanIds.length === 1) {
      emit(g, "player", "You take office as leader of " + p.name + ". Your ten-year mandate begins.", { toast: false });
    } else {
      emit(g, "player", humanIds.map(function (hid, i) {
        return "Player " + (i + 1) + " takes office as leader of " + g.nations[hid].name + ".";
      }).join(" ") + " The ten-year mandates begin.", { toast: false });
    }
    return g;
  }

  function setActivePlayer(g, id) {
    if (!g || !isHuman(g, id)) return false;
    const n = g.nations[id];
    if (!n || !n.alive) return false;
    g.playerId = id;
    return true;
  }

  function emit(g, kind, text, extra) {
    const ev = Object.assign({}, extra || {}, {
      seq: ++g._seq,
      kind: kind,
      text: text,
      year: RULES.startYear + Math.min(g.year, RULES.totalYears)
    });
    g.events.push(ev);
    return ev;
  }

  function rel(g, a, b) {
    return (g.relations[a] && g.relations[a][b]) || 0;
  }
  function changeRel(g, a, b, delta) {
    if (a === b) return;
    const next = clamp(Math.round(rel(g, a, b) + delta), -100, 100);
    if (!g.relations[a]) g.relations[a] = {};
    if (!g.relations[b]) g.relations[b] = {};
    g.relations[a][b] = next;
    g.relations[b][a] = next;
  }
  function setRel(g, a, b, value) {
    const next = clamp(Math.round(value), -100, 100);
    if (!g.relations[a]) g.relations[a] = {};
    if (!g.relations[b]) g.relations[b] = {};
    g.relations[a][b] = next;
    g.relations[b][a] = next;
  }

  function hasTrade(g, a, b) { return !!g.trades[pairKey(a, b)]; }
  function tradePartners(g, id) {
    const out = [];
    for (const key in g.trades) {
      const parts = key.split("|");
      if (parts[0] === id) out.push(parts[1]);
      else if (parts[1] === id) out.push(parts[0]);
    }
    return out;
  }

  function warAmong(g, id) {
    for (let i = 0; i < g.wars.length; i++) {
      const w = g.wars[i];
      if (w.attackerId === id || w.defenderId === id) return w;
    }
    return null;
  }
  function atWar(g, id) { return !!warAmong(g, id); }
  function findWar(g, a, b) {
    for (let i = 0; i < g.wars.length; i++) {
      const w = g.wars[i];
      if ((w.attackerId === a && w.defenderId === b) || (w.attackerId === b && w.defenderId === a)) return w;
    }
    return null;
  }
  function getPlayerWar(g, pid) {
    pid = pid || g.playerId;
    for (let i = 0; i < g.wars.length; i++) {
      const w = g.wars[i];
      if (w.attackerId === pid || w.defenderId === pid) return w;
    }
    return null;
  }
  function warInvolvesHuman(g, war) { return isHuman(g, war.attackerId) || isHuman(g, war.defenderId); }
  function warSideFor(war, pid) { return war.attackerId === pid ? "attacker" : war.defenderId === pid ? "defender" : null; }
  function warAdv(war, pid) { return war.attackerId === pid ? war.score : 100 - war.score; }
  function warEnemyId(war, pid) { return war.attackerId === pid ? war.defenderId : war.attackerId; }

  function capturedCitiesFor(target, push) {
    if (!target || !target.regions || push <= 0) return [];
    const count = Math.min(target.regions.length, Math.floor(push * 10));
    if (count <= 0) return [];
    const sorted = target.regions.slice().sort(function (a, b) {
      return (a.pop || 0) - (b.pop || 0) || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
    });
    return sorted.slice(0, count).map(function (c) {
      return {
        key: c.key, city: c.city, pop: c.pop,
        lat: c.lat != null ? c.lat : null,
        lon: c.lon != null ? c.lon : null,
        rank: c.rank, countryId: c.countryId
      };
    });
  }

  function warFront(g, war) {
    if (!war) return null;
    const attPush = Math.max(0, (war.score - 50) / 50);
    const defPush = Math.max(0, (50 - war.score) / 50);
    const att = g.nations[war.attackerId];
    const def = g.nations[war.defenderId];
    return {
      score: war.score,
      ticks: war.ticks,
      attackerId: war.attackerId,
      defenderId: war.defenderId,
      attackerAdv: Math.round(war.score),
      defenderAdv: Math.round(100 - war.score),
      attackerPush: attPush,
      defenderPush: defPush,
      attackerPushPct: Math.round(attPush * 100),
      defenderPushPct: Math.round(defPush * 100),
      attackerCaptured: capturedCitiesFor(def, attPush),
      defenderCaptured: capturedCitiesFor(att, defPush)
    };
  }

  function hasTruce(g, a, b) {
    // In the final showdown there is no third power to hide behind: truces no longer hold.
    if (g.aliveIds.length <= 2) return false;
    const t = g.truces[pairKey(a, b)];
    if (!t) return false;
    const now = g.phase === "decade" ? g.elapsed : g.pulses;
    return t.phase === g.phase && now < t.until;
  }
  function truceLeft(g, a, b) {
    if (g.aliveIds.length <= 2) return 0;
    const t = g.truces[pairKey(a, b)];
    if (!t) return 0;
    const now = g.phase === "decade" ? g.elapsed : g.pulses;
    if (t.phase !== g.phase) return 0;
    return Math.max(0, t.until - now);
  }

  function fail(message) { return { ok: false, message: message, tone: "warn" }; }
  function okay(message, tone) { return { ok: true, message: message, tone: tone || "success" }; }

  function tradeBonus(g, id) {
    return Math.min(RULES.tradeMaxPartners, tradePartners(g, id).length) * RULES.tradeGrowth;
  }

  function growthRate(g, n, yearIndex) {
    const taper = 1 - 0.012 * yearIndex;
    let growth = n.baseGrowth * taper + (n.growthMod || 0) + tradeBonus(g, n.id);
    if (n.capitalEffects) growth += n.capitalEffects.growth;
    if (atWar(g, n.id)) growth -= 1.0;
    if (n.stability < 35) growth -= 0.8;
    return clamp(growth, -8, 12);
  }
  function forecastGrowth(g, n) {
    return growthRate(g, n, clamp(g.year, 0, RULES.totalYears - 1));
  }
  function pcPerYear(n) {
    return RULES.pcPerYear + (n.approval >= 65 ? 2 : 0) + (n.stability >= 75 ? 2 : 0);
  }

  // ───────────────────────────── Clockwork ─────────────────────────────

  function update(g, dt) {
    if (!g || g.phase === "ended" || !(dt > 0)) return;
    dt = Math.min(dt, 2);
    g.totalSeconds += dt;

    if (g.phase === "decade") {
      g.battleTimer += dt;
      let guard = 0;
      while (g.phase === "decade" && g.battleTimer >= RULES.decadeBattleSeconds && guard++ < 50) {
        g.battleTimer -= RULES.decadeBattleSeconds;
        const wars = g.wars.slice();
        for (let i = 0; i < wars.length; i++) {
          if (g.phase !== "decade") break;
          advanceWar(g, wars[i], "decade");
        }
      }
      if (g.phase !== "decade") return;

      g.elapsed += dt;
      g.tension = clamp(RULES.tensionStart + (g.elapsed / RULES.decadeSeconds) * (100 - RULES.tensionStart), 0, 100);
      let yearGuard = 0;
      while (g.phase === "decade" && g.elapsed >= (g.year + 1) * RULES.yearSeconds && yearGuard++ < 20) {
        advanceYear(g);
      }
    } else if (g.phase === "upheaval") {
      g.pulseTimer += dt;
      let pulseGuard = 0;
      while (g.phase === "upheaval" && g.pulseTimer >= RULES.upheavalPulseSeconds && pulseGuard++ < 20) {
        g.pulseTimer -= RULES.upheavalPulseSeconds;
        upheavalPulse(g);
      }
    }
  }

  function findDilemmaDef(id) {
    const list = DATA.dilemmas || [];
    for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function pickWarDilemma(g) {
    const base = (DATA.dilemmas || []).filter(function (d) { return !!d.war; });
    if (!base.length) return null;
    let pool = base.filter(function (d) { return !g.dilemmasUsed[d.id]; });
    if (!pool.length) {
      for (let i = 0; i < base.length; i++) g.dilemmasUsed[base[i].id] = false;
      pool = base.slice();
    }
    const pick = pool[Math.min(pool.length - 1, Math.floor(g.rng() * pool.length))];
    g.dilemmasUsed[pick.id] = true;
    return pick;
  }

  // Neutral mode keeps a per-leader run deck: 3 cards will be shown, 7 stay in reserve,
  // drawn from a larger shuffled neutral pool so every run plays differently.
  function ensureNeutralDeck(g, hid) {
    if (!g.neutralDecks) g.neutralDecks = {};
    if (g.neutralDecks[hid]) return g.neutralDecks[hid];
    const pool = (DATA.dilemmas || []).filter(function (d) { return !d.war; }).map(function (d) { return d.id; });
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(g.rng() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return (g.neutralDecks[hid] = {
      active: pool.slice(0, 3),
      backup: pool.slice(3, 10),
      shown: 0
    });
  }

  function drawNeutralDilemma(g, hid) {
    const deck = ensureNeutralDeck(g, hid);
    if (deck.shown >= 3) return null;
    let id = deck.active.shift();
    if (!id) id = deck.backup.shift();
    if (!id) return null;
    const def = findDilemmaDef(id);
    if (!def) return null;
    deck.shown += 1;
    return def;
  }

  function maybeQueueDilemma(g) {
    if (!(DATA.dilemmas && DATA.dilemmas.length) || g.phase !== "decade" || g.year >= RULES.totalYears) return;
    if (!g.dilemmaQueue) g.dilemmaQueue = [];
    for (let hi = 0; hi < g.humanIds.length; hi++) {
      const hid = g.humanIds[hi];
      const n = g.nations[hid];
      if (!n || !n.alive) continue;
      const years = g.humanIds.length > 1 ? [1 + hi, 4 + hi, 7 + hi] : [1, 3, 5, 7];
      if (years.indexOf(g.year) === -1) continue;
      if (g.dilemmaQueue.some(function (q) { return q.playerId === hid; })) continue;
      const pick = warAmong(g, hid) ? pickWarDilemma(g) : drawNeutralDilemma(g, hid);
      if (pick) g.dilemmaQueue.push({ playerId: hid, id: pick.id });
    }
  }

  function maybeQueueWarDilemma(g, war) {
    if (!(DATA.dilemmas && DATA.dilemmas.length) || g.spectating || g.result) return;
    if (!g.dilemmaQueue) g.dilemmaQueue = [];
    const sides = [];
    if (isHuman(g, war.attackerId)) sides.push(war.attackerId);
    if (isHuman(g, war.defenderId) && sides.indexOf(war.defenderId) === -1) sides.push(war.defenderId);
    for (let i = 0; i < sides.length; i++) {
      const hid = sides[i];
      const n = g.nations[hid];
      if (!n || !n.alive) continue;
      if (g.dilemmaQueue.some(function (q) { return q.playerId === hid; })) continue;
      const pick = pickWarDilemma(g);
      if (pick) g.dilemmaQueue.push({ playerId: hid, id: pick.id });
    }
  }

  function dilemmaEffectLines(fx) {
    fx = fx || {};
    const good = [], bad = [];
    if (fx.approval) {
      if (fx.approval > 0) good.push("+" + fx.approval + " approval");
      else bad.push("−" + Math.abs(fx.approval) + " approval");
    }
    if (fx.stability) {
      if (fx.stability > 0) good.push("+" + fx.stability + " stability");
      else bad.push("−" + Math.abs(fx.stability) + " stability");
    }
    if (fx.growth) {
      const g = Math.abs(fx.growth).toFixed(2);
      if (fx.growth > 0) good.push("+" + g + " pp growth / yr");
      else bad.push("−" + g + " pp growth / yr");
    }
    if (fx.treasuryPct) {
      const pct = Math.abs(fx.treasuryPct * 100).toFixed(1);
      if (fx.treasuryPct > 0) good.push("+" + pct + "% of GDP to treasury");
      else bad.push("−" + pct + "% of GDP from treasury");
    }
    if (fx.pc) {
      if (fx.pc > 0) good.push("+" + fx.pc + " political capital");
      else bad.push("−" + Math.abs(fx.pc) + " political capital");
    }
    if (fx.warPush) {
      if (fx.warPush > 0) good.push("+" + fx.warPush + " war momentum");
      else bad.push("−" + Math.abs(fx.warPush) + " war momentum");
    }
    if (fx.relAll) {
      if (fx.relAll > 0) good.push("Relations with all nations +" + fx.relAll);
      else bad.push("Relations with all nations −" + Math.abs(fx.relAll));
    }
    return { good: good.join(" · "), bad: bad.join(" · ") };
  }

  function peekDilemma(g, playerId) {
    if (!g || !g.dilemmaQueue) return null;
    const pid = playerId || g.playerId;
    for (let i = 0; i < g.dilemmaQueue.length; i++) {
      if (g.dilemmaQueue[i].playerId !== pid) continue;
      const def = findDilemmaDef(g.dilemmaQueue[i].id);
      if (def) return { item: g.dilemmaQueue[i], event: def };
    }
    return null;
  }

  function applyDilemmaEffects(g, n, fx) {
    fx = fx || {};
    if (fx.approval) n.approval = clamp(n.approval + fx.approval, 0, 100);
    if (fx.stability) n.stability = clamp(n.stability + fx.stability, 0, 100);
    if (fx.growth) n.growthMod = (n.growthMod || 0) + fx.growth;
    if (fx.treasuryPct) n.treasury = Math.max(0, n.treasury + n.gdp * fx.treasuryPct);
    if (fx.pc) {
      const h = HP(g, n.id);
      if (h) h.pc = clamp(h.pc + fx.pc, 0, g.pcCap);
    }
    if (fx.warPush) {
      const war = warAmong(g, n.id);
      if (war) {
        const dir = warSideFor(war, n.id) === "attacker" ? 1 : -1;
        war.score = clamp(war.score + fx.warPush * dir, 1, 99);
      }
    }
    if (fx.relAll) {
      const ids = g.aliveIds.slice();
      for (let i = 0; i < ids.length; i++) {
        if (ids[i] !== n.id) changeRel(g, n.id, ids[i], fx.relAll);
      }
    }
  }

  function resolveDilemma(g, id, optionIndex) {
    const p = g.nations[g.playerId];
    if (!p || !p.alive) return fail("No nation to govern.");
    if (!g.dilemmaQueue) g.dilemmaQueue = [];
    let idx = -1;
    for (let i = 0; i < g.dilemmaQueue.length; i++) {
      if (g.dilemmaQueue[i].playerId === g.playerId) { idx = i; break; }
    }
    if (idx === -1 || g.dilemmaQueue[idx].id !== id) return fail("That decision is no longer waiting.");
    const def = findDilemmaDef(id);
    if (!def) return fail("Unknown decision.");
    const opt = def.options[Number(optionIndex)];
    if (!opt) return fail("Pick one of the options.");
    g.dilemmaQueue.splice(idx, 1);
    applyDilemmaEffects(g, p, opt.effects);
    if (opt.later && opt.delay) {
      const delay = Math.max(1, Number(opt.delay) || 1);
      g.pendingEffects = g.pendingEffects || [];
      g.pendingEffects.push({
        playerId: p.id,
        dueYear: Math.min(RULES.totalYears, g.year + delay),
        years: delay,
        effects: opt.later,
        title: def.title,
        note: opt.laterNote || ""
      });
    }
    const result = opt.result || "The nation moves on.";
    emit(g, "dilemma", `${def.title}: ${result}`);
    checkCollapse(g);
    return okay(result);
  }

  function processPendingEffects(g) {
    if (!g.pendingEffects || !g.pendingEffects.length) return;
    const due = [];
    const rest = [];
    for (let i = 0; i < g.pendingEffects.length; i++) {
      const pe = g.pendingEffects[i];
      if (pe.dueYear <= g.year) due.push(pe);
      else rest.push(pe);
    }
    g.pendingEffects = rest;
    let applied = false;
    for (let i = 0; i < due.length; i++) {
      const pe = due[i];
      const n = g.nations[pe.playerId];
      if (!n || !n.alive) continue;
      applyDilemmaEffects(g, n, pe.effects);
      applied = true;
      const lines = dilemmaEffectLines(pe.effects);
      const bits = [];
      if (lines.good) bits.push("Good: " + lines.good);
      if (lines.bad) bits.push("Bad: " + lines.bad);
      const yrs = pe.years + " year" + (pe.years > 1 ? "s" : "");
      const toastText = yrs + " later — follow-up to \"" + pe.title + "\": " + (lines.good || lines.bad);
      emit(g, "dilemma", `Follow-up to "${pe.title}" (${yrs} after your decision)${pe.note ? " — " + pe.note : ""}. ${bits.join(". ")}.`, {
        toast: pe.playerId === g.playerId,
        tone: "info",
        toastText: toastText
      });
    }
    if (applied) checkCollapse(g);
  }

  function advanceYear(g) {
    g.year += 1;
    const yearIndex = g.year - 1;
    runYearEconomy(g, yearIndex);
    if (g.result) return;
    processPendingEffects(g);
    if (g.result) return;
    if (g.year >= RULES.totalYears) {
      triggerUpheaval(g);
      return;
    }
    const headline = DATA.headlines[Math.min(DATA.headlines.length - 1, g.year - 1)];
    let yearText;
    if (g.humanIds.length > 1) {
      const parts = aliveHumans(g).map(function (hid) {
        const n = g.nations[hid];
        const h = HP(g, hid);
        return `${h.label} ${n.name}: GDP ${fmtMoney(n.gdp)} (${fmtSignedPct(h.lastGrowth)}), approval ${Math.round(n.approval)}%`;
      });
      yearText = `${RULES.startYear + g.year} · Year ${g.year + 1} of 10 begins — ${parts.join(" · ")}.`;
    } else {
      const p = g.nations[g.playerId];
      yearText = `${RULES.startYear + g.year} · Year ${g.year + 1} of 10 begins — GDP ${fmtMoney(p.gdp)} (${fmtSignedPct(g.lastPlayerGrowth)}), approval ${Math.round(p.approval)}%, treasury ${fmtMoney(p.treasury)}.`;
    }
    emit(
      g, "year",
      yearText,
      { banner: true, bannerYear: RULES.startYear + g.year, bannerSub: `YEAR ${g.year + 1} OF 10` }
    );
    emit(g, "world", headline);
    maybeQueueDilemma(g);
  }

  function runYearEconomy(g, yearIndex) {
    if (g.spectating) return;
    const ids = g.aliveIds.slice();
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      const n = g.nations[id];
      if (!n || !n.alive) continue;
      const growth = growthRate(g, n, yearIndex);
      const human = isHuman(g, id);
      if (human) {
        HP(g, id).lastGrowth = growth;
        if (id === g.playerId) g.lastPlayerGrowth = growth;
      }
      n.gdp = Math.max(0.5, n.gdp * (1 + growth / 100));
      n.treasury += n.gdp * RULES.treasuryRate;
      const capMil = human && n.capitalEffects ? (n.capitalEffects.mil || 0) : 0;
      n.mil = Math.min(160, n.mil * (1.022 + (n.milGrowthMod || 0) + capMil));
      n.troops = n.troops * 1.006;

      if (human) {
        let st = n.stability + (n.baseStability - n.stability) * 0.08;
        let ap = n.approval + ((46 + (n.stability - 50) * 0.4) - n.approval) * 0.08;
        const ce = n.capitalEffects;
        if (ce) {
          st += ce.stability;
          ap += ce.approval;
          if (ce.treasuryPct) n.treasury += n.gdp * ce.treasuryPct;
        }
        if (atWar(g, id)) { st -= 1.5; ap -= 2; }
        if (ap < 25) st -= 2;
        n.stability = clamp(st, 0, 100);
        n.approval = clamp(ap, 0, 100);
        const h = HP(g, id);
        h.pc = Math.min(g.pcCap, h.pc + pcPerYear(n));
      } else {
        let st = n.stability + (n.baseStability - n.stability) * 0.07;
        if (atWar(g, id)) st -= 1.2;
        n.stability = clamp(st, 5, 100);
      }
    }
    const humans = g.humanIds.slice();
    for (let i = 0; i < humans.length; i++) {
      const hid = humans[i];
      const n = g.nations[hid];
      if (!n || !n.alive) continue;
      if (n.stability <= 0) {
        const why = "Mass unrest toppled your government as stability collapsed.";
        if (g.humanIds.length === 1) { defeat(g, why); return; }
        removeFallenNation(g, hid);
        handleHumanFallen(g, hid, why);
        if (g.result || g.phase === "ended") return;
      }
    }
  }

  function triggerUpheaval(g) {
    if (g.phase === "ended") return;
    g.phase = "upheaval";
    g.year = RULES.totalYears;
    g.elapsed = RULES.decadeSeconds;
    g.tension = 100;
    g.battleTimer = 0;
    g.pulseTimer = 0;
    g.pulses = 0;
    g.humanIds.forEach(function (hid) {
      const h = HP(g, hid);
      h.offer = null;
      h.offerCooldownPulse = 3;
      h.missions = {};
      h.pc = Math.min(g.pcCap, h.pc + RULES.pcUpheavalBonus);
    });
    emit(g, "upheaval", g.humanIds.length > 1
      ? "THE GREAT UPHEAVAL BEGINS — the ten-year mandates have expired. Every border is now in play."
      : "THE GREAT UPHEAVAL BEGINS — your ten-year mandate has expired. Every border is now in play.", { toast: false });
    tryAIUnion(g, true);
    startBestAIWar(g);
    startBestAIWar(g);
  }

  function upheavalPulse(g) {
    if (g.phase !== "upheaval") return;
    g.pulses += 1;

    g.humanIds.forEach(function (hid) {
      const h = HP(g, hid);
      if (h.offer && h.offer.expiresPulse <= g.pulses) {
        const c = g.nations[h.offer.fromId];
        h.offer = null;
        h.offerCooldownPulse = g.pulses + 3;
        if (c) emit(g, "world", g.humanIds.length > 1
          ? `${c.name}'s union offer to ${g.nations[hid].name} expired.`
          : `${c.name}'s union offer expired.`);
      }
      h.pc = Math.min(g.pcCap, h.pc + RULES.pcPerPulse);
    });

    const warsNow = g.wars.slice();
    for (let i = 0; i < warsNow.length; i++) {
      if (g.phase !== "upheaval") return;
      if (g.wars.indexOf(warsNow[i]) === -1) continue;
      advanceWar(g, warsNow[i], "upheaval");
    }
    if (g.phase !== "upheaval") return;

    if (g.aliveIds.length <= RULES.finalTarget) {
      finalizeGame(g);
      return;
    }
    spawnConflicts(g);
    if (g.phase !== "upheaval") return;
    if (!g.spectating && g.aliveIds.length > 5) {
      g.humanIds.forEach(function (hid) { maybeGenerateOfferFor(g, hid); });
    }
  }

  // ───────────────────────────── World director (Upheaval) ─────────────────────────────

  function offerFromAnyHuman(g, id) {
    for (let i = 0; i < g.humanIds.length; i++) {
      const h = g.players[g.humanIds[i]];
      if (h && h.offer && h.offer.fromId === id) return true;
    }
    return false;
  }

  function pickHumanTarget(g, list) {
    if (!list.length) return null;
    if (list.length === 1) return list[0];
    return list[Math.floor(g.rng() * list.length)];
  }

  function spawnConflicts(g) {
    const count = g.aliveIds.length;
    if (count <= RULES.finalTarget) {
      finalizeGame(g);
      return;
    }
    if (g.spectating) {
      // AI-only endgame: the last two/three powers must settle it on the battlefield.
      if ((count === 2 || count === 3) && g.wars.length === 0) {
        if (!startBestAIWar(g, { ignoreDistance: true, ignorePacts: true }) && count === 2) {
          startAIWar(g, g.aliveIds[0], g.aliveIds[1]);
        }
      }
      if (count <= 3) return;
    }
    const humansAlive = aliveHumans(g);
    const humanWar = humansAlive.some(function (hid) { return !!warAmong(g, hid); });
    const aiWars = g.wars.filter(function (w) { return !warInvolvesHuman(g, w); }).length;

    // Final showdown: the last two nations must settle it on the battlefield.
    if (count === 2) {
      if (g.wars.length === 0) {
        const ids = g.aliveIds.slice();
        const h0 = isHuman(g, ids[0]);
        const h1 = isHuman(g, ids[1]);
        if (h0 && h1) {
          startAIWar(g, ids[0], ids[1]);
        } else if (h0 || h1) {
          const hid = h0 ? ids[0] : ids[1];
          const aiId = h0 ? ids[1] : ids[0];
          if (!maybeAIOnHuman(g, hid, true)) startAIWar(g, aiId, hid);
        }
      }
      return;
    }

    // Last three: either the two AI powers fight each other, or one of them turns on a player.
    if (count === 3) {
      if (g.wars.length === 0) {
        if (humansAlive.length && !humanWar && g.rng() < 0.55) {
          if (maybeAIOnHuman(g, pickHumanTarget(g, humansAlive), true)) return;
        }
        if (startBestAIWar(g)) return;
        if (humansAlive.length && !humanWar) {
          if (maybeAIOnHuman(g, pickHumanTarget(g, humansAlive), true)) return;
        }
        if (tryAIUnion(g, false)) return;
        // Endgame deadlock breaker: the last three must settle the world.
        if (!startBestAIWar(g, { ignoreDistance: true, ignorePacts: true }) && g.wars.length === 0) {
          startAIWar(g, g.aliveIds[0], g.aliveIds[1]);
        }
      }
      return;
    }

    if (count === 4) {
      if (g.wars.length === 0) {
        if (humansAlive.length && !humanWar) {
          if (maybeAIOnHuman(g, pickHumanTarget(g, humansAlive), true)) return;
        }
        if (startBestAIWar(g)) return;
        if (tryAIUnion(g, false)) return;
        if (!startBestAIWar(g, { ignoreDistance: true, ignorePacts: true }) && g.wars.length === 0 && g.aliveIds.length >= 2) {
          startAIWar(g, g.aliveIds[0], g.aliveIds[1]);
        }
      } else if (g.wars.length === 1 && humanWar && g.pulses % 2 === 0) {
        // Let the other two AI powers settle their own rivalry while a player fights.
        startBestAIWar(g);
      }
      return;
    }

    const targetAIWars = count > 14 ? 3 : 2;
    if (aiWars < targetAIWars) {
      if (!startBestAIWar(g)) {
        if (count <= 6) {
          if (!tryAIUnion(g, false) && g.wars.length === 0) {
            startBestAIWar(g, { ignoreDistance: true, ignorePacts: true });
          }
        }
      }
    }
    if (count > 5 && g.pulses % 6 === 0) tryAIUnion(g, false);
    if (count <= 5 && g.wars.length === 0 && g.pulses % 3 === 0) tryAIUnion(g, false);
    if (g.pulses >= 3) {
      humansAlive.forEach(function (hid) {
        if (!warAmong(g, hid)) maybeAIOnHuman(g, hid, false);
      });
    }
  }

  function startBestAIWar(g, opts) {
    opts = opts || {};
    const endgame = g.aliveIds.length <= 3;
    const ignoreDistance = !!opts.ignoreDistance || endgame;
    const ignorePacts = !!opts.ignorePacts || endgame;
    const free = g.aliveIds.filter(function (id) { return !isHuman(g, id) && !warAmong(g, id); });
    if (free.length < 2) return false;
    let best = null;
    let bestScore = -Infinity;
    for (let i = 0; i < free.length; i++) {
      for (let j = 0; j < free.length; j++) {
        if (i === j) continue;
        const a = g.nations[free[i]];
        const d = g.nations[free[j]];
        if (hasTruce(g, a.id, d.id)) continue;
        if (!ignorePacts && arePacted(a, d)) continue;
        const dist = nationDistanceKm(g, a.id, d.id);
        if (!ignoreDistance && dist > RULES.warMaxDistanceKm) continue;
        const ratio = powerOf(a) / Math.max(1, powerOf(d));
        if (ratio < 1.04) continue;
        const r = rel(g, a.id, d.id);
        const score = Math.min(ratio, 3.2) * 14
          + (a.region === d.region ? 12 : 0)
          + Math.max(0, -r) * 0.15
          - Math.max(0, r) * 0.08
          + (RULES.warMaxDistanceKm - Math.min(dist, RULES.warMaxDistanceKm)) / 1000 * 2.2
          + g.rng() * 14;
        if (score > bestScore) { bestScore = score; best = [a.id, d.id]; }
      }
    }
    if (!best) {
      for (let i = 0; i < free.length && !best; i++) {
        for (let j = 0; j < free.length; j++) {
          if (i === j) continue;
          const a = g.nations[free[i]];
          const d = g.nations[free[j]];
          if (hasTruce(g, a.id, d.id)) continue;
          if (!ignorePacts && arePacted(a, d)) continue;
          if (!ignoreDistance && nationDistanceKm(g, a.id, d.id) > RULES.warMaxDistanceKm) continue;
          if (powerOf(a) >= powerOf(d)) { best = [a.id, d.id]; break; }
        }
      }
    }
    if (!best) return false;
    startAIWar(g, best[0], best[1]);
    return true;
  }

  function startAIWar(g, attackerId, defenderId) {
    const a = g.nations[attackerId];
    const d = g.nations[defenderId];
    if (!a || !d || !a.alive || !d.alive) return null;
    if (warAmong(g, attackerId) || warAmong(g, defenderId)) return null;
    setRel(g, attackerId, defenderId, -100);
    const attHuman = isHuman(g, attackerId);
    const defHuman = isHuman(g, defenderId);
    const war = {
      id: ++g.warSeq, attackerId: attackerId, defenderId: defenderId,
      score: RULES.warScoreStart,
      startedPhase: g.phase, ticks: 0, mobilizeReadyAt: 0
    };
    g.wars.push(war);
    if (defHuman) {
      const dh = HP(g, defenderId);
      if (dh && dh.offer) { dh.offer = null; dh.offerCooldownPulse = g.pulses + 4; }
    }
    if (attHuman && defHuman) {
      emit(g, "war", `${HP(g, attackerId).label} (${a.name}) declared war on ${HP(g, defenderId).label} (${d.name}).`, { toast: true, tone: "danger" });
    } else if (defHuman) {
      if (g.humanIds.length === 1) {
        emit(g, "war", `${a.name} has declared war on you. Your nation is under attack.`, { toast: true, tone: "danger" });
      } else {
        emit(g, "war", `${a.name} has declared war on ${d.name} (${HP(g, defenderId).label}).`, { toast: true, tone: "danger" });
      }
    } else if (attHuman) {
      emit(g, "war", `${HP(g, attackerId).label} (${a.name}) declared war on ${d.name}.`);
    } else {
      emit(g, "war", `${a.name} declared war on ${d.name}.`);
    }
    return war;
  }

  function tryAIUnion(g, force) {
    const free = g.aliveIds.filter(function (id) { return !isHuman(g, id) && !warAmong(g, id); });
    if (free.length < 2) return false;
    const cands = [];
    for (let i = 0; i < free.length; i++) {
      for (let j = i + 1; j < free.length; j++) {
        const a = g.nations[free[i]];
        const b = g.nations[free[j]];
        if (!a.alive || !b.alive) continue;
        if (hasTruce(g, a.id, b.id)) continue;
        if (isNemesisPair(g, a.id, b.id)) continue;
        const dist = nationDistanceKm(g, a.id, b.id);
        if (dist > RULES.unionMaxDistanceKm) continue;
        if (offerFromAnyHuman(g, a.id) || offerFromAnyHuman(g, b.id)) continue;
        const r = rel(g, a.id, b.id);
        if (r < RULES.unionRelUpheaval) continue;
        let shared = 0;
        for (const k in REL_WEIGHTS) {
          if (a.blocs.indexOf(k) !== -1 && b.blocs.indexOf(k) !== -1) shared += 1;
        }
        let score = r + shared * 8
          + (a.region === b.region ? 10 : 0)
          + (arePacted(a, b) ? 12 : 0)
          + (RULES.unionMaxDistanceKm - dist) / 1000 * 2.2
          + g.rng() * 18;
        if (powerOf(a) > 9000 && powerOf(b) > 9000) score -= 30;
        cands.push({ a: a.id, b: b.id, score: score });
      }
    }
    if (!cands.length) return false;
    cands.sort(function (x, y) { return y.score - x.score; });
    let pick = cands[0];
    if (!force && cands.length > 1) {
      const top = cands.slice(0, Math.min(3, cands.length));
      pick = top[Math.floor(g.rng() * top.length)];
    }
    const na = g.nations[pick.a];
    const nb = g.nations[pick.b];
    const winnerId = powerOf(na) >= powerOf(nb) ? na.id : nb.id;
    const loserId = winnerId === na.id ? nb.id : na.id;
    formAIUnion(g, winnerId, loserId);
    return true;
  }

  function formAIUnion(g, winnerId, loserId) {
    const w = g.nations[winnerId];
    const l = g.nations[loserId];
    const wName = w.name;
    const lName = l.name;
    annex(g, winnerId, loserId, { type: "union" });
    emit(g, "union", `${wName} and ${lName} formed the ${w.name}, led by ${w.leader}.`);
    afterMergeCheck(g);
  }

  function maybeAIOnHuman(g, pid, force) {
    if (g.spectating || g.phase !== "upheaval") return false;
    const p = g.nations[pid];
    if (!p || !p.alive) return false;
    if (getPlayerWar(g, pid)) return false;
    const h = HP(g, pid);
    const endgame = g.aliveIds.length <= 3;
    const free = g.aliveIds.filter(function (id) {
      if (isHuman(g, id) || warAmong(g, id) || hasTruce(g, id, pid)) return false;
      if (h && h.offer && h.offer.fromId === id) return false;
      const n = g.nations[id];
      if (!endgame && arePacted(n, p)) return false;
      if (!endgame && nationDistanceKm(g, id, pid) > RULES.warMaxDistanceKm) return false;
      return true;
    });
    if (!free.length) return false;
    const pPow = Math.max(1, powerOf(p));
    const pool = free.map(function (id) {
      const n = g.nations[id];
      const ratio = powerOf(n) / pPow;
      const r = rel(g, id, pid);
      const dist = nationDistanceKm(g, id, pid);
      const score = 100 - Math.abs(Math.log(Math.max(0.05, ratio))) * 38
        + (n.region === p.region ? 10 : 0)
        + Math.max(0, -r) * 0.12
        - Math.max(0, r) * 0.25
        + (RULES.warMaxDistanceKm - Math.min(dist, RULES.warMaxDistanceKm)) / 1000 * 2
        + g.rng() * 24;
      return { id: id, ratio: ratio, score: score };
    }).sort(function (x, y) { return y.score - x.score; });

    let pick = pool[0];
    const fair = pool.filter(function (x) { return x.ratio <= 2.2 && x.ratio >= 0.4; });
    const late = g.aliveIds.length <= 5;
    if (fair.length && !late) pick = fair[0];

    if (!force) {
      let prob = g.aliveIds.length <= 6 ? 0.5 : g.aliveIds.length <= 10 ? 0.22 : 0.08;
      if (pick.ratio > 1.9 || pick.ratio < 0.5) prob *= 0.55;
      if (g.rng() > prob) return false;
    }
    return !!startAIWar(g, pick.id, pid);
  }

  function maybeGenerateOfferFor(g, pid) {
    if (g.spectating || g.phase !== "upheaval") return false;
    const p = g.nations[pid];
    const h = HP(g, pid);
    if (!p || !p.alive || !h || h.offer || getPlayerWar(g, pid)) return false;
    if (g.pulses < h.offerCooldownPulse || g.pulses < 5) return false;
    if (g.aliveIds.length <= 5) return false;
    const pPow = Math.max(1, powerOf(p));
    const cands = [];
    for (let k = 0; k < g.aliveIds.length; k++) {
      const id = g.aliveIds[k];
      if (id === pid || isHuman(g, id)) continue;
      const n = g.nations[id];
      if (warAmong(g, id) || hasTruce(g, id, pid) || n.stability < 18) continue;
      if (isNemesisPair(g, pid, id)) continue;
      const dist = nationDistanceKm(g, pid, id);
      if (dist > RULES.unionMaxDistanceKm) continue;
      const r = rel(g, id, pid);
      if (r < RULES.unionRelUpheaval) continue;
      const ratio = powerOf(n) / pPow;
      if (ratio > 0.85) continue;
      const score = r - ratio * 25
        + (n.region === p.region ? 12 : 0)
        + (RULES.unionMaxDistanceKm - dist) / 1000 * 2
        + g.rng() * 18;
      cands.push({ id: id, score: score });
    }
    if (!cands.length) return false;
    if (g.rng() > 0.2) return false;
    cands.sort(function (a, b) { return b.score - a.score; });
    const top = cands.slice(0, Math.min(3, cands.length));
    const pick = top[Math.floor(g.rng() * top.length)];
    const c = g.nations[pick.id];
    h.offer = { fromId: c.id, expiresPulse: g.pulses + RULES.offerExpiryPulses };
    emit(g, "offer", g.humanIds.length > 1
      ? `${c.name} has voted to seek union with ${p.name} (${h.label}). Accept to absorb their nation — you stay leader.`
      : `${c.name} has voted to seek union with you. Accept to absorb their nation — you stay leader.`, { toast: true, tone: "info" });
    return true;
  }

  // ───────────────────────────── Mergers, battles, endings ─────────────────────────────

  function annex(g, winnerId, loserId, meta) {
    const w = g.nations[winnerId];
    const l = g.nations[loserId];
    if (!w || !l || !w.alive || !l.alive || winnerId === loserId) return;
    const wGdp = w.gdp, lGdp = l.gdp, wPop = w.pop, lPop = l.pop;

    if (!w.isUnion) {
      const loserLabel = l.isUnion ? l.name.replace(/ Union$/, "") : l.adj;
      w.name = `${w.adj}–${loserLabel} Union`;
      w.isUnion = true;
    }
    w.members = w.members.concat(l.members);
    // Recalculate the nation's top 10 largest cities from both countries' top lists.
    // A city outside its own country's top 10 can never reach the merged top 10.
    if (!w.regions) w.regions = [];
    const lRegions = l.regions || [];
    const pool = [];
    const seenKeys = {};
    function addCityCandidate(src) {
      if (!src || seenKeys[src.key]) return;
      seenKeys[src.key] = true;
      pool.push({
        key: src.key,
        city: src.city,
        pop: src.pop || 0,
        lat: src.lat != null ? src.lat : null,
        lon: src.lon != null ? src.lon : null,
        rank: 0,
        countryId: src.countryId,
        effects: src.effects
      });
    }
    for (let i = 0; i < w.regions.length; i++) addCityCandidate(w.regions[i]);
    for (let mi = 0; mi < lRegions.length; mi++) addCityCandidate(lRegions[mi]);
    pool.sort(function (a, b) {
      if ((b.pop || 0) !== (a.pop || 0)) return (b.pop || 0) - (a.pop || 0);
      return a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    });
    const topCities = pool.slice(0, 10);
    for (let ti = 0; ti < topCities.length; ti++) topCities[ti].rank = ti + 1;
    w.regions = topCities;
    w.capitalCandidates = buildCapitalCandidates(w);
    const capCand = findCapitalCandidate(w, w.capitalRegion);
    if (capCand) {
      w.capital = capCand;
      w.capitalEffects = capCand.effects;
    } else if (w.capital) {
      // The sitting capital stays in office even if it is no longer a candidate.
      w.capital = Object.assign({}, w.capital, { rank: 0, memberLargest: false });
      w.capitalEffects = w.capital.effects;
    }
    w.gdp = wGdp + lGdp;
    w.pop = wPop + lPop;
    w.treasury = w.treasury + l.treasury * 0.8;
    w.baseGrowth = ((wGdp * w.baseGrowth) + (lGdp * l.baseGrowth)) / Math.max(0.001, w.gdp);
    w.troops = w.troops + l.troops;
    w.defenseBudget = (w.defenseBudget || 0) + (l.defenseBudget || 0);
    w.mil = Math.min(160, w.mil + l.mil * 0.6);
    w.baseStability = Math.round(((wPop * w.baseStability) + (lPop * l.baseStability)) / Math.max(0.001, w.pop));
    w.stability = clamp(Math.round(((wPop * w.stability) + (lPop * l.stability)) / Math.max(0.001, w.pop)) - 2, 10, 95);

    if (isHuman(g, winnerId)) {
      const wh = HP(g, winnerId);
      w.approval = clamp(w.approval + 4, 0, 100);
      if (wh) {
        wh.pc = Math.min(g.pcCap, wh.pc + 4);
        wh.stats.annexed += 1;
      }
    }

    l.alive = false;
    l.absorbedBy = winnerId;
    g.aliveIds = g.aliveIds.filter(function (id) { return id !== loserId; });
    for (const mapId in g.territory) {
      if (g.territory[mapId] === loserId) g.territory[mapId] = winnerId;
    }

    // Remember the last three powers for the victory podium, even though the game now fights on to one survivor.
    if (!g.finalThree && g.aliveIds.length === RULES.podiumSize) {
      g.finalThree = g.aliveIds.map(function (id) { return snapshot(g, id); });
    }

    // The union inherits a blend of both members' relationships.
    const aliveCopy = g.aliveIds.slice();
    for (let i = 0; i < aliveCopy.length; i++) {
      const cid = aliveCopy[i];
      if (cid === winnerId) continue;
      const nr = clamp(Math.round((rel(g, winnerId, cid) * 2 + rel(g, loserId, cid)) / 3), -100, 100);
      setRel(g, winnerId, cid, nr);
    }

    // Trade agreements follow the surviving state.
    const keys = Object.keys(g.trades);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const parts = key.split("|");
      if (parts[0] === loserId || parts[1] === loserId) {
        const other = parts[0] === loserId ? parts[1] : parts[0];
        delete g.trades[key];
        if (other !== winnerId) g.trades[pairKey(winnerId, other)] = true;
      }
    }
    g.humanIds.forEach(function (hid) {
      const h = HP(g, hid);
      if (h && h.offer && h.offer.fromId === loserId) h.offer = null;
    });
    if (meta && meta.type) w.lastMergeType = meta.type;
  }

  function advanceWar(g, war, mode) {
    if (!war || g.wars.indexOf(war) === -1) return;
    const att = g.nations[war.attackerId];
    const def = g.nations[war.defenderId];
    if (!att || !def || !att.alive || !def.alive) {
      g.wars = g.wars.filter(function (w) { return w !== war; });
      return;
    }
    const sfA = 1 + (att.stability - 50) * 0.002;
    const sfD = 1 + (def.stability - 50) * 0.002;
    const A = Math.max(1, att.mil) * sfA * (0.9 + g.rng() * 0.2);
    const D = Math.max(1, def.mil) * sfD * 1.15 * (0.9 + g.rng() * 0.2);
    const involvesHuman = warInvolvesHuman(g, war);
    let delta;
    if (mode === "decade") {
      delta = 11 * (A - D) / (A + D) + (g.rng() * 2 - 1) * 1.8;
    } else if (involvesHuman) {
      const factor = g.aliveIds.length <= 2 ? 20 : 17;
      delta = factor * (A - D) / (A + D) + (g.rng() * 2 - 1) * 2.4;
    } else {
      const factor = g.aliveIds.length <= 4 ? 30 : 26;
      delta = factor * (A - D) / (A + D) + (g.rng() * 2 - 1) * 2.8;
    }
    // War exhaustion: a drawn-out war slowly swings toward whoever is already ahead.
    if (mode === "upheaval") {
      const momentum = war.ticks >= 6 ? 0.09 : 0.045;
      delta += (war.score - 50) * momentum;
    }
    // No single battle tick can decide a war outright — fighting plays out over several pulses.
    delta = clamp(delta, -16, 16);
    war.ticks += 1;
    g.stats.battles += 1;
    war.score = clamp(war.score + delta, 0, 100);

    if (war.score >= 100 || war.score <= 0) {
      finishWar(g, war, mode);
      return;
    }
    if (war.ticks === 2 || war.ticks === 6) maybeQueueWarDilemma(g, war);
    if (g.spectating) {
      const attackerLeads = war.score >= 50;
      const leader = attackerLeads ? att : def;
      const adv = Math.round(attackerLeads ? war.score : 100 - war.score);
      emit(g, "battle", `${att.name} and ${def.name} are still fighting — ${leader.name} holds the advantage (${adv}/100).`);
      return;
    }
    if (warSideFor(war, g.playerId)) {
      const enemy = g.nations[warEnemyId(war, g.playerId)];
      emit(g, "battle", `Fighting continues against ${enemy.name}. Your war position is ${Math.round(warAdv(war, g.playerId))}/100.`);
    } else if (involvesHuman) {
      const hid = isHuman(g, war.attackerId) ? war.attackerId : war.defenderId;
      const hn = g.nations[hid];
      const enemy = g.nations[warEnemyId(war, hid)];
      emit(g, "battle", `${HP(g, hid).label} (${hn.name}) is fighting ${enemy.name}. War position ${Math.round(warAdv(war, hid))}/100.`);
    }
  }

  function finishWar(g, war, mode) {
    g.wars = g.wars.filter(function (w) { return w !== war; });
    const attackerWon = war.score >= 100;
    const winnerId = attackerWon ? war.attackerId : war.defenderId;
    const loserId = attackerWon ? war.defenderId : war.attackerId;
    const winner = g.nations[winnerId];
    const loser = g.nations[loserId];
    if (!winner || !loser || !winner.alive || !loser.alive) return;

    const winnerName = winner.name;
    const loserName = loser.name;
    const winnerHuman = isHuman(g, winnerId);
    const loserHuman = isHuman(g, loserId);

    if (winnerHuman) HP(g, winnerId).stats.warsWon += 1;

    if (loserHuman && g.humanIds.length === 1) {
      const why = attackerWon
        ? `${winnerName} broke your defences and annexed ${loserName}.`
        : `${winnerName} repelled your invasion and annexed ${loserName}.`;
      emit(g, "war", `${loserName} has been defeated and annexed by ${winnerName}. Your nation is no more.`, { toast: true, tone: "danger" });
      loser.alive = false;
      loser.absorbedBy = winnerId;
      g.aliveIds = g.aliveIds.filter(function (id) { return id !== loserId; });
      for (const mapId in g.territory) {
        if (g.territory[mapId] === loserId) g.territory[mapId] = winnerId;
      }
      defeat(g, why);
      return;
    }

    annex(g, winnerId, loserId, { type: "war" });

    if (winnerHuman) {
      const text = attackerWon
        ? `Victory: ${winnerName} defeated ${loserName} and annexed its territory.`
        : `Victory: ${winnerName} repelled ${loserName}'s invasion and annexed the attacker.`;
      const wh = HP(g, winnerId);
      const activeWinner = winnerId === g.playerId;
      const prefix = g.humanIds.length > 1 && !activeWinner ? `${wh.label}: ` : "";
      emit(g, "war", prefix + text, { toast: true, tone: "success" });
      winner.approval = clamp(winner.approval + 8, 0, 100);
      winner.stability = clamp(winner.stability + 5, 0, 100);
      wh.pc = Math.min(g.pcCap, wh.pc + 5);
      emit(g, "player", `The ${winner.name} now spans ${winner.members.length} nations.`);
    } else {
      const text = attackerWon
        ? `${winnerName} defeated ${loserName} and annexed its territory.`
        : `${winnerName} repelled ${loserName}'s invasion and annexed the attacker.`;
      emit(g, "war", text);
    }

    if (loserHuman) {
      const why = attackerWon
        ? `${winnerName} defeated ${loserName} and annexed its territory.`
        : `${winnerName} repelled ${loserName}'s invasion and annexed the attacker.`;
      handleHumanFallen(g, loserId, why);
      if (g.result) return;
    }

    checkCollapse(g);
    afterMergeCheck(g);
  }

  function afterMergeCheck(g) {
    if (g.result) return;
    if (g.spectating) {
      if (g.aliveIds.length <= RULES.finalTarget) endSpectator(g);
      return;
    }
    const humans = aliveHumans(g);
    if (!humans.length) {
      g.playerId = g.humanIds[g.humanIds.length - 1];
      defeat(g, "Your nation was destroyed.");
      return;
    }
    if (!g.nations[g.playerId] || !g.nations[g.playerId].alive) g.playerId = humans[0];
    if (g.humanIds.length > 1) {
      for (let i = 0; i < humans.length; i++) {
        const hid = humans[i];
        const n = g.nations[hid];
        if (n.stability <= 0) {
          removeFallenNation(g, hid);
          handleHumanFallen(g, hid, "Mass unrest toppled the government as stability collapsed.");
          if (g.result) return;
        }
      }
    } else {
      const p = g.nations[g.playerId];
      if (!p.alive) { defeat(g, "Your nation was destroyed."); return; }
      if (p.stability <= 0) {
        defeat(g, "Mass unrest toppled your government as stability collapsed.");
        return;
      }
    }
    if (g.aliveIds.length <= RULES.finalTarget) finalizeGame(g);
  }

  function checkCollapse(g) {
    if (g.result || g.spectating) return;
    if (g.humanIds.length === 1) {
      const p = g.nations[g.playerId];
      if (!p.alive) { defeat(g, "Your nation was destroyed."); return; }
      if (p.stability <= 0) {
        defeat(g, "Mass unrest toppled your government as stability collapsed under the strain of war.");
      }
      return;
    }
    const humans = aliveHumans(g);
    if (humans.length && (!g.nations[g.playerId] || !g.nations[g.playerId].alive)) g.playerId = humans[0];
    for (let i = 0; i < humans.length; i++) {
      const hid = humans[i];
      const n = g.nations[hid];
      if (n.stability <= 0) {
        removeFallenNation(g, hid);
        handleHumanFallen(g, hid, "Mass unrest toppled the government as stability collapsed under the strain of war.");
        if (g.result) return;
      }
    }
  }

  function snapshot(g, id) {
    const n = g.nations[id];
    return {
      id: n.id, name: n.name, leader: n.leader, role: n.role, iso: n.iso,
      members: n.members.slice(), score: Math.round(powerOf(n)),
      gdp: round1(n.gdp), mil: round1(n.mil), pop: round1(n.pop),
      stability: Math.round(n.stability), approval: Math.round(n.approval),
      isPlayer: id === g.playerId,
      isHuman: isHuman(g, id),
      playerLabel: isHuman(g, id) ? HP(g, id).label : null
    };
  }

  function buildResult(g, outcome, reason, podium, playerRank, phaseAtEnd) {
    const p = g.nations[g.playerId];
    const activeHuman = HP(g, g.playerId);
    const startName = activeHuman ? activeHuman.startName : g.startCountryName;
    const startGdp = activeHuman ? activeHuman.startGdp : g.startGdp;
    const others = g.aliveIds
      .filter(function (id) { return g.nations[id].alive && id !== g.playerId; })
      .sort(function (a, b) { return powerOf(g.nations[b]) - powerOf(g.nations[a]); })
      .map(function (id) { return snapshot(g, id); });
    const otherPlayers = g.humanIds
      .filter(function (id) { return id !== g.playerId; })
      .map(function (id) {
        const h = HP(g, id);
        const n = g.nations[id];
        return { id: id, label: h ? h.label : "Player", name: n ? n.name : id, alive: !!(n && n.alive), reason: h ? h.eliminatedReason : null };
      });
    return {
      outcome: outcome,
      reason: reason,
      podium: podium || null,
      playerRank: playerRank || null,
      survivors: others.slice(0, 6),
      phaseAtEnd: phaseAtEnd || "upheaval",
      playerCount: g.humanIds.length,
      playerLabel: activeHuman ? activeHuman.label : "Player",
      otherPlayers: otherPlayers,
      canSpectate: outcome === "defeat",
      summary: {
        startName: startName,
        finalName: p.name,
        leader: p.leader,
        startGdp: round1(startGdp),
        finalGdp: round1(p.gdp),
        gdpGrowthPct: startGdp > 0 ? ((p.gdp / startGdp) - 1) * 100 : 0,
        finalPop: round1(p.pop),
        finalMil: round1(p.mil),
        finalStability: Math.round(p.stability),
        finalApproval: Math.round(p.approval),
        members: p.members.length,
        nationsAbsorbed: p.members.length - 1,
        yearReached: RULES.startYear + Math.min(g.year, RULES.totalYears),
        yearsRuled: g.year >= RULES.totalYears ? "ten years and the Upheaval" : g.year === 0 ? "less than a year" : `${g.year} year${g.year === 1 ? "" : "s"}`,
        laws: g.stats.laws,
        warsDeclared: g.stats.warsDeclared,
        warsWon: g.stats.warsWon,
        unions: g.stats.unions,
        nationsLeft: g.aliveIds.length,
        totalNations: DATA.countries.length
      }
    };
  }

  function endVictory(g) {
    if (g.result || g.spectating) return;
    const phaseAtEnd = g.phase;
    g.phase = "ended";
    g.tension = 100;
    const p = g.nations[g.playerId];
    const champion = snapshot(g, p.id);
    const finalThree = g.finalThree || [];
    const runnersUp = finalThree
      .filter(function (x) { return x.id !== p.id; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 2)
      .map(function (x) {
        return Object.assign({}, x, { isPlayer: false });
      });
    const podium = [champion].concat(runnersUp);
    const multi = g.humanIds.length > 1;
    const h = HP(g, p.id);
    const reason = multi
      ? `Every rival has been defeated or absorbed. ${p.name} (${h ? h.label : "Player"}) stands alone as the sole surviving power on Earth.`
      : "Every rival has been defeated or absorbed. Your nation stands alone as the sole surviving power on Earth.";
    g.result = buildResult(g, "victory", reason, podium, 1, phaseAtEnd);
    emit(g, "result", multi
      ? `${p.name} stands alone. ${h ? h.label : "Player"} wins the world.`
      : `${p.name} stands alone. The world is yours.`, { toast: false });
  }

  function defeat(g, reason) {
    if (g.result || g.spectating) return;
    const phaseAtEnd = g.phase;
    g.phase = "ended";
    g.result = buildResult(g, "defeat", reason, null, null, phaseAtEnd);
    emit(g, "result", g.humanIds.length > 1 ? "Every player nation has fallen." : "Your nation has fallen.", { toast: false });
  }

  function removeFallenNation(g, pid) {
    const n = g.nations[pid];
    if (!n) return;
    n.alive = false;
    n.absorbedBy = null;
    g.aliveIds = g.aliveIds.filter(function (id) { return id !== pid; });
    for (const mapId in g.territory) {
      if (g.territory[mapId] === pid) delete g.territory[mapId];
    }
    g.wars = g.wars.filter(function (w) { return w.attackerId !== pid && w.defenderId !== pid; });
  }

  function handleHumanFallen(g, pid, reason) {
    const h = HP(g, pid);
    if (!h || h.eliminated) return;
    h.eliminated = true;
    h.eliminatedReason = reason;
    h.offer = null;
    const n = g.nations[pid];
    if (n && n.alive) removeFallenNation(g, pid);
    emit(g, "war", `${n ? n.name : pid} (${h.label}) has fallen — ${reason}`, { toast: true, tone: "danger" });
    const remaining = aliveHumans(g);
    if (!remaining.length) {
      g.playerId = pid;
      if (g.spectating) endSpectator(g);
      else defeat(g, reason);
      return;
    }
    if (g.playerId === pid) g.playerId = remaining[0];
    if (g.aliveIds.length <= RULES.finalTarget) finalizeGame(g);
  }

  function finalizeGame(g) {
    if (g.result) return;
    if (g.spectating) { endSpectator(g); return; }
    const survivorId = g.aliveIds.length === 1 ? g.aliveIds[0] : null;
    if (survivorId && isHuman(g, survivorId)) {
      if (g.playerId !== survivorId) g.playerId = survivorId;
      endVictory(g);
      return;
    }
    const humans = aliveHumans(g);
    if (humans.length) {
      if (!g.nations[g.playerId] || !g.nations[g.playerId].alive) g.playerId = humans[0];
      defeat(g, "A rival power has taken the world.");
      return;
    }
    g.playerId = g.humanIds[g.humanIds.length - 1];
    defeat(g, "Every player nation has fallen. An AI power now rules the world.");
  }

  function endSpectator(g) {
    if (g.result) return;
    const phaseAtEnd = g.phase;
    g.phase = "ended";
    g.tension = 100;
    const alive = g.aliveIds.filter(function (id) { return g.nations[id] && g.nations[id].alive; });
    let championId = alive.length ? alive[0] : null;
    if (!championId) {
      const anyAlive = Object.keys(g.nations).filter(function (id) { return g.nations[id].alive; });
      championId = anyAlive.length ? anyAlive[0] : null;
    }
    if (!championId) { g.phase = phaseAtEnd; return; }
    const champion = snapshot(g, championId);
    const finalThree = g.finalThree || [];
    const runnersUp = finalThree
      .filter(function (x) { return x.id !== championId; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 2)
      .map(function (x) { return Object.assign({}, x, { isPlayer: false }); });
    const podium = [champion].concat(runnersUp);
    const reason = `${champion.name} stands alone as the sole surviving power. The simulation has reached its end.`;
    g.result = buildResult(g, "spectator", reason, podium, null, phaseAtEnd);
    emit(g, "result", `${champion.name} has conquered the world.`, { toast: false });
  }

  function beginSpectating(g) {
    if (!g || !g.result || g.result.outcome !== "defeat") {
      return { ok: false, message: "There is no defeat to spectate." };
    }
    const oldResult = g.result;
    const wasPhase = oldResult.phaseAtEnd || g.phase;
    const pid = g.playerId;
    const p = g.nations[pid];
    const multi = g.humanIds.length > 1;

    g.result = null;
    g.spectating = true;
    g.finalThree = null;
    g.humanIds.forEach(function (hid) {
      const h = HP(g, hid);
      if (!h) return;
      h.offer = null;
      h.offerCooldownPulse = g.pulses + 3;
      h.missions = {};
    });
    g.fallenName = multi ? "All player nations" : p.name;
    g.fallenReason = oldResult.reason;

    // Remove any surviving player nations: the simulation now belongs to the AI powers.
    g.humanIds.forEach(function (hid) {
      const n = g.nations[hid];
      if (!n || !n.alive) return;
      n.alive = false;
      n.absorbedBy = null;
      g.aliveIds = g.aliveIds.filter(function (id) { return id !== hid; });
      for (const mapId in g.territory) {
        if (g.territory[mapId] === hid) delete g.territory[mapId];
      }
    });
    g.wars = g.wars.filter(function (w) { return !isHuman(g, w.attackerId) && !isHuman(g, w.defenderId); });
    g.phase = wasPhase === "decade" ? "decade" : "upheaval";
    g.tension = 100;

    emit(g, "world", multi
      ? "Spectator mode: the world fights on without the players. AI powers will wage war and merge until one nation remains."
      : "Spectator mode: the world fights on without you. AI powers will wage war and merge until one nation remains.", { toast: false });

    if (g.aliveIds.length <= RULES.finalTarget) {
      if (g.aliveIds.length === 1) g.finalThree = g.aliveIds.map(function (id) { return snapshot(g, id); });
      endSpectator(g);
      return { ok: true, message: "Spectator mode: the world already has a single ruler." };
    }
    if (g.aliveIds.length <= RULES.podiumSize) {
      g.finalThree = g.aliveIds.map(function (id) { return snapshot(g, id); });
    }
    if (g.phase === "decade") {
      g.elapsed = RULES.decadeSeconds;
      g.year = RULES.totalYears - 1;
      g.battleTimer = 0;
      triggerUpheaval(g);
    } else {
      g.phase = "upheaval";
      g.pulseTimer = 0;
    }
    return { ok: true, message: multi ? "Spectator mode: the world fights on without the players." : "Spectator mode: the world fights on without you." };
  }

  // ───────────────────────────── Player actions ─────────────────────────────

  function missionCooldownLeft(g, tid) {
    const until = g.missions[tid] || 0;
    return Math.max(0, until - g.totalSeconds);
  }

  function canMission(g, tid) {
    const t = g.nations[tid];
    if (!t || !t.alive || tid === g.playerId) return { ok: false, reason: "Pick another nation.", costPc: RULES.missionCost };
    if (findWar(g, g.playerId, tid)) return { ok: false, reason: "You are at war with them.", costPc: RULES.missionCost };
    if (g.pc < RULES.missionCost) return { ok: false, reason: `Need ${RULES.missionCost} PC.`, costPc: RULES.missionCost };
    const left = missionCooldownLeft(g, tid);
    if (left > 0.05) return { ok: false, reason: `Envoys are still in the capital (${Math.ceil(left)}s).`, remaining: left, costPc: RULES.missionCost };
    if (rel(g, g.playerId, tid) >= 88) return { ok: false, reason: "Relations are already as close as they get.", costPc: RULES.missionCost };
    return { ok: true, costPc: RULES.missionCost };
  }

  function diplomaticMission(g, tid) {
    const chk = canMission(g, tid);
    if (!chk.ok) return fail(chk.reason);
    const t = g.nations[tid];
    const p = g.nations[g.playerId];
    g.pc -= RULES.missionCost;
    changeRel(g, p.id, tid, RULES.missionGain);
    p.approval = clamp(p.approval + 1, 0, 100);
    g.missions[tid] = g.totalSeconds + (g.phase === "decade" ? RULES.missionCooldownDecade : RULES.missionCooldownUpheaval);
    emit(g, "player", `Diplomatic mission to ${t.name}: relations rose to ${fmtRel(rel(g, p.id, tid))}.`);
    return okay(`Mission to ${t.name} improved relations by ${RULES.missionGain}.`);
  }

  function canTrade(g, tid) {
    const t = g.nations[tid];
    const p = g.nations[g.playerId];
    if (!t || !t.alive || tid === g.playerId) return { ok: false, reason: "Pick another nation.", costPc: RULES.tradeCost };
    if (findWar(g, p.id, tid)) return { ok: false, reason: "You are at war with them.", costPc: RULES.tradeCost };
    if (atWar(g, tid)) return { ok: false, reason: "They are fighting a war and cannot negotiate.", costPc: RULES.tradeCost };
    if (hasTrade(g, p.id, tid)) return { ok: false, reason: "A trade agreement is already in force.", costPc: RULES.tradeCost };
    const r = rel(g, p.id, tid);
    if (r < RULES.tradeRelMin) return { ok: false, reason: `Needs relations ${RULES.tradeRelMin} or better (currently ${fmtRel(r)}).`, costPc: RULES.tradeCost };
    if (tradePartners(g, p.id).length >= RULES.tradeMaxPartners) return { ok: false, reason: `You already have ${RULES.tradeMaxPartners} trade agreements, the maximum.`, costPc: RULES.tradeCost };
    if (g.pc < RULES.tradeCost) return { ok: false, reason: `Need ${RULES.tradeCost} PC.`, costPc: RULES.tradeCost };
    return { ok: true, costPc: RULES.tradeCost };
  }

  function proposeTrade(g, tid) {
    const chk = canTrade(g, tid);
    if (!chk.ok) return fail(chk.reason);
    const t = g.nations[tid];
    const p = g.nations[g.playerId];
    g.pc -= RULES.tradeCost;
    g.trades[pairKey(p.id, tid)] = true;
    changeRel(g, p.id, tid, RULES.tradeRelGain);
    p.approval = clamp(p.approval + 2, 0, 100);
    emit(g, "trade", `Trade deal signed with ${t.name}: relations rose to ${fmtRel(rel(g, p.id, tid))}, growth +${RULES.tradeGrowth} pp/yr for both.`);
    return okay(`Trade deal signed with ${t.name}.`);
  }

  function canUnion(g, tid) {
    const p = g.nations[g.playerId];
    const t = g.nations[tid];
    const relNeed = g.phase === "decade" ? RULES.unionRelDecade : RULES.unionRelUpheaval;
    const powNeed = g.phase === "decade" ? RULES.unionPowerDecade : RULES.unionPowerUpheaval;
    const result = {
      ok: false, reason: "", costPc: RULES.unionCost, relationNeed: relNeed, powerNeed: powNeed,
      currentRel: 0, ratio: 0, checks: []
    };
    if (!t || !t.alive || tid === g.playerId) { result.reason = "Pick another nation."; return result; }
    const currentRel = rel(g, p.id, tid);
    const ratio = powerOf(p) / Math.max(1, powerOf(t));
    const playerAtWar = !!warAmong(g, p.id);
    const targetAtWar = !!warAmong(g, t.id);
    const nemesis = isNemesisPair(g, p.id, tid);
    const distanceKm = nationDistanceKm(g, p.id, tid);
    const nearOk = distanceKm <= RULES.unionMaxDistanceKm;
    const relationOk = currentRel >= relNeed;
    const powerOk = ratio >= powNeed;
    const peaceOk = !playerAtWar && !targetAtWar;
    const pcOk = g.pc >= RULES.unionCost;
    result.currentRel = currentRel;
    result.ratio = ratio;
    result.nemesis = nemesis;
    result.distanceKm = distanceKm;
    result.nearOk = nearOk;
    result.checks = [
      { key: "relation", ok: relationOk },
      { key: "power", ok: powerOk },
      { key: "peace", ok: peaceOk },
      { key: "pc", ok: pcOk }
    ];
    if (playerAtWar) result.reason = "You cannot negotiate a union while at war.";
    else if (targetAtWar) result.reason = "They are fighting a war and cannot negotiate.";
    else if (nemesis) result.reason = "They are a sworn rival and will never unite with you.";
    else if (!nearOk) result.reason = `Too far away for a political union (${distanceKm.toLocaleString("en-US")} km apart).`;
    else if (!relationOk) result.reason = `They need to trust you more: relations ${fmtRel(currentRel)} / ${relNeed}.`;
    else if (!powerOk) result.reason = `They are too powerful to accept your leadership: you are ${Math.round(ratio * 100)}% of their power (need ${Math.round(powNeed * 100)}%).`;
    else if (!pcOk) result.reason = `Need ${RULES.unionCost} PC.`;
    else result.ok = true;
    return result;
  }

  function proposeUnion(g, tid) {
    const chk = canUnion(g, tid);
    if (!chk.ok) return fail(chk.reason);
    const p = g.nations[g.playerId];
    const t = g.nations[tid];
    const targetName = t.name;
    const targetLeader = t.leader;
    const targetHuman = isHuman(g, tid);
    g.pc -= RULES.unionCost;
    if (g.offer && g.offer.fromId === tid) g.offer = null;
    annex(g, p.id, tid, { type: "union" });
    g.stats.unions += 1;
    emit(g, "union", `${targetName} voted to join your union under ${p.leader}. The ${p.name} now spans ${p.members.length} nations; ${targetLeader} steps aside.`);
    if (targetHuman) {
      handleHumanFallen(g, tid, `${targetName} joined ${p.name} in union under ${p.leader}.`);
      if (g.result) return okay(`Union formed: ${p.name}.`);
    }
    afterMergeCheck(g);
    return okay(`Union formed: ${p.name}.`);
  }

  function canWar(g, tid) {
    const p = g.nations[g.playerId];
    const t = g.nations[tid];
    const costTreasury = p.gdp * RULES.warGdpPct;
    const out = { ok: false, reason: "", costPc: RULES.warCost, costTreasury: costTreasury };
    if (!t || !t.alive || tid === g.playerId) { out.reason = "Pick another nation."; return out; }
    if (g.aliveIds.length > 3 && arePacted(p, t)) { out.reason = "You are allied with them — war is not an option."; return out; }
    if (g.aliveIds.length > 3 && nationDistanceKm(g, p.id, tid) > RULES.warMaxDistanceKm) {
      out.reason = "Too far away to project military force.";
      return out;
    }
    if (warAmong(g, p.id)) { out.reason = "Your forces are already committed to a war."; return out; }
    if (warAmong(g, t.id)) { out.reason = "They are already fighting a war."; return out; }
    if (hasTruce(g, p.id, tid)) { out.reason = "A truce with them holds for now."; return out; }
    if (g.pc < RULES.warCost) { out.reason = `Need ${RULES.warCost} PC.`; return out; }
    if (p.treasury < costTreasury) { out.reason = `Treasury too low: need ${fmtMoney(costTreasury)}.`; return out; }
    out.ok = true;
    return out;
  }

  function canSetCapital(g, regionKey) {
    const p = g.nations[g.playerId];
    const out = { ok: false, reason: "", costPc: 0 };
    if (!p || !p.alive) { out.reason = "No nation to govern."; return out; }
    if (g.spectating) { out.reason = "Spectator mode cannot change the government."; return out; }
    if (warAmong(g, p.id)) { out.reason = "You must be at peace to move the capital."; return out; }
    if (p.capitalRegion === regionKey) { out.reason = "That is already your capital city."; return out; }
    const region = findCapitalCandidate(p, regionKey);
    if (!region) {
      const rule = capitalCandidateRule(p);
      out.reason = rule.mode === "memberLargest"
        ? "With fewer than 10 countries conquered, only the largest city of each country in your nation can be chosen as a capital."
        : "Only the top 10 largest cities in your nation can be chosen as a capital.";
      return out;
    }
    out.ok = true;
    return out;
  }

  function setCapital(g, regionKey) {
    const chk = canSetCapital(g, regionKey);
    if (!chk.ok) return fail(chk.reason);
    const p = g.nations[g.playerId];
    const region = findCapitalCandidate(p, regionKey);
    p.capitalRegion = region.key;
    p.capital = region;
    p.capitalEffects = region.effects;
    p.approval = clamp(p.approval - RULES.capitalMoveApprovalHit, 0, 100);
    p.stability = clamp(p.stability - RULES.capitalMoveStabilityHit, 0, 100);
    const lines = capitalEffectLines(region.effects);
    emit(g, "admin", `Capital city changed to ${region.city}. Relocation unrest: −${RULES.capitalMoveApprovalHit} approval, −${RULES.capitalMoveStabilityHit} stability. Good: ${lines.good}. Bad: ${lines.bad}.`);
    if (!g.spectating) checkCollapse(g);
    return okay(`Capital city changed to ${region.city}. Relocation unrest: −${RULES.capitalMoveApprovalHit} approval, −${RULES.capitalMoveStabilityHit} stability.`);
  }

  function declareWar(g, tid) {
    const chk = canWar(g, tid);
    if (!chk.ok) return fail(chk.reason);
    const p = g.nations[g.playerId];
    const t = g.nations[tid];
    const relBefore = rel(g, p.id, tid);
    g.pc -= RULES.warCost;
    p.treasury -= chk.costTreasury;
    setRel(g, p.id, tid, -100);

    const others = g.aliveIds.slice();
    for (let i = 0; i < others.length; i++) {
      const cid = others[i];
      if (cid === p.id || cid === tid) continue;
      const rt = rel(g, tid, cid);
      const delta = rt > 20 ? -Math.min(18, Math.round((rt - 20) / 4) + 3) : -3;
      changeRel(g, p.id, cid, delta);
    }

    p.approval = clamp(p.approval + (relBefore <= -30 ? 3 : -5), 0, 100);
    p.stability = clamp(p.stability - 3, 0, 100);
    if (g.offer) { g.offer = null; g.offerCooldownPulse = g.pulses + 3; }

    g.wars.push({
      id: ++g.warSeq, attackerId: p.id, defenderId: tid,
      score: RULES.warScoreStart,
      startedPhase: g.phase, ticks: 0, mobilizeReadyAt: 0
    });
    g.stats.warsDeclared += 1;
    emit(g, "war", `You declared war on ${t.name}. The world is watching.`);
    checkCollapse(g);
    return okay(`War declared on ${t.name}.`);
  }

  function canMobilize(g) {
    const war = getPlayerWar(g);
    const p = g.nations[g.playerId];
    const costTreasury = p.gdp * RULES.mobilizeGdpPct;
    const out = { ok: false, reason: "", costPc: RULES.mobilizeCost, costTreasury: costTreasury, remaining: 0 };
    if (!war) { out.reason = "No war to fight."; return out; }
    const left = Math.max(0, (war.mobilizeReadyAt || 0) - g.totalSeconds);
    out.remaining = left;
    if (left > 0.05) { out.reason = `Reserves will be ready in ${Math.ceil(left)}s.`; return out; }
    if (g.pc < RULES.mobilizeCost) { out.reason = `Need ${RULES.mobilizeCost} PC.`; return out; }
    if (p.treasury < costTreasury) { out.reason = `Treasury too low: need ${fmtMoney(costTreasury)}.`; return out; }
    out.ok = true;
    return out;
  }

  function mobilize(g) {
    const chk = canMobilize(g);
    if (!chk.ok) return fail(chk.reason);
    const war = getPlayerWar(g);
    const p = g.nations[g.playerId];
    const enemy = g.nations[warEnemyId(war, p.id)];
    g.pc -= RULES.mobilizeCost;
    p.treasury -= chk.costTreasury;
    war.score = clamp(war.score + (warSideFor(war, p.id) === "attacker" ? RULES.mobilizeSwing : -RULES.mobilizeSwing), 0, 100);
    war.mobilizeReadyAt = g.totalSeconds + RULES.mobilizeCooldown;
    p.approval = clamp(p.approval - 1, 0, 100);
    g.stats.mobilizations += 1;
    const adv = Math.round(warAdv(war, p.id));
    emit(g, "battle", `Reserves mobilized against ${enemy.name}. Your war position is now ${adv}/100.`);
    if (war.score >= 100 || war.score <= 0) {
      finishWar(g, war, g.phase === "decade" ? "decade" : "upheaval");
    }
    return okay(`Reserves mobilized. War position: ${adv}/100.`);
  }

  function canCeasefire(g) {
    const war = getPlayerWar(g);
    const out = { ok: false, reason: "", costPc: RULES.ceasefireCost };
    if (!war) { out.reason = "No war to end."; return out; }
    if (g.aliveIds.length <= 2) { out.reason = "Only two nations remain — this war ends with one survivor."; return out; }
    if (g.pc < RULES.ceasefireCost) { out.reason = `Need ${RULES.ceasefireCost} PC.`; return out; }
    out.ok = true;
    return out;
  }

  function ceasefire(g) {
    const chk = canCeasefire(g);
    if (!chk.ok) return fail(chk.reason);
    const war = getPlayerWar(g);
    const p = g.nations[g.playerId];
    const enemy = g.nations[warEnemyId(war, p.id)];
    const adv = warAdv(war, p.id);
    const winning = adv >= 60;
    g.pc -= RULES.ceasefireCost;
    g.wars = g.wars.filter(function (w) { return w !== war; });
    g.truces[pairKey(p.id, enemy.id)] = {
      phase: g.phase,
      until: g.phase === "decade" ? g.elapsed + RULES.truceYears * RULES.yearSeconds : g.pulses + RULES.trucePulses
    };
    setRel(g, p.id, enemy.id, -45);
    p.approval = clamp(p.approval + (winning ? 2 : -6), 0, 100);
    p.stability = clamp(p.stability + (winning ? 1 : -3), 0, 100);
    emit(g, "war", `You agreed to a ceasefire with ${enemy.name}. A truce now holds.`);
    checkCollapse(g);
    return okay(winning ? `Ceasefire with ${enemy.name}. You keep the upper hand.` : `Ceasefire with ${enemy.name}. Approval fell as the war ended in disappointment.`, winning ? "success" : "info");
  }

  function canEnactLaw(g, lawId) {
    const law = LAW_BY_ID[lawId];
    if (!law) return { ok: false, reason: "Unknown law." };
    const p = g.nations[g.playerId];
    const costTreasury = p.gdp * law.costGdpPct / 100;
    const out = { ok: false, reason: "", costPc: law.costPc, costTreasury: costTreasury, enacted: g.laws.indexOf(lawId) !== -1 };
    if (out.enacted) { out.reason = "Already in force."; return out; }
    if (g.pc < law.costPc) { out.reason = `Need ${Math.ceil(law.costPc - g.pc)} more political capital.`; return out; }
    if (p.treasury < costTreasury) { out.reason = `Treasury too low: needs ${fmtMoney(costTreasury)}.`; return out; }
    out.ok = true;
    return out;
  }

  function changeAllRelations(g, delta) {
    const ids = g.aliveIds.slice();
    for (let i = 0; i < ids.length; i++) {
      if (ids[i] === g.playerId) continue;
      changeRel(g, g.playerId, ids[i], delta);
    }
  }

  function applyLaw(g, p, law) {
    switch (law.id) {
      case "tax":
        p.treasury += p.gdp * 0.005; p.growthMod += 0.2; p.approval -= 7; p.stability -= 2; break;
      case "health":
        p.approval += 10; p.stability += 4; p.growthMod -= 0.05; break;
      case "military":
        p.mil = Math.min(160, p.mil * 1.04); p.milGrowthMod += 0.015; p.stability += 2; p.approval -= 2; break;
      case "trade":
        p.growthMod += 0.4; p.approval -= 3; changeAllRelations(g, 6); break;
      case "education":
        p.growthMod += 0.35; p.approval += 7; p.stability += 2; break;
      case "green":
        p.growthMod += 0.15; p.approval += 4; p.stability += 2; changeAllRelations(g, 5); break;
      case "security":
        p.stability += 8; p.approval += 3; p.growthMod -= 0.1; changeAllRelations(g, -3); break;
      case "anticorruption":
        p.treasury += p.gdp * 0.004; p.approval += 8; p.stability += 3; g.pc = Math.min(g.pcCap, g.pc + 8); break;
      case "emergency":
        g.pc = Math.min(g.pcCap, g.pc + 28); p.stability -= 6; p.approval -= 10; p.growthMod -= 0.2; break;
      case "conscription":
        p.mil = Math.min(160, p.mil * 1.10); p.approval -= 6; p.stability -= 3; p.growthMod -= 0.1; break;
      default: break;
    }
    p.approval = clamp(p.approval, 0, 100);
    p.stability = clamp(p.stability, 0, 100);
  }

  function enactLaw(g, lawId) {
    const chk = canEnactLaw(g, lawId);
    if (!chk.ok) return fail(chk.reason);
    const law = LAW_BY_ID[lawId];
    const p = g.nations[g.playerId];
    g.pc -= law.costPc;
    p.treasury -= chk.costTreasury;
    applyLaw(g, p, law);
    g.laws.push(law.id);
    g.stats.laws += 1;
    emit(g, "law", `Law enacted: ${law.title}. ${law.effects.join(" · ")}.`);
    checkCollapse(g);
    return okay(`${law.title} enacted.`);
  }

  function acceptOffer(g) {
    if (!g.offer) return fail("No offer is on the table.");
    const p = g.nations[g.playerId];
    const c = g.nations[g.offer.fromId];
    if (warAmong(g, p.id)) return fail("You cannot negotiate a union while at war.");
    if (!c || !c.alive || warAmong(g, c.id)) {
      g.offer = null;
      return fail("The offer is no longer valid.");
    }
    if (isNemesisPair(g, p.id, c.id) || nationDistanceKm(g, p.id, c.id) > RULES.unionMaxDistanceKm) {
      g.offer = null;
      return fail("They are too far away or too hostile to unite with you.");
    }
    if (g.pc < RULES.offerCost) return fail(`Need ${RULES.offerCost} PC to finalise the union.`);
    g.pc -= RULES.offerCost;
    g.offer = null;
    const cName = c.name;
    annex(g, p.id, c.id, { type: "offer" });
    g.stats.unions += 1;
    emit(g, "union", `${cName} voted to join your union. The ${p.name} now spans ${p.members.length} nations.`);
    afterMergeCheck(g);
    return okay(`${cName} joined your union.`);
  }

  function declineOffer(g) {
    if (!g.offer) return fail("No offer to decline.");
    const c = g.nations[g.offer.fromId];
    g.offer = null;
    g.offerCooldownPulse = g.pulses + 4;
    emit(g, "player", `You declined ${c.name}'s offer of union.`);
    return okay(`Declined ${c.name}'s offer.`, "info");
  }

  function pcRate(g) {
    if (g.phase === "decade") return { amount: pcPerYear(g.nations[g.playerId]), unit: "yr" };
    return { amount: RULES.pcPerPulse, unit: "pulse" };
  }

  const API = {
    RULES: RULES,
    drawCountry: drawCountry,
    createGame: createGame,
    setActivePlayer: setActivePlayer,
    isHuman: isHuman,
    countryDistanceKm: countryDistanceKm,
    nationDistanceKm: nationDistanceKm,
    arePacted: arePacted,
    isNemesisPair: isNemesisPair,
    update: update,
    powerOf: powerOf,
    forecastGrowth: forecastGrowth,
    growthRate: growthRate,
    pcPerYear: pcPerYear,
    pcRate: pcRate,
    rel: rel,
    truceLeft: truceLeft,
    tradePartners: tradePartners,
    getPlayerWar: getPlayerWar,
    warAmong: warAmong,
    warInvolvesHuman: warInvolvesHuman,
    warSideFor: warSideFor,
    warAdv: warAdv,
    warEnemyId: warEnemyId,
    warFront: warFront,
    findWar: findWar,
    hasTrade: hasTrade,
    hasTruce: hasTruce,
    canMission: canMission,
    diplomaticMission: diplomaticMission,
    canTrade: canTrade,
    proposeTrade: proposeTrade,
    canUnion: canUnion,
    proposeUnion: proposeUnion,
    countryCapital: countryCapital,
    nationCapital: nationCapital,
    capitalCity: nationCapitalRegion,
    capitalEffectLines: capitalEffectLines,
    canSetCapital: canSetCapital,
    setCapital: setCapital,
    capitalRule: capitalCandidateRule,
    canWar: canWar,
    declareWar: declareWar,
    canMobilize: canMobilize,
    mobilize: mobilize,
    canCeasefire: canCeasefire,
    ceasefire: ceasefire,
    beginSpectating: beginSpectating,
    canEnactLaw: canEnactLaw,
    enactLaw: enactLaw,
    acceptOffer: acceptOffer,
    declineOffer: declineOffer,
    peekDilemma: peekDilemma,
    resolveDilemma: resolveDilemma,
    dilemmaEffectLines: dilemmaEffectLines
  };

  root.MandateEngine = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
