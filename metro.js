// =========================================================================
// 1. BENGALURU METRO (NAMMA METRO) NETWORK DATA
// =========================================================================
const LINES = {
  purple: {
    id: 'purple',
    name: 'Purple Line',
    color: '#9333EA',
    fasciaFg: '#FFFFFF',
    trainPrimary: '#C2188B', // Authentic Namma Metro magenta-purple front loop & stripe
    trainDark: '#831843',
    fleetType: 'BEML 6-Coach',
    glow: 'rgba(139, 92, 246, 0.55)',
    bgClass: 'bg-purple-500',
    textClass: 'text-purple-500',
    badgeClass: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  },
  green: {
    id: 'green',
    name: 'Green Line',
    color: '#10B981',
    fasciaFg: '#022C22',
    trainPrimary: '#059669',
    trainDark: '#065F46',
    fleetType: 'BEML 6-Coach',
    glow: 'rgba(16, 185, 129, 0.55)',
    bgClass: 'bg-emerald-500',
    textClass: 'text-[var(--positive)]',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  },
  yellow: {
    id: 'yellow',
    name: 'Yellow Line',
    color: '#F59E0B',
    fasciaFg: '#1C1917',
    trainPrimary: '#EAB308',
    trainDark: '#A16207',
    fleetType: 'CRRC-Titagarh Driverless',
    glow: 'rgba(245, 158, 11, 0.55)',
    bgClass: 'bg-amber-500',
    textClass: 'text-amber-500',
    badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  },
  pink: {
    id: 'pink',
    name: 'Pink Line',
    color: '#EC4899',
    fasciaFg: '#FFFFFF',
    trainPrimary: '#DB2777',
    trainDark: '#9D174D',
    fleetType: 'Pink Line train illustration',
    glow: 'rgba(236, 72, 153, 0.55)',
    bgClass: 'bg-pink-500',
    textClass: 'text-pink-500',
    badgeClass: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
  },
};

// Authentic Kannada names for major Namma Metro hubs & interchanges.
const STATION_KANNADA = {
  majestic: 'ನಾಡಪ್ರಭು ಕೆಂಪೇಗೌಡ ನಿಲ್ದಾಣ · ಮೆಜೆಸ್ಟಿಕ್',
  indiranagar: 'ಇಂದಿರಾನಗರ',
  mg_road: 'ಮಹಾತ್ಮ ಗಾಂಧಿ ರಸ್ತೆ',
  vidhana_soudha: 'ವಿಧಾನಸೌಧ',
  cubbon_park: 'ಕಬ್ಬನ್ ಪಾರ್ಕ್',
  whitefield: 'ವೈಟ್‌ಫೀಲ್ಡ್ (ಕಾಡುಗೋಡಿ)',
  kr_pura: 'ಕೃಷ್ಣರಾಜಪುರ',
  yeshwanthpur: 'ಯಶವಂತಪುರ',
  jayanagar: 'ಜಯನಗರ',
  rv_road: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾಲಯ ರಸ್ತೆ',
  bsnk: 'ಬನಶಂಕರಿ',
  silk_board: 'ಸೆಂಟ್ರಲ್ ಸಿಲ್ಕ್ ಬೋರ್ಡ್',
  electronic_city: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಿಟಿ',
  jayadeva: 'ಜಯದೇವ ಆಸ್ಪತ್ರೆ',
  lbgh: 'ಲಾಲ್‌ಬಾಗ್',
  challaghatta: 'ಚಲ್ಲಘಟ್ಟ',
  madavara: 'ಮಾದಾವರ',
  bommasandra: 'ಬೊಮ್ಮಸಂದ್ರ',
  silk_institute: 'ಸಿಲ್ಕ್ ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್',
  vjn: 'ವಿಜಯನಗರ',
  rjnr: 'ರಾಜಾಜಿನಗರ',
  byph: 'ಬೈಯಪ್ಪನಹಳ್ಳಿ',
  ckpe: 'ಚಿಕ್ಕಪೇಟೆ',
  krmt: 'ಕೆ.ಆರ್. ಮಾರುಕಟ್ಟೆ',
  btml: 'ಬಿಟಿಎಂ ಲೇಔಟ್',
  hlru: 'ಹಲಸೂರು',
  tty: 'ಟ್ರಿನಿಟಿ',
  svrd: 'ಸ್ವಾಮಿ ವಿವೇಕಾನಂದ ರಸ್ತೆ',
  spgd: 'ಮಂತ್ರಿ ಸ್ಕ್ವೇರ್ ಸಂಪಿಗೆ ರಸ್ತೆ',
  kalena_agrahara: 'ಕಾಳೇನ ಅಗ್ರಹಾರ',
  sg_palya: 'ಎಸ್.ಜಿ. ಪಾಳ್ಯ',
};

const MAP_UNITS_PER_DEGREE = 3750;
const KM_PER_MAP_UNIT = 111.195 / MAP_UNITS_PER_DEGREE;

function mapPosition(latitude, longitude) {
  const unitsPerDegree = MAP_UNITS_PER_DEGREE;
  return { x: (longitude - 77.60) * unitsPerDegree * Math.cos(12.98 * Math.PI / 180),
    y: (12.98 - latitude) * unitsPerDegree };
}

const STATIONS = Object.fromEntries(METRO_NETWORK.stations.map(({ id, name, latitude, longitude, type, aliases, entrances }) =>
  [id, { id, name, latitude, longitude, type, aliases, entrances, lines: [],
    ...mapPosition(latitude, longitude), z: type === 'Underground' ? 2 : type === 'At grade' ? 1 : 18 }]
));

for (const [lineId, ids] of Object.entries(METRO_NETWORK.lines)) {
  const line = LINES[lineId];
  line.stations = ids;
  line.termini = { fwd: STATIONS[ids.at(-1)].name, bwd: STATIONS[ids[0]].name };
  line.segments = METRO_NETWORK.geometry[lineId].map((coordinates, index) => {
    const from = STATIONS[ids[index]];
    const to = STATIONS[ids[index + 1]];
    let length = 0;
    const points = [from, ...coordinates.map(([lat, lon]) => mapPosition(lat, lon)), to].map((point, i, path) => {
      if (i > 0) length += Math.hypot(point.x - path[i - 1].x, point.y - path[i - 1].y);
      return { x: point.x, y: point.y, distance: length };
    });
    return { length, points: points.map(point => ({
      ...point, z: from.z + (to.z - from.z) * point.distance / length
    })) };
  });
  ids.forEach(id => STATIONS[id].lines.push(lineId));
}
Object.values(STATIONS).forEach(station => { station.interchange = station.lines.length > 1; });

// Straight-line stations closest to a point, nearest first.
function nearestMappedStations(latitude, longitude, count = 1) {
  const radians = Math.PI / 180;
  return Object.values(STATIONS).map(station => {
    const h = Math.sin((station.latitude - latitude) * radians / 2) ** 2
      + Math.cos(latitude * radians) * Math.cos(station.latitude * radians)
      * Math.sin((station.longitude - longitude) * radians / 2) ** 2;
    return { id: station.id, distanceKm: 12742 * Math.asin(Math.sqrt(Math.min(1, h))) };
  }).sort((a, b) => a.distanceKm - b.distanceKm).slice(0, count);
}

function findNearestMappedStation(latitude, longitude) {
  return nearestMappedStations(latitude, longitude, 1)[0];
}

const PLANNED_CORRIDORS = METRO_NETWORK.planned.map(({ color, paths }) => ({
  color, paths: paths.map(path => path.map(([lat, lon]) => mapPosition(lat, lon)))
}));

// The metro map is schematic. City features are placed relative to nearby stations.
const CITY_PARKS = [
  { name: 'Cubbon Park', ...mapPosition(12.977, 77.595), width: 39, depth: 26 },
  { name: 'Lalbagh', ...mapPosition(12.948, 77.585), width: 40, depth: 28 },
  { name: 'Ulsoor Lake', ...mapPosition(12.982, 77.619), width: 26, depth: 19, water: true },
  { name: 'Bellandur Lake', ...mapPosition(12.933, 77.679), width: 54, depth: 32, water: true }
];

const CITY_ROADS = [
  { width: 13, cars: 8, points: [[-550, 201], [-407, 182], [-281, 124], [-174, 70], [-86, 32], [13, 45], [107, 69], [177, 46], [278, 13], [399, -5], [565, -31]] },
  { width: 16, cars: 9, points: [[-309, -399], [-230, -258], [-170, -155], [-120, -48], [-89, 60], [-68, 147], [-79, 236], [-117, 363], [-153, 460]] },
  { width: 16, cars: 10, points: [[89, -447], [64, -332], [47, -224], [112, -154], [266, -149], [365, -119], [435, -48], [413, 85], [381, 157], [341, 231], [252, 286], [150, 266], [55, 248], [-67, 252], [-186, 274]] },
  { width: 13, cars: 7, points: [[137, 95], [155, 160], [190, 231], [253, 276], [289, 332], [405, 414], [479, 456]] },
  { width: 7, cars: 0, points: [[-193, -95], [-73, -100], [47, -81], [130, -54], [167, 46], [141, 129], [94, 198]] },
  { width: 7, cars: 0, points: [[260, -149], [273, -68], [275, 24], [304, 83], [381, 157]] }
].map(road => {
  let length = 0;
  const segments = road.points.slice(1).map(([x, y], i) => {
    const [startX, startY] = road.points[i];
    const size = Math.hypot(x - startX, y - startY);
    const segment = { x: startX, y: startY, ux: (x - startX) / size, uy: (y - startY) / size, size, start: length };
    length += size;
    return segment;
  });
  return { ...road, segments, length };
});

const CITY_BLOCKS = [
  { x: -151, y: 108, count: 5, dx: 19, dy: -5, h: 11 },
  { x: -112, y: -84, count: 5, dx: 15, dy: 1, h: 15 },
  { x: 138, y: 108, count: 4, dx: 18, dy: -9, h: 23 },
  { x: 309, y: 32, count: 5, dx: 17, dy: -3, h: 14 },
  { x: 468, y: -79, count: 5, dx: 19, dy: -3, h: 22 },
  { x: 202, y: 193, count: 4, dx: 13, dy: 10, h: 13 },
  { x: 337, y: 364, count: 4, dx: 19, dy: -7, h: 19 }
].flatMap(({ x, y, count, dx, dy, h }) => Array.from({ length: count }, (_, i) => ({
  x: x + dx * i, y: y + dy * i, w: 13, d: 11, h: h + (i % 3) * 4
})));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let trafficTime = 0;

// =========================================================================
// 2. TIMETABLE-BASED TRAIN POSITIONS
// =========================================================================
let trains = [];
let lastTrainUpdate = -Infinity;

function sampleLinePos(lineId, pos, dir) {
  const line = LINES[lineId];
  const maxIdx = line.stations.length - 1;
  const clamped = Math.max(0, Math.min(maxIdx, pos));
  const i0 = Math.min(maxIdx - 1, Math.floor(clamped));
  const frac = pos - i0;
  const segment = line.segments[i0];
  const distance = frac * segment.length;
  const next = segment.points.findIndex((point, i) => i > 0 && point.distance >= distance);
  const pointIndex = next === -1 ? segment.points.length - 1 : next;
  const start = segment.points[pointIndex - 1];
  const end = segment.points[pointIndex];
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = end.distance - start.distance;
  const along = length ? (distance - start.distance) / length : 0;
  // Keep each direction on its own side of the drawn track, whose width stops growing at deep zoom.
  const sideOffset = Math.min(2.6, 2.4 * styleZoom() / camera.zoom);
  const trackOffset = length ? sideOffset * dir / length : 0;

  return {
    x: start.x + dx * along - dy * trackOffset,
    y: start.y + dy * along + dx * trackOffset,
    z: start.z + (end.z - start.z) * along,
    nextStationId: dir > 0 ? line.stations[Math.min(maxIdx, Math.ceil(clamped))] : line.stations[Math.max(0, Math.floor(clamped))]
  };
}

function getTrainWorldPos(t) {
  return sampleLinePos(t.lineId, t.pos, t.dir);
}

// Walk backward/forward along the polyline by a fixed world distance `worldDist`
function stepAlongLine(lineId, startPos, dir, worldDist) {
  const line = LINES[lineId];
  const maxIdx = line.stations.length - 1;
  let p = startPos;
  let remaining = Math.abs(worldDist);
  const sign = worldDist >= 0 ? dir : -dir;

  while (remaining > 0.01) {
    const segment = sign > 0 ? Math.floor(p) : Math.ceil(p) - 1;
    const i0 = Math.max(0, Math.min(maxIdx - 1, segment));
    const segLen = line.segments[i0].length;
    const boundary = sign > 0 ? i0 + 1 : i0;
    const distance = Math.abs(boundary - p) * segLen;

    // Continue along the terminal tangent so the full consist stays visible during reversal.
    if (segment < 0 || segment >= maxIdx || remaining <= distance) {
      p += sign * remaining / segLen;
      break;
    }
    remaining -= distance;
    p = boundary;
  }
  return sampleLinePos(lineId, p, dir);
}

// =========================================================================
// 3. SHORTEST PATH & PLATFORM ROUTING ENGINE (BFS across lines)
// =========================================================================
function findRoute(fromId, toId) {
  if (!STATIONS[fromId] || !STATIONS[toId] || fromId === toId) return null;

  // Graph nodes are (stationId, lineId)
  const queue = [];
  const visited = new Set();

  STATIONS[fromId].lines.forEach(lineId => {
    const key = `${fromId}|${lineId}`;
    visited.add(key);
    queue.push({ stationId: fromId, lineId, path: [{ stationId: fromId, lineId }] });
  });

  while (queue.length > 0) {
    const curr = queue.shift();
    if (curr.stationId === toId) {
      return buildJourneyLegs(curr.path);
    }

    // 1) Adjacent stations on same line
    const lineStations = LINES[curr.lineId].stations;
    const idx = lineStations.indexOf(curr.stationId);
    [idx - 1, idx + 1].forEach(nIdx => {
      if (nIdx >= 0 && nIdx < lineStations.length) {
        const nextSt = lineStations[nIdx];
        const key = `${nextSt}|${curr.lineId}`;
        if (!visited.has(key)) {
          visited.add(key);
          queue.push({
            stationId: nextSt,
            lineId: curr.lineId,
            path: [...curr.path, { stationId: nextSt, lineId: curr.lineId }]
          });
        }
      }
    });

    // 2) Interchange to another line at the same station
    STATIONS[curr.stationId].lines.forEach(otherLine => {
      if (otherLine !== curr.lineId) {
        const key = `${curr.stationId}|${otherLine}`;
        if (!visited.has(key)) {
          visited.add(key);
          queue.push({
            stationId: curr.stationId,
            lineId: otherLine,
            path: [...curr.path, { stationId: curr.stationId, lineId: otherLine, transfer: true }]
          });
        }
      }
    });
  }
  return null;
}

function buildJourneyLegs(rawPath) {
  const legs = [];
  let currentLeg = null;

  for (let i = 0; i < rawPath.length; i++) {
    const step = rawPath[i];
    if (!currentLeg || currentLeg.lineId !== step.lineId) {
      if (currentLeg && currentLeg.stations.length >= 2) {
        legs.push(currentLeg);
      }
      currentLeg = { lineId: step.lineId, stations: [step.stationId] };
    } else {
      if (currentLeg.stations[currentLeg.stations.length - 1] !== step.stationId) {
        currentLeg.stations.push(step.stationId);
      }
    }
  }
  if (currentLeg && currentLeg.stations.length >= 2) {
    legs.push(currentLeg);
  }

  // Attach verified station-level platform evidence when available.
  return legs.map(leg => {
    const line = LINES[leg.lineId];
    const startIdx = line.stations.indexOf(leg.stations[0]);
    const endIdx = line.stations.indexOf(leg.stations[leg.stations.length - 1]);
    const dir = endIdx > startIdx ? 1 : -1;
    const dirKey = dir === 1 ? 'fwd' : 'bwd';
    const platform = METRO_NETWORK.platforms[leg.stations[0]]?.[leg.lineId]?.[dirKey];
    return {
      ...leg,
      dir,
      stops: leg.stations.length - 1,
      platform,
      towards: line.termini[dirKey]
    };
  });
}

// =========================================================================
// 4. 3D ISOMETRIC CANVAS RENDERER & INTERACTION
// =========================================================================
const canvas = document.getElementById('metroCanvas');
const ctx = canvas.getContext('2d');
const touchLayout = window.matchMedia('(pointer: coarse)');
const smallLayout = window.matchMedia('(max-width: 639px)');

function fitVisibleViewport() {
  if (!window.visualViewport || window.visualViewport.scale !== 1) return;
  document.documentElement.style.setProperty('--app-height', `${Math.round(window.visualViewport.height)}px`);
  document.documentElement.style.setProperty('--app-top', `${Math.round(window.visualViewport.offsetTop)}px`);
}
window.visualViewport?.addEventListener('resize', fitVisibleViewport);
window.visualViewport?.addEventListener('scroll', fitVisibleViewport);
fitVisibleViewport();

function enterMobileSearch(mode) {
  if (!smallLayout.matches) return;
  document.body.dataset.mobileSearch = mode;
  fitVisibleViewport();
}

function exitMobileSearch() {
  if (!document.body.dataset.mobileSearch) return;
  delete document.body.dataset.mobileSearch;
  fitVisibleViewport();
}

function overviewZoom() {
  return Math.max(0.22, Math.min(0.9, canvas.clientWidth / 1250, canvas.clientHeight / 730));
}
const camera = {
  x: 25, y: 100,
  overview: true,
  targetX: 25, targetY: 100,
  zoom: overviewZoom(), targetZoom: overviewZoom(),
  tilt: 0.58, targetTilt: 0.58,   // 0.58 = tilted 3D, 1.0 = top-down
  rot: -0.20, targetRot: -0.20    // slight isometric yaw
};

// Deep zoom shows trains near true scale, where their timetable speed is visible on screen.
const MIN_ZOOM = 0.22;
const MAX_ZOOM = 12;
// Strokes and symbols stop growing past this zoom so close-up views stay crisp.
const styleZoom = () => Math.min(camera.zoom, 2.4);

let activeLineFilter = 'all';
let selectedStationId = null;
let selectedDestId = '';
let activeRouteLegs = null;
let hoveredStationId = null;
let hoveredTrain = null;

// Theme-aware colors read from CSS variables
let theme = {};
function readTheme() {
  const cs = getComputedStyle(document.documentElement);
  const isLight = document.documentElement.classList.contains('light');
  theme = {
    isLight,
    bg: cs.getPropertyValue('--background').trim() || (isLight ? '#f8fafc' : '#0b101b'),
    card: cs.getPropertyValue('--card').trim() || (isLight ? '#ffffff' : '#111827'),
    fg: cs.getPropertyValue('--foreground').trim() || (isLight ? '#0f172a' : '#f1f5f9'),
    muted: cs.getPropertyValue('--muted-foreground').trim() || (isLight ? '#64748b' : '#94a3b8'),
    grid: isLight ? 'rgba(15, 23, 42, 0.055)' : 'rgba(148, 163, 184, 0.07)',
    buildingTop: isLight ? 'rgba(203, 213, 225, 0.72)' : 'rgba(51, 65, 85, 0.52)',
    buildingSideA: isLight ? 'rgba(148, 163, 184, 0.55)' : 'rgba(30, 41, 59, 0.75)',
    buildingSideB: isLight ? 'rgba(100, 116, 139, 0.42)' : 'rgba(15, 23, 42, 0.85)',
    park: isLight ? '#c4d9bc' : '#1c382f',
    water: isLight ? '#91bfce' : '#204556',
    pillar: isLight ? 'rgba(100, 116, 139, 0.35)' : 'rgba(148, 163, 184, 0.25)',
    labelBg: isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.86)'
  };
}
readTheme();
window.addEventListener('themechange', readTheme);

const themeButtons = document.querySelectorAll('.theme-btn');
function syncThemeButtons() {
  themeButtons.forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.theme === themePreference));
  });
}
syncThemeButtons();
themeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    themePreference = btn.dataset.theme;
    applyTheme();
    syncThemeButtons();
    try {
      localStorage.setItem(themeStorageKey, themePreference);
    } catch {
      // Keep the selected theme for this session when storage is unavailable.
    }
  });
});

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (camera.overview) camera.zoom = camera.targetZoom = overviewZoom();
}
new ResizeObserver(resizeCanvas).observe(canvas.parentElement);
resizeCanvas();

// Project 3D world point (wx, wy, wz) -> 2D screen (sx, sy)
function project(wx, wy, wz = 0) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dx = wx - camera.x;
  const dy = wy - camera.y;
  const cosR = Math.cos(camera.rot);
  const sinR = Math.sin(camera.rot);
  const rx = dx * cosR - dy * sinR;
  const ry = dx * sinR + dy * cosR;
  const elevScale = (1 - camera.tilt) * 1.45;
  return {
    sx: w * 0.5 + rx * camera.zoom,
    sy: h * 0.5 + (ry * camera.tilt - wz * elevScale) * camera.zoom,
    depth: ry
  };
}

function cityPath(points, z = 0) {
  ctx.beginPath();
  points.forEach(([x, y], i) => {
    const p = project(x, y, z);
    if (i === 0) ctx.moveTo(p.sx, p.sy);
    else ctx.lineTo(p.sx, p.sy);
  });
}

function cityShape(points, fill, z = 0) {
  cityPath(points, z);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function cityLabel(name, x, y, z = 0) {
  if (camera.zoom < 0.48) return;
  const p = project(x, y, z);
  ctx.font = '600 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.bg;
  ctx.strokeText(name, p.sx, p.sy);
  ctx.fillStyle = theme.muted;
  ctx.fillText(name, p.sx, p.sy);
}

function drawTree(x, y, height, blossom = null) {
  const base = project(x, y);
  const crown = project(x, y, height);
  const size = Math.max(1.5, height * camera.zoom * 0.52);
  ctx.beginPath();
  ctx.moveTo(base.sx, base.sy);
  ctx.lineTo(crown.sx, crown.sy);
  ctx.strokeStyle = theme.isLight ? '#8d7858' : '#675644';
  ctx.lineWidth = Math.max(1, styleZoom());
  ctx.stroke();
  const baseFill = blossom === 'pink'
    ? (theme.isLight ? '#e88db4' : '#9d4d72')
    : blossom === 'yellow'
      ? (theme.isLight ? '#e5bd4b' : '#9a7b2c')
      : (theme.isLight ? '#7ca481' : '#315e51');
  const topFill = blossom === 'pink'
    ? (theme.isLight ? '#f7b6d2' : '#c97098')
    : blossom === 'yellow'
      ? (theme.isLight ? '#f7dc79' : '#c7a444')
      : (theme.isLight ? '#a2bf8a' : '#487c63');
  ctx.beginPath();
  ctx.arc(crown.sx, crown.sy, size, 0, Math.PI * 2);
  ctx.fillStyle = baseFill;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(crown.sx - size * 0.24, crown.sy - size * 0.24, size * 0.66, 0, Math.PI * 2);
  ctx.fillStyle = topFill;
  ctx.fill();
}

function drawCityPark({ x, y, width, depth, water }) {
  const outline = [[-1, -0.16], [-0.81, -0.73], [-0.37, -1], [0.29, -0.86],
    [0.72, -0.97], [1, -0.44], [0.83, 0.42], [0.46, 0.87], [-0.18, 1], [-0.72, 0.74]];
  const shore = scale => outline.map(([u, v]) => [x + u * width * scale, y + v * depth * scale]);
  cityShape(shore(1), water ? (theme.isLight ? '#b7d4cd' : '#233e42') : theme.park);
  if (water) {
    cityShape(shore(0.91), theme.water);
    cityShape(shore(0.72), theme.isLight ? '#a7cfdf' : '#254d61');
    ctx.lineWidth = 1;
    ctx.strokeStyle = theme.isLight ? '#e1f2f4' : '#386276';
    for (let i = 0; i < 5; i++) {
      const startX = x - width * 0.55 + (i % 3) * width * 0.37;
      const startY = y - depth * 0.47 + i * depth * 0.22;
      cityPath([[startX, startY], [startX + width * 0.22, startY - 1]]);
      ctx.stroke();
    }
    return;
  }

  ctx.strokeStyle = theme.isLight ? '#e5dcc1' : '#5b5b44';
  ctx.lineWidth = Math.max(1, 2.6 * styleZoom());
  cityPath([[x - width * 0.83, y], [x - 16, y - 8], [x + 8, y + 8], [x + width * 0.82, y + 5]]);
  ctx.stroke();
  for (let row = -1; row <= 1; row += 2) {
    for (let i = 0; i < 7; i++) {
      // Sprinkle Bengaluru's iconic Tabebuia pink & yellow blossoms into Cubbon Park & Lalbagh.
      const blossom = (row === -1 && i === 2) || (row === 1 && i === 5) ? 'pink'
        : (row === 1 && i === 1) ? 'yellow' : null;
      drawTree(x + (i - 3) * width * 0.23, y + row * depth * (0.43 + (i % 3) * 0.13), 6 + (i % 4) * 1.4, blossom);
    }
  }
}

function drawRoad(road) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  cityPath(road.points);
  ctx.lineWidth = (road.width + 3) * styleZoom();
  ctx.strokeStyle = theme.isLight ? '#c3ccd4' : '#1c2b39';
  ctx.stroke();
  ctx.lineWidth = road.width * styleZoom();
  ctx.strokeStyle = theme.isLight ? '#d7dde3' : '#283949';
  ctx.stroke();
  ctx.lineWidth = Math.max(0.65, styleZoom() * 0.7);
  ctx.strokeStyle = theme.isLight ? '#fbfcfd' : '#627383';
  ctx.setLineDash([5 * styleZoom(), 8 * styleZoom()]);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawTraffic(road, roadIndex) {
  const palette = ['#a85d50', '#dbd4bf', '#7897ac', '#c3a56c', '#77a08e'];
  for (let i = 0; i < road.cars; i++) {
    const direction = i % 2 === 0 ? 1 : -1;
    const speed = 16 + (i % 3) * 3;
    const progress = ((i + 0.35) / road.cars * road.length + trafficTime * speed * direction) % road.length;
    const distance = (progress + road.length) % road.length;
    const segment = road.segments.find(part => distance < part.start + part.size) ?? road.segments.at(-1);
    const offset = road.width * 0.24 * direction;
    const x = segment.x + segment.ux * (distance - segment.start) - segment.uy * offset;
    const y = segment.y + segment.uy * (distance - segment.start) + segment.ux * offset;
    const length = i % 5 === 0 ? 12 : 7;
    const rectangle = (halfLength, halfWidth) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [
      x + u * halfLength * segment.ux - v * halfWidth * segment.uy,
      y + u * halfLength * segment.uy + v * halfWidth * segment.ux
    ]);
    cityShape(rectangle(length * 0.53, 1.8), '#16222b');
    cityShape(rectangle(length * 0.5, 1.5), palette[(i + roadIndex) % palette.length], 1.5);
    cityShape(rectangle(length * 0.24, 1.13), '#344d58', 1.7);
  }
}

function drawVidhanaSoudha() {
  const { x, y } = mapPosition(12.980, 77.591);
  const stone = theme.isLight ? ['#e9d6b1', '#bda47b', '#d6bd92'] : ['#b49b76', '#6d5a45', '#8e7358'];
  drawBuilding({ x, y, w: 52, d: 22, h: 3, colors: stone });
  drawBuilding({ x, y, w: 46, d: 17, h: 12, colors: stone });
  drawBuilding({ x, y: y + 4, w: 18, d: 15, h: 15, colors: stone });
  for (const dx of [-16, -11, -6, 0, 6, 11, 16]) {
    const bottom = project(x + dx, y + 11, 3);
    const top = project(x + dx, y + 11, 12);
    ctx.beginPath();
    ctx.moveTo(bottom.sx, bottom.sy);
    ctx.lineTo(top.sx, top.sy);
    ctx.lineWidth = 1.5 * styleZoom();
    ctx.strokeStyle = stone[0];
    ctx.stroke();
  }
  for (const [dx, base, size] of [[-17, 12, 4], [17, 12, 4], [0, 15, 8]]) {
    const dome = project(x + dx, y, base);
    ctx.beginPath();
    ctx.ellipse(dome.sx, dome.sy, size * camera.zoom, size * camera.zoom * 0.8, 0, Math.PI, 2 * Math.PI);
    ctx.fillStyle = stone[0];
    ctx.fill();
  }
  cityLabel('Vidhana Soudha', x, y - 9, 28);
}

function drawLalbaghGlasshouse() {
  const { x, y } = mapPosition(12.950, 77.585);
  const glass = theme.isLight ? ['#dbf0e6', '#9ec4bd', '#b9dcd1'] : ['#93c6bc', '#456a64', '#62938a'];
  drawBuilding({ x, y, w: 37, d: 13, h: 5, colors: glass });
  for (const side of [-1, 1]) {
    const roof = [
      project(x - 18.5, y, 9), project(x + 18.5, y, 9),
      project(x + 18.5, y + side * 6.5, 5), project(x - 18.5, y + side * 6.5, 5)
    ];
    ctx.beginPath();
    ctx.moveTo(roof[0].sx, roof[0].sy);
    roof.slice(1).forEach(p => ctx.lineTo(p.sx, p.sy));
    ctx.closePath();
    ctx.fillStyle = side > 0 ? glass[2] : glass[0];
    ctx.fill();
  }
  ctx.strokeStyle = glass[0];
  ctx.lineWidth = Math.max(0.8, styleZoom());
  for (let dx = -16; dx <= 16; dx += 4) {
    const base = project(x + dx, y + 6, 0);
    const shoulder = project(x + dx, y + 6, 5);
    const ridge = project(x + dx, y, 9);
    ctx.beginPath();
    ctx.moveTo(base.sx, base.sy);
    ctx.lineTo(shoulder.sx, shoulder.sy);
    ctx.lineTo(ridge.sx, ridge.sy);
    ctx.stroke();
  }
  cityLabel('Lalbagh Glass House', x + 20, y + 15, 4);
}

function drawCity() {
  ctx.save();
  CITY_PARKS.forEach(drawCityPark);
  CITY_ROADS.forEach(drawRoad);
  CITY_ROADS.forEach(drawTraffic);
  const sortedBlocks = CITY_BLOCKS.map(b => ({ b, depth: project(b.x, b.y).depth }))
    .sort((a, b) => a.depth - b.depth);
  sortedBlocks.forEach(({ b }) => drawBuilding(b));
  drawVidhanaSoudha();
  drawLalbaghGlasshouse();
  CITY_PARKS.filter(park => park.name !== 'Lalbagh').forEach(park => cityLabel(park.name, park.x, park.y + 10));
  ctx.restore();
}

// Draw an extruded 3D prism (city building)
function drawBuilding(b) {
  const [roof, sideA, sideB] = b.colors ?? [theme.buildingTop, theme.buildingSideA, theme.buildingSideB];
  const hw = b.w / 2, hd = b.d / 2;
  const corners = [
    [b.x - hw, b.y - hd],
    [b.x + hw, b.y - hd],
    [b.x + hw, b.y + hd],
    [b.x - hw, b.y + hd]
  ];
  const base = corners.map(([cx, cy]) => project(cx, cy, 0));
  const top  = corners.map(([cx, cy]) => project(cx, cy, b.h));

  // Two visible front faces (heuristic using screen y)
  const faces = [[0, 1], [1, 2], [2, 3], [3, 0]];
  faces.forEach(([a, c], idx) => {
    ctx.beginPath();
    ctx.moveTo(base[a].sx, base[a].sy);
    ctx.lineTo(base[c].sx, base[c].sy);
    ctx.lineTo(top[c].sx, top[c].sy);
    ctx.lineTo(top[a].sx, top[a].sy);
    ctx.closePath();
    ctx.fillStyle = idx % 2 === 0 ? sideA : sideB;
    ctx.fill();
  });

  // Roof
  ctx.beginPath();
  ctx.moveTo(top[0].sx, top[0].sy);
  for (let i = 1; i < 4; i++) ctx.lineTo(top[i].sx, top[i].sy);
  ctx.closePath();
  ctx.fillStyle = roof;
  ctx.fill();
}

function isStationInActiveRoute(stId) {
  if (!activeRouteLegs) return false;
  return activeRouteLegs.some(leg => leg.stations.includes(stId));
}

function isSegmentInActiveRoute(lineId, stA, stB) {
  if (!activeRouteLegs) return false;
  return activeRouteLegs.some(leg => {
    if (leg.lineId !== lineId) return false;
    const ia = leg.stations.indexOf(stA);
    const ib = leg.stations.indexOf(stB);
    return ia !== -1 && ib !== -1 && Math.abs(ia - ib) === 1;
  });
}

let lastTime = performance.now();
let pulsePhase = 0;

function tick(now) {
  if (touchLayout.matches && now - lastTime < 32) {
    requestAnimationFrame(tick);
    return;
  }
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (!reducedMotion.matches) pulsePhase += dt * 3.2;
  if (showCity && !reducedMotion.matches) trafficTime += dt;

  // Smooth camera easing
  const ease = reducedMotion.matches ? 1 : 1 - Math.pow(0.001, dt);
  camera.x += (camera.targetX - camera.x) * ease;
  camera.y += (camera.targetY - camera.y) * ease;
  camera.zoom += (camera.targetZoom - camera.zoom) * ease;
  camera.tilt += (camera.targetTilt - camera.tilt) * ease;
  camera.rot += (camera.targetRot - camera.rot) * ease;

  // Positions come straight from the timetable each frame, so motion is smooth and on schedule.
  const trainUpdateInterval = reducedMotion.matches ? 30000 : 0;
  if (now - lastTrainUpdate >= trainUpdateInterval) {
    const selectedTrainId = hoveredTrain?.id;
    trains = scheduledTrainsAt();
    hoveredTrain = trains.find(train => train.id === selectedTrainId) ?? null;
    lastTrainUpdate = now;
  }

  if (canvas.width && canvas.height) drawScene();
  requestAnimationFrame(tick);
}

// Render the same projected coach geometry on the map and in the platform preview.
function draw3DCoach(ctx, project, pRear, pFront, line, isLead, isTail, isHovered = false) {
  const dx = pFront.x - pRear.x;
  const dy = pFront.y - pRear.y;
  const length = Math.hypot(dx, dy);
  if (length < 1) return;

  const driverless = line.id === 'yellow';
  const halfWidth = 2.9;
  const nx = -dy / length * halfWidth;
  const ny = dx / length * halfWidth;
  const height = 7.1;
  const rake = Math.min(0.19, (driverless ? 2.5 : 1.3) / length);
  const rear = h => isTail ? rake * h / height : 0;
  const front = h => isLead ? 1 - rake * h / height : 1;
  const point = (u, v, h) => project(
    pRear.x + dx * u + nx * v,
    pRear.y + dy * u + ny * v,
    pRear.z + (pFront.z - pRear.z) * u + h
  );

  function face(points, colors) {
    let fill = colors;
    if (Array.isArray(colors)) {
      const [a, , , b] = points;
      fill = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
      colors.forEach((color, i) => fill.addColorStop(i / (colors.length - 1), color));
    }
    ctx.beginPath();
    ctx.moveTo(points[0].sx, points[0].sy);
    points.slice(1).forEach(p => ctx.lineTo(p.sx, p.sy));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function side(v, start, end, low, high, fill, lowWidth = 1, highWidth = lowWidth) {
    face([point(start, v * lowWidth, low), point(end, v * lowWidth, low),
      point(end, v * highWidth, high), point(start, v * highWidth, high)], fill);
  }

  function level(start, end, width, h, fill) {
    face([point(start, -width, h), point(end, -width, h),
      point(end, width, h), point(start, width, h)], fill);
  }

  level(0, 1, 1.12, -0.45, 'rgba(2, 6, 23, 0.42)');
  level(0, 1, 0.72, 0, '#202730');

  const visibleSide = point(0.5, 1, 0).depth > point(0.5, -1, 0).depth ? 1 : -1;
  const nearFront = point(1, 0, 0).depth > point(0, 0, 0).depth;
  const v = visibleSide;

  [0.14, 0.69].forEach(u => side(v, u, u + 0.17, 0, 1.25, '#252b33', 0.82));
  face([point(rear(1), v, 1), point(front(1), v, 1),
    point(front(5.9), v, 5.9), point(rear(5.9), v, 5.9)],
    isHovered ? ['#8297a8', '#fafcff', '#c1ced9'] : ['#6e7986', '#d5dce2', '#aeb8c3']);
  side(v, rear(1.5), front(1.5), 1.1, 1.7, '#626e7a');
  side(v, rear(2.65), front(2.65), 2.25, 2.85, line.trainPrimary);
  if (driverless) side(v, rear(5.5), front(5.5), 5.25, 5.75, line.trainPrimary);

  const cabinStart = isTail ? 0.21 : 0.045;
  const cabinEnd = isLead ? 0.79 : 0.955;
  const bay = (cabinEnd - cabinStart) / 2;
  const glass = ['#111920', '#263b48', '#506673'];
  for (let i = 0; i < 2; i++) {
    const u = cabinStart + i * bay;
    side(v, u, u + bay * 0.43, 1.55, 5.38, '#6e7c88');
    side(v, u + bay * 0.025, u + bay * 0.405, 1.68, 5.25, '#bcc6ce');
    side(v, u + bay * 0.025, u + bay * 0.405, 2.25, 2.85, line.trainPrimary);
    side(v, u + bay * 0.205, u + bay * 0.22, 1.68, 5.25, '#74818d');
    side(v, u + bay * 0.07, u + bay * 0.17, 3.35, 5.04, glass);
    side(v, u + bay * 0.255, u + bay * 0.355, 3.35, 5.04, glass);
    side(v, u + bay * 0.51, u + bay * 0.95, 3.35, 5.04, glass);
  }

  if (isLead) side(v, 0.81, front(5.25) - 0.025, 3.5, 5.25, glass);
  if (isTail) side(v, rear(5.25) + 0.025, 0.19, 3.5, 5.25, glass);

  const end = nearFront ? front : rear;
  const hasCab = nearFront ? isLead : isTail;
  function endPanel(low, high, lowerWidth, upperWidth, fill) {
    face([point(end(low), -lowerWidth, low), point(end(low), lowerWidth, low),
      point(end(high), upperWidth, high), point(end(high), -upperWidth, high)], fill);
  }

  if (hasCab) {
    const darkMask = driverless ? '#22262a' : line.trainPrimary;
    endPanel(0.8, 1.65, 0.72, 0.93, ['#303943', '#7f8e99']);
    endPanel(1.65, 5.9, 0.93, 1, [line.trainDark, line.trainPrimary]);
    endPanel(5.9, height, 1, 0.68, line.trainPrimary);
    endPanel(2.2, 6.25, 0.76, driverless ? 0.82 : 0.70, darkMask);
    endPanel(3.05, 5.92, 0.74, 0.70, ['#101820', '#24343f', '#526775']);
    endPanel(2.48, 2.83, 0.25, 0.25, '#181e24');
    [-0.59, 0.59].forEach(offset => {
      const lamp = nearFront ? '#fff6db' : '#ff564e';
      const w = driverless ? 0.19 : 0.12;
      face([point(end(2.1), offset - w, 2.1), point(end(2.1), offset + w, 2.1),
        point(end(2.43), offset + w, 2.43), point(end(2.43), offset - w, 2.43)], lamp);
    });
  } else {
    endPanel(0.85, 5.9, 1, 1, '#333d46');
    endPanel(1.1, 5.5, 0.60, 0.60, '#181f26');
  }

  // Beveled shoulders and a raised equipment housing read clearly from above.
  side(v, rear(height), front(height), 5.9, height,
    ['#8996a3', '#e5ebef'], 1, 0.68);
  level(rear(height), front(height), 0.68, height, ['#bbc5cf', '#f1f5f8', '#aeb9c4']);
  const equipmentStart = 0.32;
  const equipmentEnd = 0.70;
  side(v, equipmentStart, equipmentEnd, height, height + 0.55, '#778693', 0.42);
  level(equipmentStart, equipmentEnd, 0.42, height + 0.55, ['#a4b0bb', '#d5dce3']);
  [0.39, 0.47, 0.55].forEach(u =>
    level(u, u + 0.024, 0.32, height + 0.57, '#778693'));
}

// A six-coach Namma Metro train is about 130 m long.
const TRAIN_LENGTH_UNITS = 0.13 / KM_PER_MAP_UNIT;

function trainPath(samples, z) {
  ctx.beginPath();
  samples.forEach((point, i) => {
    const p = project(point.x, point.y, z ?? point.z);
    if (i === 0) ctx.moveTo(p.sx, p.sy);
    else ctx.lineTo(p.sx, p.sy);
  });
}

// Draw a train as a silver capsule with its line stripe, following the track's curve. It keeps a
// readable minimum size when zoomed out and reaches true length when zoomed in.
function drawTrain(t, line) {
  const hovered = hoveredTrain === t;
  const zoom = camera.zoom;
  const length = Math.max(TRAIN_LENGTH_UNITS, (smallLayout.matches ? 13 : 17) / zoom);
  const width = Math.min(13, 3.4 + 2.6 * Math.sqrt(zoom)) * (hovered ? 1.25 : 1);
  const along = distance => stepAlongLine(t.lineId, t.pos, t.dir, distance);
  const body = Array.from({ length: 7 }, (_, i) => along(length * (0.5 - i / 6)));

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // A fading wake behind a moving train shows its direction; a train at a platform has none.
  if (!t.atStation && !reducedMotion.matches) {
    const wakeLength = length * 1.8;
    const wake = Array.from({ length: 6 }, (_, i) => along(-length * 0.5 - wakeLength * i / 5));
    const from = project(wake[0].x, wake[0].y, wake[0].z);
    const to = project(wake[5].x, wake[5].y, wake[5].z);
    const gradient = ctx.createLinearGradient(from.sx, from.sy, to.sx, to.sy);
    gradient.addColorStop(0, theme.isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(241, 245, 249, 0.6)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    trainPath(wake);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = width * 0.55;
    ctx.stroke();
  }

  // Ground shadow under elevated sections.
  if (center3D(body).z > 8) {
    trainPath(body, 0);
    ctx.strokeStyle = theme.isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(0, 0, 0, 0.4)';
    ctx.lineWidth = width;
    ctx.stroke();
  }

  trainPath(body);
  if (hovered) {
    ctx.shadowColor = line.glow;
    ctx.shadowBlur = 14;
  }
  ctx.strokeStyle = theme.isLight ? line.trainDark : '#020617';
  ctx.lineWidth = width + 2.4;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = theme.isLight ? '#f8fafc' : '#e2e8f0';
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.strokeStyle = line.trainPrimary;
  ctx.lineWidth = Math.max(1.4, width * 0.36);
  ctx.stroke();

  // Cab windscreen at the leading end.
  const cab = along(length * 0.5 - Math.min(length * 0.12, width * 0.45 / zoom));
  const cabPoint = project(cab.x, cab.y, cab.z);
  ctx.beginPath();
  ctx.arc(cabPoint.sx, cabPoint.sy, width * 0.32, 0, Math.PI * 2);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
  ctx.restore();
}

function center3D(points) {
  return points[Math.floor(points.length / 2)];
}

function drawScene() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;
  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, w, h);

  // 1. Isometric Ground Grid
  ctx.strokeStyle = theme.grid;
  ctx.lineWidth = 1;
  for (let gx = -560; gx <= 640; gx += 80) {
    const p1 = project(gx, -480, 0);
    const p2 = project(gx, 440, 0);
    ctx.beginPath(); ctx.moveTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.stroke();
  }
  for (let gy = -480; gy <= 440; gy += 80) {
    const p1 = project(-560, gy, 0);
    const p2 = project(640, gy, 0);
    ctx.beginPath(); ctx.moveTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.stroke();
  }

  if (showCity) drawCity();
  if (activeLineFilter === 'all') {
    ctx.save();
    ctx.globalAlpha = 0.62;
    ctx.lineWidth = 2.5 * Math.max(0.65, styleZoom());
    ctx.lineCap = 'round';
    ctx.setLineDash([1, 6]);
    for (const { color, paths } of PLANNED_CORRIDORS) {
      ctx.strokeStyle = color;
      for (const path of paths) {
        ctx.beginPath();
        path.forEach(({ x, y }, i) => {
          const p = project(x, y);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        });
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 4. Metro Lines (3D Elevated Viaducts + Underground Tunnels + Ground Shadows)
  Object.values(LINES).forEach(line => {
    const dimmedByFilter = activeLineFilter !== 'all' && activeLineFilter !== line.id;
    const baseAlpha = dimmedByFilter ? 0.16 : (activeRouteLegs ? 0.35 : 0.92);

    // Ground shadow under elevated tracks
    ctx.save();
    ctx.beginPath();
    const first = line.segments[0].points[0];
    const origin = project(first.x, first.y);
    ctx.moveTo(origin.sx, origin.sy);
    for (const segment of line.segments) {
      for (const point of segment.points.slice(1)) {
        const p = project(point.x, point.y);
        ctx.lineTo(p.sx, p.sy);
      }
    }
    ctx.strokeStyle = theme.isLight ? 'rgba(15, 23, 42, 0.1)' : 'rgba(0, 0, 0, 0.45)';
    ctx.lineWidth = Math.max(3, 6 * styleZoom());
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();

    // Viaduct support pillars at elevated stations
    if (!dimmedByFilter) {
      ctx.strokeStyle = theme.pillar;
      ctx.lineWidth = Math.max(1.5, 2.5 * styleZoom());
      line.stations.forEach(stId => {
        const s = STATIONS[stId];
        if (s.z > 8) {
          const g = project(s.x, s.y, 0);
          const t = project(s.x, s.y, s.z);
          ctx.beginPath(); ctx.moveTo(g.sx, g.sy); ctx.lineTo(t.sx, t.sy); ctx.stroke();
        }
      });
    }

    // Draw track segments
    for (let i = 0; i < line.stations.length - 1; i++) {
      const stA = line.stations[i];
      const stB = line.stations[i + 1];
      const sA = STATIONS[stA];
      const sB = STATIONS[stB];
      const inRoute = isSegmentInActiveRoute(line.id, stA, stB);
      const isUnderground = sA.z < 8 && sB.z < 8;

      ctx.save();
      ctx.globalAlpha = inRoute ? 1 : baseAlpha;
      ctx.beginPath();
      line.segments[i].points.forEach((point, index) => {
        const p = project(point.x, point.y, point.z);
        if (index === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      });
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Concrete viaduct deck underlay for elevated sections.
      if (!isUnderground) {
        ctx.strokeStyle = theme.isLight ? 'rgba(100, 116, 139, 0.34)' : 'rgba(51, 65, 85, 0.72)';
        ctx.lineWidth = (inRoute ? 10.5 : 8) * Math.max(0.7, styleZoom());
        ctx.stroke();
      }
      ctx.strokeStyle = line.color;
      ctx.lineWidth = (inRoute ? 7.2 : 4.8) * Math.max(0.7, styleZoom());
      if (isUnderground) ctx.setLineDash([6, 5]);
      if (inRoute || !dimmedByFilter) {
        ctx.shadowColor = line.glow;
        ctx.shadowBlur = inRoute ? 18 : 8;
      }
      ctx.stroke();
      ctx.restore();
    }
  });

  trains.forEach(t => {
    if (activeLineFilter !== 'all' && activeLineFilter !== t.lineId) {
      t._screen = null;
      return;
    }
    const center = getTrainWorldPos(t);
    const location = project(center.x, center.y, center.z);
    t._screen = { x: location.sx, y: location.sy };
    drawTrain(t, LINES[t.lineId]);
  });

  // 6. Stations (3D Pins + Labels)
  const stationsArr = Object.values(STATIONS).map(s => {
    const sp = project(s.x, s.y, s.z);
    s._screen = { x: sp.sx, y: sp.sy };
    return { s, sp };
  }).sort((a, b) => a.sp.depth - b.sp.depth);

  const labels = [];
  const keyHubs = new Set([
    'majestic', 'indiranagar', 'mg_road', 'whitefield', 'challaghatta', 'kr_pura',
    'madavara', 'silk_institute', 'rv_road', 'silk_board', 'electronic_city', 'bommasandra',
    'jayanagar', 'yeshwanthpur', 'jayadeva', 'kalena_agrahara', 'sg_palya'
  ]);

  stationsArr.forEach(({ s, sp }) => {
    const visibleByFilter = activeLineFilter === 'all' || s.lines.includes(activeLineFilter);
    const isSelected = s.id === selectedStationId;
    const isDest = s.id === selectedDestId;
    const isHovered = s.id === hoveredStationId;
    const inRoute = isStationInActiveRoute(s.id);
    const routeLineId = isSelected ? activeRouteLegs?.[0]?.lineId
      : isDest ? activeRouteLegs?.at(-1)?.lineId : null;
    const stationLine = LINES[s.lines.includes(activeLineFilter) ? activeLineFilter
      : s.lines.includes(routeLineId) ? routeLineId : s.lines[0]];
    const isHighlighted = isSelected || isDest;

    ctx.save();
    ctx.globalAlpha = visibleByFilter ? 1 : 0.2;

    // Pulsing halo for selected origin or destination
    if (isHighlighted) {
      const r = (13 + Math.sin(pulsePhase) * 4) * Math.max(0.85, styleZoom());
      ctx.beginPath();
      ctx.arc(sp.sx, sp.sy, r, 0, Math.PI * 2);
      ctx.fillStyle = `${stationLine.color}47`;
      ctx.fill();
    }

    // Station node: multi-line capsule for interchanges, crisp ring for regular stations.
    const radius = (s.interchange ? 8 : (isSelected || isDest || isHovered ? 6.8 : 4.8)) * Math.max(0.8, Math.min(1.25, camera.zoom));
    if (s.interchange && s.lines.length > 1) {
      const dotR = Math.max(3.2, radius * 0.44);
      const spacing = dotR * 2.15;
      const capW = spacing * (s.lines.length - 1) + dotR * 2 + 7;
      const capH = dotR * 2 + 7;
      ctx.beginPath();
      ctx.roundRect(sp.sx - capW / 2, sp.sy - capH / 2, capW, capH, capH / 2);
      ctx.fillStyle = isHighlighted ? theme.fg : theme.card;
      ctx.fill();
      ctx.lineWidth = isHighlighted ? 2.5 : 2;
      ctx.strokeStyle = isHighlighted ? stationLine.color : (theme.isLight ? '#334155' : '#e2e8f0');
      ctx.stroke();
      const startX = sp.sx - spacing * (s.lines.length - 1) / 2;
      s.lines.forEach((lid, idx) => {
        ctx.beginPath();
        ctx.arc(startX + idx * spacing, sp.sy, dotR, 0, Math.PI * 2);
        ctx.fillStyle = LINES[lid].color;
        ctx.fill();
      });
    } else {
      ctx.beginPath();
      ctx.arc(sp.sx, sp.sy, radius, 0, Math.PI * 2);
      ctx.fillStyle = isHighlighted ? stationLine.color : theme.card;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = isHighlighted ? theme.fg : stationLine.color;
      ctx.stroke();
    }

    const isHub = keyHubs.has(s.id);
    // The exit popup names the station, and its gate badges would cover the canvas label.
    const labelledByPopup = s.id === exitPopupStationId && !exitPopup.hidden && stationExits(s.id).length > 0;
    if (visibleByFilter && !labelledByPopup && (isHighlighted || isHovered || inRoute || isHub || camera.zoom > 1.2)) {
      const priority = isHighlighted ? 4 : isHovered ? 3 : s.interchange ? 2 : isHub ? 1 : 0;
      labels.push({ s, sp, radius, stationLine, isHighlighted, priority });
    }
    ctx.restore();
  });

  const occupied = [];
  const overlaps = (a, b) => a.left < b.right + 3 && a.right + 3 > b.left
    && a.top < b.bottom + 3 && a.bottom + 3 > b.top;
  labels.sort((a, b) => b.priority - a.priority);
  for (const { s, sp, radius, stationLine, isHighlighted } of labels) {
    const text = s.name;
    ctx.font = (isHighlighted || s.interchange ? '700 ' : '500 ') + '12px system-ui, sans-serif';
    const width = ctx.measureText(text).width + 12;
    const left = sp.sx - width / 2;
    const box = [sp.sy - radius - 22, sp.sy + radius + 5]
      .map(top => ({ left, top, right: left + width, bottom: top + 18 }))
      .find(box => box.left >= 0 && box.right <= w && box.top >= 0 && box.bottom <= h
        && !occupied.some(other => overlaps(box, other))
        && !stationsArr.some(({ sp: pin }) => pin !== sp && pin.sx >= box.left - 3
          && pin.sx <= box.right + 3 && pin.sy >= box.top - 3 && pin.sy <= box.bottom + 3));
    if (!box) continue;
    occupied.push(box);
    s._screen.label = box;

    ctx.fillStyle = isHighlighted ? stationLine.color : theme.labelBg;
    ctx.beginPath();
    ctx.roundRect(left, box.top, width, 18, 5);
    ctx.fill();
    if (!isHighlighted) {
      ctx.strokeStyle = theme.isLight ? 'rgba(15,23,42,0.12)' : 'rgba(148,163,184,0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.fillStyle = isHighlighted ? (stationLine.id === 'purple' ? '#ffffff' : '#0b101b') : theme.fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, sp.sx, box.top + 9.5);
  }
  // Subtle atmospheric vignette so the 3D city diorama sits softly in the frame.
  const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, theme.isLight ? 'rgba(20, 28, 43, 0.08)' : 'rgba(4, 7, 15, 0.42)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  // Sync rotating compass needle with camera yaw.
  const compassNeedle = document.getElementById('compassNeedle');
  if (compassNeedle) compassNeedle.style.transform = `rotate(${Math.round(camera.rot * 180 / Math.PI)}deg)`;

  drawExitGates();
  positionExitPopup();
}

// Gate badges sit on a ring around the selected station, each in the compass
// direction of the real entrance (entrances are too close to the pin to draw to scale).
function exitGateRing(station) {
  const gates = stationExits(station.id);
  const screen = station._screen;
  if (!gates.length || !screen) return [];
  const radius = 30 * Math.max(0.9, Math.min(1.3, camera.zoom));
  const angles = gates.map(gate => {
    const pos = mapPosition(gate.lat, gate.lon);
    const p = project(station.x + (pos.x - station.x) * 40, station.y + (pos.y - station.y) * 40, station.z);
    return Math.atan2(p.sy - screen.y, p.sx - screen.x);
  });
  // Spread gates that point the same way so their badges never overlap.
  const order = angles.map((angle, index) => ({ angle, index })).sort((a, b) => a.angle - b.angle);
  const minGap = Math.min(0.62, (Math.PI * 2) / gates.length);
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 1; i < order.length; i++) {
      const gap = order[i].angle - order[i - 1].angle;
      if (gap < minGap) {
        const push = (minGap - gap) / 2;
        order[i - 1].angle -= push;
        order[i].angle += push;
      }
    }
  }
  const spread = [];
  order.forEach(({ angle, index }) => { spread[index] = angle; });
  return gates.map((gate, index) => ({
    gate,
    x: screen.x + Math.cos(spread[index]) * radius,
    y: screen.y + Math.sin(spread[index]) * radius,
  }));
}

function drawExitGates() {
  const station = exitPopupStationId && STATIONS[exitPopupStationId];
  if (!station || exitPopup.hidden) return;
  const line = LINES[station.lines[0]];
  ctx.save();
  for (const { gate, x, y } of exitGateRing(station)) {
    const active = exitGateKey(gate) === activeExitGate;
    const r = active ? 11 : 9;
    ctx.beginPath();
    ctx.moveTo(station._screen.x, station._screen.y);
    ctx.lineTo(x, y);
    ctx.strokeStyle = active ? line.color : `${line.color}88`;
    ctx.lineWidth = active ? 2.2 : 1.4;
    ctx.setLineDash(active ? [] : [3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = active ? line.color : theme.card;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = active ? theme.fg : line.color;
    ctx.stroke();
    ctx.fillStyle = active ? (line.id === 'purple' || line.id === 'pink' ? '#ffffff' : '#0b101b') : theme.fg;
    ctx.font = `700 ${active ? 11 : 10}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(gate.gate || '?', x, y + 0.5);
  }
  ctx.restore();
}

// =========================================================================
// 5. CANVAS POINTER EVENTS (Pan, Zoom, Hover, Click Station)
// =========================================================================
const mapPointers = new Map();
let mapDragged = false;

function stationAt(x, y, radius = 18) {
  let nearestPin = null;
  let nearestLabel = null;
  let pinDistance = radius;
  let labelDistance = Infinity;
  for (const station of Object.values(STATIONS)) {
    const screen = station._screen;
    if (!screen || (activeLineFilter !== 'all' && !station.lines.includes(activeLineFilter))) continue;
    const distance = Math.hypot(x - screen.x, y - screen.y);
    if (distance < pinDistance) {
      pinDistance = distance;
      nearestPin = station.id;
    }
    const label = screen.label;
    if (label && x >= label.left && x <= label.right && y >= label.top && y <= label.bottom
      && distance < labelDistance) {
      labelDistance = distance;
      nearestLabel = station.id;
    }
  }
  return pinDistance <= 9 ? nearestPin : nearestLabel || nearestPin;
}

function clearMapHover() {
  hoveredStationId = null;
  hoveredTrain = null;
  canvas.style.cursor = '';
  document.getElementById('mapTooltip').classList.add('hidden');
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function mapOffset(point, zoom) {
  const x = (point.x - canvas.clientWidth / 2) / zoom;
  const y = (point.y - canvas.clientHeight / 2) / (zoom * camera.tilt);
  const cos = Math.cos(camera.rot);
  const sin = Math.sin(camera.rot);
  return { x: x * cos + y * sin, y: -x * sin + y * cos };
}

function gestureCenter(points) {
  if (points.length === 1) return points[0];
  const [a, b] = points;
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) };
}

function changeZoom(value) {
  camera.overview = false;
  camera.targetZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value));
}

canvas.addEventListener('pointerdown', e => {
  if (e.button !== 0 || mapPointers.size >= 2) return;
  mapDragged = mapPointers.size > 0;
  mapPointers.set(e.pointerId, canvasPoint(e));
  clearMapHover();
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener('pointermove', e => {
  const point = canvasPoint(e);
  const { x: mx, y: my } = point;
  const rect = canvas.getBoundingClientRect();

  if (mapPointers.has(e.pointerId)) {
    const previous = mapPointers.get(e.pointerId);
    if (!mapDragged && Math.hypot(mx - previous.x, my - previous.y) < 6) return;
    const oldCenter = gestureCenter([...mapPointers.values()]);
    const anchor = mapOffset(oldCenter, camera.zoom);
    mapDragged = true;
    camera.overview = false;
    mapPointers.set(e.pointerId, point);
    const newCenter = gestureCenter([...mapPointers.values()]);
    if (oldCenter.distance > 0) {
      changeZoom(camera.zoom * newCenter.distance / oldCenter.distance);
      camera.zoom = camera.targetZoom;
    }
    const shifted = mapOffset(newCenter, camera.zoom);
    camera.targetX = camera.x += anchor.x - shifted.x;
    camera.targetY = camera.y += anchor.y - shifted.y;
    return;
  }
  if (mapPointers.size) return;

  if (e.pointerType === 'touch') return;
  const foundSt = stationAt(mx, my);
  hoveredStationId = foundSt;

  let foundTrain = null;
  if (!foundSt) {
    let minTD = 16;
    trains.forEach(t => {
      if (!t._screen) return;
      const d = Math.hypot(mx - t._screen.x, my - t._screen.y);
      if (d < minTD) { minTD = d; foundTrain = t; }
    });
  }
  hoveredTrain = foundTrain;

  const tooltip = document.getElementById('mapTooltip');
  if (foundSt) {
    canvas.style.cursor = 'pointer';
    const st = STATIONS[foundSt];
    const lineNames = st.lines.map(l => LINES[l].name).join(' · ');
    tooltip.innerHTML = `<div class="font-semibold">${st.name}</div><div class="text-[var(--muted-foreground)]">${lineNames} · Select to open</div>`;
    tooltip.style.left = Math.min(rect.width - 180, mx + 14) + 'px';
    tooltip.style.top = Math.max(12, my - 42) + 'px';
    tooltip.classList.remove('hidden');
  } else if (foundTrain) {
    canvas.style.cursor = 'pointer';
    showTrainTooltip(foundTrain, mx, my, rect.width);
  } else {
    canvas.style.cursor = 'grab';
    tooltip.classList.add('hidden');
  }
});

function showTrainTooltip(train, x, y, width) {
  const line = LINES[train.lineId];
  const tooltip = document.getElementById('mapTooltip');
  const stop = STATIONS[line.stations[train.stops[train.nextIndex][0]]].name;
  tooltip.innerHTML = `<div class="font-semibold">${line.name} · Timetable estimate</div>
    <div class="text-[var(--muted-foreground)]">Towards ${STATIONS[line.stations[train.terminal]].name}</div>
    <div>${train.atStation ? 'At' : 'Next stop'}: ${stop}</div>`;
  tooltip.style.left = Math.max(8, Math.min(width - 215, x + 14)) + 'px';
  tooltip.style.top = Math.max(12, y - 68) + 'px';
  tooltip.classList.remove('hidden');
}

function arrivalCountdown(seconds) {
  if (seconds <= 0) return 'Due now';
  if (seconds < 60) return 'Arriving in less than a minute';
  return `Arriving in about ${Math.ceil(seconds / 60)} min`;
}

canvas.addEventListener('pointerup', event => {
  const start = mapPointers.get(event.pointerId);
  if (!start) return;
  const point = canvasPoint(event);
  const tap = !mapDragged && Math.hypot(point.x - start.x, point.y - start.y) < 6;
  mapPointers.delete(event.pointerId);
  if (!tap) return;
  const stationId = stationAt(point.x, point.y, event.pointerType === 'touch' ? 24 : 18);
  if (!stationId) {
    if (!exitPopup.hidden) closeExitPopup();
    return;
  }
  // With a trip planned, a tap answers "how do I get out here?"; the popup offers "Start a trip from" too.
  if (selectedDestId && activeRouteLegs?.length && stationId !== selectedStationId) showStationExits(stationId);
  else selectStation(stationId);
});

for (const event of ['pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(event, e => mapPointers.delete(e.pointerId));
}
canvas.addEventListener('pointerleave', clearMapHover);

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const factor = e.deltaY > 0 ? 0.9 : 1.11;
  const point = canvasPoint(e);
  const before = mapOffset(point, camera.targetZoom);
  changeZoom(camera.targetZoom * factor);
  const after = mapOffset(point, camera.targetZoom);
  camera.targetX += before.x - after.x;
  camera.targetY += before.y - after.y;
}, { passive: false });

// =========================================================================
// 6. INSIDE-STATION DRAWER & PLATFORM FINDER UI
// =========================================================================
const drawer = document.getElementById('stationDrawer');
const stationBody = document.getElementById('stationBody');
const mobileMapView = document.getElementById('mobileMapView');
const mobileTripView = document.getElementById('mobileTripView');
const mapSettings = document.querySelector('.map-settings');
const mapExtraControls = document.getElementById('mapExtraControls');

function moveMapControls() {
  document.getElementById(smallLayout.matches ? 'mobileMapOptions' : 'desktopMapOptions').append(mapExtraControls);
  // Desktop shows the journey choices as a sidebar beside the map; phones give them the full screen.
  const mapWorkspace = document.getElementById('mapWorkspace');
  const journey = document.getElementById('mobileJourney');
  if (smallLayout.matches) mapWorkspace.before(journey);
  else mapWorkspace.prepend(journey);
  // Phones show recent trips right under the search bar; desktop keeps them under "Use my location".
  document.getElementById(smallLayout.matches ? 'mapSearch' : 'locationControl')
    .append(document.getElementById('recentTrips'));
}
moveMapControls();
let pendingMobileTrip = false;

function showMobileView(view) {
  exitMobileSearch();
  // Desktop keeps the map in view beside a sidebar, so there is no separate map-only view.
  if (!smallLayout.matches && view === 'map') view = selectedStationId ? 'trip' : 'home';
  document.body.dataset.mobileView = view;
  document.getElementById('mapWorkspace').inert = smallLayout.matches && (view === 'home' || view === 'exit');
  // The drawer doubles as the "choose a starting station" panel until an origin exists.
  if ((view === 'map' || view === 'home' || view === 'exit') && !selectedStationId) drawer.classList.add('hidden');
  if (view !== 'trip' || selectedStationId) delete document.body.dataset.tripOrigin;
  if (view !== 'map') {
    mapSettings.open = false;
    mobileTripView.setAttribute('aria-current', 'page');
    mobileMapView.removeAttribute('aria-current');
  } else {
    mobileMapView.setAttribute('aria-current', 'page');
    mobileTripView.removeAttribute('aria-current');
  }
}

function planMobileTrip() {
  if (!selectedStationId) {
    pendingMobileTrip = true;
    document.body.dataset.tripOrigin = 'pending';
    drawer.classList.remove('hidden');
    showMobileView('trip');
    originSearch.value = '';
    document.getElementById('tripOriginHeading').focus({ preventScroll: true });
    // Lead with location and nearby stations; the full A–Z list opens when the rider taps search.
    refreshNearbyQuietly();
    return;
  }
  showMobileView('trip');
  if (selectedDestId) document.getElementById('drawerStationName').focus({ preventScroll: true });
  else destinationSearch.focus({ preventScroll: true });
}

mobileMapView.addEventListener('click', () => {
  pendingMobileTrip = false;
  exitReturnToTrip = false;
  if (!exitPopup.hidden) updateExitPopupActions();
  showMobileView('map');
});
mobileTripView.addEventListener('click', () => {
  pendingMobileTrip = false;
  showMobileView('home');
  document.getElementById('boardTrain').focus();
});
document.getElementById('mobilePlanTrip').addEventListener('click', planMobileTrip);
smallLayout.addEventListener('change', () => {
  moveMapControls();
  pendingMobileTrip = false;
  showMobileView(smallLayout.matches ? 'home' : 'map');
});

const destinationSearch = document.getElementById('destinationSearch');
const destinationLines = document.getElementById('destinationLines');
const clearDestination = document.getElementById('clearDestination');
const popularDestinations = document.getElementById('popularDestinations');

function stationBadge(lineId, dotOnly = false) {
  const line = LINES[lineId];
  const text = dotOnly ? '' : line.name.replace(' Line', '');
  return `<span class="station-badge" style="--line-color:${line.color}">${text}</span>`;
}

function showDestination() {
  const station = STATIONS[selectedDestId];
  destinationSearch.value = station?.name ?? '';
  destinationLines.innerHTML = station ? station.lines.map(lineId => stationBadge(lineId)).join('') : '';
  clearDestination.hidden = !station;
  document.getElementById('returnTrip').hidden = !station;
}

function chooseDestination(id) {
  if (id === selectedStationId) return;
  selectedDestId = id;
  destinationPicker.close();
  updatePlatformGuidance();
  if (id && activeRouteLegs?.length) saveRecentTrip(selectedStationId, id);
  if (smallLayout.matches && id) {
    document.getElementById('platformResult').focus({ preventScroll: true });
    stationBody.scrollTop = 0;
  }
}

function selectStation(stationId) {
  const st = STATIONS[stationId];
  if (!st) return;
  selectedStationId = stationId;
  playStationSound();

  // Focus 3D camera on the station
  camera.targetX = st.x;
  camera.targetY = st.y;
  camera.overview = false;
  camera.targetZoom = Math.max(smallLayout.matches ? 0.78 : 1.25, camera.targetZoom);

  drawer.classList.remove('hidden');
  showMobileView(pendingMobileTrip || !smallLayout.matches ? 'trip' : 'map');
  pendingMobileTrip = false;
  stationBody.scrollTop = 0;

  document.getElementById('drawerStationName').textContent = st.name;
  const destCtx = document.getElementById('destSearchContext');
  if (destCtx) destCtx.textContent = `From ${st.name} · Where do you want to go?`;
  const kannadaEl = document.getElementById('drawerStationKannada');
  const kannadaName = STATION_KANNADA[st.id] || '';
  kannadaEl.textContent = kannadaName;
  kannadaEl.hidden = !kannadaName;
  const primaryLine = LINES[st.lines.includes(activeLineFilter) ? activeLineFilter : st.lines[0]];
  document.getElementById('stationHeader').style.setProperty('--station-line-color', primaryLine.color);
  document.getElementById('drawerStationMeta').textContent = [
    st.interchange ? 'Interchange' : '', st.type, st.aliases?.length ? `Also known as ${st.aliases.join(', ')}` : ''
  ].filter(Boolean).join(' · ');
  document.getElementById('drawerStationName').focus({ preventScroll: true });
  const mapLink = document.getElementById('stationMapLink');
  mapLink.href = `https://www.openstreetmap.org/?mlat=${st.latitude}&mlon=${st.longitude}#map=17/${st.latitude}/${st.longitude}`;
  const exitCount = stationExits(stationId).length;
  document.getElementById('showExitGates').textContent = exitCount
    ? `Show ${exitCount} exit gate${exitCount === 1 ? '' : 's'} on map` : 'Exit gates';
  const shortExitLabel = exitCount ? `Exits (${exitCount})` : 'Exits';
  document.getElementById('quickExitGates').textContent = shortExitLabel;
  document.getElementById('mobileQuickExits').textContent = shortExitLabel;

  document.getElementById('drawerLineBadges').innerHTML = st.lines.map(lineId => stationBadge(lineId)).join('');
  if (selectedDestId === stationId) selectedDestId = '';
  destinationPicker.close();
  renderDestinationShortcuts();
  renderRecentTrips();
  updatePlatformGuidance();
  renderStationService();
  closeExitPopup();
}

// =========================================================================
// 6b. EXIT GATE POPUP (anchored to the selected station on the map)
// =========================================================================
const exitPopup = document.getElementById('exitPopup');
const exitPopupBody = document.getElementById('exitPopupBody');
const exitsData = typeof STATION_EXITS === 'object' ? STATION_EXITS : { stations: {} };
let exitPopupStationId = null;
let activeExitGate = null;

function stationExits(stationId) {
  return exitsData.stations[stationId] || [];
}

function exitGateKey(gate) {
  return gate.gate || `${gate.lat},${gate.lon}`;
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

function walkLink(gate, landmark) {
  const params = new URLSearchParams({ api: '1', origin: `${gate.lat},${gate.lon}`, travelmode: 'walking' });
  params.set('destination', landmark ? `${landmark.lat},${landmark.lon}` : `${gate.lat},${gate.lon}`);
  return `https://www.google.com/maps/dir/?${params}`;
}

function formatMeters(m) {
  return m < 1000 ? `${Math.max(10, m)} m` : `${(m / 1000).toFixed(1)} km`;
}

function exitGateMarkup(gate, line, mapInteractive) {
  const gateName = escapeText(gate.gate ? `Gate ${gate.gate}` : 'Unlettered entrance');
  const title = gate.label ? `${gate.label}` : `${gate.side} side`;
  const meta = [gate.label ? `${gate.side} side` : '', gate.roads?.length ? `on ${gate.roads.join(' / ')}` : '']
    .filter(Boolean).join(' · ');
  const access = gate.wheelchair === 'yes' ? '<span class="exit-chip exit-chip--access" title="Step-free access mapped">♿ Step-free</span>'
    : gate.wheelchair === 'limited' ? '<span class="exit-chip exit-chip--access" title="Limited step-free access mapped">♿ Limited</span>' : '';
  const unconfirmed = gate.inferred
    ? '<span class="exit-chip" title="This entrance has no gate letter in map data; the letter is only for this map">Letter unconfirmed</span>' : '';
  const landmarks = (gate.landmarks || []).map(item =>
    `<li><a href="${escapeText(walkLink(gate, item))}" target="_blank" rel="noopener" title="Walking directions from ${gateName}">
      <span class="exit-landmark-name">${escapeText(item.name)}</span>
      <span class="exit-landmark-meta">${escapeText(item.kind)} · ${formatMeters(item.m)}</span>
    </a></li>`).join('');
  return `<li class="exit-gate" ${mapInteractive ? `data-gate="${escapeText(exitGateKey(gate))}" tabindex="0"` : ''}>
    <span class="exit-gate-badge" style="--gate-color:${line.color}">${escapeText(gate.gate || '?')}</span>
    <div class="exit-gate-copy">
      <p class="exit-gate-title">${gateName} · ${escapeText(title)}</p>
      ${meta ? `<p class="exit-gate-meta">${escapeText(meta)}</p>` : ''}
      ${access || gate.note || unconfirmed ? `<p class="exit-gate-flags">${access}${unconfirmed}${gate.note ? `<span class="exit-chip">${escapeText(gate.note)}</span>` : ''}</p>` : ''}
      ${landmarks ? `<ul class="exit-landmarks" aria-label="Landmarks near ${gateName}">${landmarks}</ul>` : ''}
    </div>
  </li>`;
}

function renderExitGates(station, gates, body, source, mapInteractive = false) {
  const line = LINES[station.lines[0]];
  body.style.setProperty('--gate-color', line.color);
  body.innerHTML = gates.length
    ? `<ol class="exit-gate-list">${gates.map(gate => exitGateMarkup(gate, line, mapInteractive)).join('')}</ol>`
    : `<p class="exit-empty">Exit gates for this station are not mapped yet.${station.entrances?.length
        ? ` Community data lists ${escapeText(station.entrances.length)} entrance${station.entrances.length === 1 ? '' : 's'}.` : ''}
        Follow the station's exit signage.</p>`;
  source.textContent = gates.length
    ? `OpenStreetMap and reviewed entrance sources, checked ${exitsData.checked}. Confirm with station signage.` : '';
}

function openExitPopup(stationId) {
  const station = STATIONS[stationId];
  if (!station) return;
  exitPopupStationId = stationId;
  activeExitGate = null;
  const gates = stationExits(stationId);
  document.getElementById('exitPopupTitle').textContent = station.name;
  const gateCount = gates.length ? `${gates.length} exit gate${gates.length === 1 ? '' : 's'}` : 'Exit gates';
  document.getElementById('exitPopupKicker').textContent = stationId === selectedDestId && stationId !== selectedStationId
    ? `Your stop · ${gateCount}` : gateCount;
  updateExitPopupActions();
  renderExitGates(station, gates, exitPopupBody, document.getElementById('exitPopupSource'), true);
  exitPopupBody.scrollTop = 0;
  exitPopup.hidden = false;
  document.body.dataset.exitOpen = 'true';
  for (const id of ['showExitGates', 'quickExitGates', 'mobileQuickExits']) {
    document.getElementById(id)?.setAttribute('aria-expanded', 'true');
  }
  positionExitPopup();
  keepStationAbovePopup(station);
  requestAnimationFrame(() => exitPopup.classList.add('is-open'));
}

// When the popup is docked along the bottom, aim the camera so the station
// lands in the uncovered space above it instead of underneath the card.
function keepStationAbovePopup(station) {
  if (!exitPopup.classList.contains('is-docked')) return;
  const h = canvas.parentElement.clientHeight;
  const covered = exitPopup.offsetHeight + 12;
  const lift = Math.max(0, covered / 2 + 16);
  if (lift >= h / 2) return;
  const ry = -lift / (camera.targetTilt * camera.targetZoom);
  camera.targetX = station.x - ry * Math.sin(camera.targetRot);
  camera.targetY = station.y - ry * Math.cos(camera.targetRot);
}

function closeExitPopup() {
  exitPopup.classList.remove('is-open');
  exitPopup.hidden = true;
  delete document.body.dataset.exitOpen;
  exitPopupStationId = null;
  activeExitGate = null;
  for (const id of ['showExitGates', 'quickExitGates', 'mobileQuickExits']) {
    document.getElementById(id)?.setAttribute('aria-expanded', 'false');
  }
  if (exitReturnToTrip && smallLayout.matches) showMobileView('trip');
  exitReturnToTrip = false;
}

// Exit gates for any station, such as the stop where the rider gets off, without changing the trip.
let exitReturnToTrip = false;
function showStationExits(stationId, { fromTrip = false } = {}) {
  const station = STATIONS[stationId];
  if (!station) return;
  if (activeLineFilter !== 'all' && !station.lines.includes(activeLineFilter)) {
    document.querySelector('.line-filter[data-line="all"]').click();
  }
  exitReturnToTrip = fromTrip && smallLayout.matches;
  if (smallLayout.matches) showMobileView('map');
  camera.targetX = station.x;
  camera.targetY = station.y;
  camera.overview = false;
  camera.targetZoom = Math.max(smallLayout.matches ? 0.9 : 1.35, camera.targetZoom);
  openExitPopup(stationId);
  document.getElementById('closeExitPopup').focus({ preventScroll: true });
}

function updateExitPopupActions() {
  const back = document.getElementById('exitBackToTrip');
  const startHere = document.getElementById('exitStartHere');
  back.hidden = !(exitReturnToTrip && smallLayout.matches);
  startHere.hidden = !exitPopupStationId || exitPopupStationId === selectedStationId;
  if (!startHere.hidden) startHere.setAttribute('aria-label', `Start a trip from ${STATIONS[exitPopupStationId].name}`);
  document.getElementById('exitPopupActions').hidden = back.hidden && startHere.hidden;
}

// Keep the popup beside the station pin as the camera eases, pans and zooms.
let exitPopupPlacement = '';
function positionExitPopup() {
  const station = exitPopupStationId && STATIONS[exitPopupStationId];
  if (!station || exitPopup.hidden) return;
  const container = canvas.parentElement;
  const w = container.clientWidth;
  const h = container.clientHeight;
  const docked = smallLayout.matches || w < 560;
  exitPopup.classList.toggle('is-docked', docked);
  if (docked) {
    exitPopup.style.transform = '';
    return;
  }
  const screen = station._screen;
  if (!screen) return;
  const pw = exitPopup.offsetWidth;
  const ph = exitPopup.offsetHeight;
  const gap = 48;
  const margin = 12;
  const right = screen.x + gap + pw <= w - margin;
  const left = !right && screen.x - gap - pw >= margin;
  const x = right ? screen.x + gap : left ? screen.x - gap - pw : Math.min(w - pw - margin, Math.max(margin, screen.x - pw / 2));
  const y = right || left
    ? Math.min(h - ph - margin, Math.max(margin, screen.y - ph / 2))
    : (screen.y + gap + ph <= h - margin ? screen.y + gap : Math.max(margin, screen.y - gap - ph));
  const placement = right ? 'right' : left ? 'left' : 'below';
  if (placement !== exitPopupPlacement) {
    exitPopup.dataset.placement = placement;
    exitPopupPlacement = placement;
  }
  const arrowY = Math.min(ph - 18, Math.max(18, screen.y - y));
  exitPopup.style.setProperty('--arrow-y', `${arrowY}px`);
  exitPopup.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
}

function setActiveExitGate(gate) {
  activeExitGate = gate;
  exitPopupBody.querySelectorAll('.exit-gate').forEach(item => {
    item.classList.toggle('is-active', item.dataset.gate === gate);
  });
}

exitPopupBody.addEventListener('pointerover', event => {
  const item = event.target.closest('.exit-gate');
  if (item) setActiveExitGate(item.dataset.gate);
});
exitPopupBody.addEventListener('pointerleave', () => setActiveExitGate(null));
exitPopupBody.addEventListener('focusin', event => {
  const item = event.target.closest('.exit-gate');
  if (item) setActiveExitGate(item.dataset.gate);
});
exitPopupBody.addEventListener('click', event => {
  const item = event.target.closest('.exit-gate');
  if (item && !event.target.closest('a')) setActiveExitGate(item.dataset.gate);
});
document.getElementById('closeExitPopup').addEventListener('click', () => {
  const backToTrip = exitReturnToTrip;
  closeExitPopup();
  if (!backToTrip) canvas.focus({ preventScroll: true });
});
document.getElementById('exitBackToTrip').addEventListener('click', () => closeExitPopup());
document.getElementById('exitStartHere').addEventListener('click', () => {
  const id = exitPopupStationId;
  exitReturnToTrip = false;
  if (id) selectStation(id);
  if (smallLayout.matches) planMobileTrip();
});
// Any station named in the trip card (transfer, last stop, stops list) opens its exit gates.
document.getElementById('platformResult').addEventListener('click', event => {
  const button = event.target.closest('[data-exits]');
  if (button) showStationExits(button.dataset.exits, { fromTrip: true });
});
for (const id of ['showExitGates', 'quickExitGates', 'mobileQuickExits']) {
  document.getElementById(id)?.addEventListener('click', () => {
    if (!selectedStationId) return;
    if (exitPopupStationId === selectedStationId && !exitPopup.hidden) closeExitPopup();
    else {
      if (smallLayout.matches) showMobileView('map');
      openExitPopup(selectedStationId);
    }
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !exitPopup.hidden && exitPopup.contains(document.activeElement)) {
    closeExitPopup();
    canvas.focus({ preventScroll: true });
  }
});

function updatePlatformGuidance() {
  const container = document.getElementById('platformResult');
  if (!selectedStationId || !selectedDestId) {
    activeRouteLegs = null;
    container.innerHTML = `
      <div class="rounded-xl border border-dashed border-[var(--border)] p-4 text-center space-y-1">
        <div class="text-sm font-medium">Choose a destination</div>
        <p class="text-xs text-[var(--muted-foreground)]">See which line to board, which direction to take, and where to change trains.</p>
      </div>
    `;
    refreshTrainTimes();
    return;
  }

  const legs = findRoute(selectedStationId, selectedDestId);
  activeRouteLegs = legs;
  if (!legs || legs.length === 0) {
    container.textContent = 'No route is available between these stations in the published network.';
    refreshTrainTimes();
    return;
  }

  const firstLeg = legs[0];
  const line = LINES[firstLeg.lineId];
  const destStation = STATIONS[selectedDestId];
  const totalStops = legs.reduce((total, leg) => total + leg.stops, 0);

  function countLabel(count, unit) {
    return `${count} ${unit}${count === 1 ? '' : 's'}`;
  }

  // Platform numbers are shown only when verified; otherwise riders follow the direction signs.
  function platformNote(leg) {
    return leg.platform
      ? `<a class="underline" href="${leg.platform.source}">Platform ${leg.platform.number}</a>`
      : `Platform signed <strong>“Towards ${leg.towards}”</strong>`;
  }

  function exitButton(stationId, label) {
    const count = stationExits(stationId).length;
    return `<button type="button" class="trip-exit-button" data-exits="${stationId}">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/></svg>
      <span class="trip-exit-copy"><strong>${label}</strong>
        <small>${count ? `${countLabel(count, 'exit gate')} with nearby landmarks` : 'Gate letters not mapped yet'}</small></span>
      <span aria-hidden="true" class="trip-exit-chevron">›</span>
    </button>`;
  }

  const pfPill = firstLeg.platform
    ? `<a class="platform-pf-pill" href="${firstLeg.platform.source}">PF ${firstLeg.platform.number}</a>`
    : '';

  let html = `
    <!-- HERO BMRCL OVERHEAD PLATFORM SIGN & PIDS CARD -->
    <div class="trip-boarding" style="--line-color:${line.color}; --line-fg:${line.fasciaFg};">
      <div class="platform-fascia">
        <span class="platform-fascia-line">${line.name}</span>
        <span class="platform-fascia-meta">
          <span>${countLabel(totalStops, 'stop')}${legs.length > 1 ? ` · ${countLabel(legs.length - 1, 'transfer')}` : ''}</span>
          ${pfPill}
        </span>
      </div>

      <div class="trip-boarding-body">
        <div class="trip-platform">
          <span class="trip-platform-arrow" aria-hidden="true">→</span>
          <div class="min-w-0">
            <span class="trip-kicker">Board platform</span>
            <div class="trip-platform-towards">Towards ${firstLeg.towards}</div>
            <div class="trip-platform-note">${platformNote(firstLeg)}</div>
          </div>
        </div>

        <div class="pids-board">
          <div class="pids-header">
            <span class="pids-label"><span class="pids-dot" aria-hidden="true"></span>Next train · PIDS</span>
            <span class="pids-label">IST</span>
          </div>
          <div data-next-line="${line.id}" data-direction="${firstLeg.dir === 1 ? 'fwd' : 'bwd'}"
            data-next-destination="${firstLeg.stations.at(-1)}"></div>
        </div>

        <div class="boarding-sign-detail rounded-lg bg-[var(--background)]/80 border border-[var(--border)] px-3 py-2 text-xs leading-relaxed">
          Follow overhead signs for <strong>"Towards ${firstLeg.towards}"</strong>.
          ${legs.length === 1
            ? `<strong>${destStation.name}</strong> is <strong>${countLabel(firstLeg.stops, 'stop')}</strong> in this direction.`
            : `Ride <strong>${countLabel(firstLeg.stops, 'stop')}</strong> and get off at <strong>${STATIONS[firstLeg.stations[firstLeg.stations.length - 1]].name}</strong> to interchange.`
          }
        </div>
  `;

  // Every step stays visible: each change of train names the platform to look for next.
  html += `<ol class="trip-steps" aria-label="Journey steps">`;
  legs.forEach((leg, idx) => {
    const l = LINES[leg.lineId];
    const alightId = leg.stations.at(-1);
    const last = idx === legs.length - 1;
    html += `<li class="trip-step" style="--line-color:${l.color}">
      <span class="trip-step-dot" aria-hidden="true"></span>
      <div class="min-w-0">
        <p class="trip-step-title">
          <span>${idx === 0 ? `Board at ${STATIONS[leg.stations[0]].name}` : `Change at ${STATIONS[leg.stations[0]].name}`}</span>
          ${idx > 0 ? '<span class="trip-interchange-badge">Interchange</span>' : ''}
        </p>
        <p class="trip-step-line">${l.name} · ${idx === 0 ? `towards ${leg.towards}` : platformNote(leg)}</p>
        <p class="trip-step-meta">${countLabel(leg.stops, 'stop')} · ${last ? 'Get off at' : 'Change at'}
          <button type="button" class="trip-stop-link" data-exits="${alightId}">${STATIONS[alightId].name}</button></p>
      </div>
    </li>`;
  });
  html += `</ol>
      ${exitButton(selectedDestId, `Exit gates at ${destStation.name}`)}
      </div>
    </div>`;

  // Stop-by-stop list: tap any stop to see its exit gates.
  const stopsList = legs.flatMap((leg, legIndex) => leg.stations.slice(legIndex === 0 ? 0 : 1).map(sid => ({ sid, lineId: leg.lineId })))
    .map(({ sid, lineId }, i, all) => {
      const isEnd = i === 0 || i === all.length - 1;
      return `<li><button type="button" class="trip-stop ${isEnd ? 'is-end' : ''}" data-exits="${sid}" style="--line-color:${LINES[lineId].color}">
        <span class="trip-stop-dot" aria-hidden="true"></span><span>${STATIONS[sid].name}</span>
        <span class="trip-stop-exits">${stationExits(sid).length ? 'Exits ›' : ''}</span>
      </button></li>`;
    }).join('');
  html += `
    <details class="trip-detail rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm leading-relaxed">
      <summary>Stops along the way · tap a stop for its exits</summary>
      <ol class="trip-stops">${stopsList}</ol>
    </details>
  `;

  html += `      <details class="train-illustration rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
        <summary>Train illustration</summary>
      <figure class="rounded-xl border border-[var(--border)] bg-[var(--background)] overflow-hidden">
        <figcaption class="flex items-center justify-between flex-wrap gap-1 px-3 pt-2 text-xs text-[var(--muted-foreground)]">
          <span class="font-mono text-[var(--destination-label)]">→ ${firstLeg.towards}</span>
        </figcaption>
        <canvas id="trainPreview" width="720" height="300" class="block w-full h-auto"
          role="img" aria-label="Three-quarter view of a Namma Metro ${line.name} train"></canvas>
      </figure>

      </details>
`;
  container.innerHTML = html;
  refreshTrainTimes();
  const preview = document.getElementById('trainPreview').getContext('2d');
  const previewProject = (x, y, z) => ({
    sx: 573 - x * 17 + y * 12,
    sy: 118 + x * 3.8 + y * 6 - z * 15,
    depth: x * 3.8 + y * 6
  });
  // Draw a minimal Namma Metro station backdrop: track bed, platform slab, yellow safety line & overhead fascia.
  function previewPoly(pts, fill) {
    preview.beginPath();
    pts.forEach(([x, y, z], idx) => {
      const p = previewProject(x, y, z);
      if (idx === 0) preview.moveTo(p.sx, p.sy);
      else preview.lineTo(p.sx, p.sy);
    });
    preview.closePath();
    preview.fillStyle = fill;
    preview.fill();
  }
  // Track bed & steel rails
  previewPoly([[-8, -5, -0.8], [36, -5, -0.8], [36, 4.2, -0.8], [-8, 4.2, -0.8]], theme.isLight ? '#cbd5e1' : '#0f172a');
  previewPoly([[-8, -2.0, -0.5], [36, -2.0, -0.5], [36, -1.5, -0.5], [-8, -1.5, -0.5]], '#64748b');
  previewPoly([[-8, 1.5, -0.5], [36, 1.5, -0.5], [36, 2.0, -0.5], [-8, 2.0, -0.5]], '#64748b');
  // Overhead line-colored fascia strip
  previewPoly([[-4, -6.5, 11.4], [32, -6.5, 11.4], [32, -6.5, 10.2], [-4, -6.5, 10.2]], line.color);
  // 3D Train coaches
  draw3DCoach(preview, previewProject, { x: 0, y: 0, z: 0 }, { x: 13, y: 0, z: 0 }, line, false, false);
  draw3DCoach(preview, previewProject, { x: 13.5, y: 0, z: 0 }, { x: 28, y: 0, z: 0 }, line, true, false);
  // Foreground concrete platform edge & yellow tactile safety line
  previewPoly([[-8, 4.1, 1.0], [36, 4.1, 1.0], [36, 14, 1.0], [-8, 14, 1.0]], theme.isLight ? '#e7e4dc' : '#1e293b');
  previewPoly([[-8, 4.1, -0.8], [36, 4.1, -0.8], [36, 4.1, 1.0], [-8, 4.1, 1.0]], theme.isLight ? '#b8b4aa' : '#0f172a');
  previewPoly([[-8, 4.7, 1.05], [36, 4.7, 1.05], [36, 5.45, 1.05], [-8, 5.45, 1.05]], '#f59e0b');
}

function stationDirections(station, line) {
  const index = line.stations.indexOf(station.id);
  return [
    ...(index < line.stations.length - 1 ? ['fwd'] : []),
    ...(index > 0 ? ['bwd'] : [])
  ];
}

function boardingInstruction(legs, hasEstimate) {
  if (!legs?.length) return '';
  const [first, transfer] = legs;
  const alight = STATIONS[first.stations.at(-1)].name;
  const train = hasEstimate ? 'Take this train to' : 'Board towards ' + first.towards + ' and get off at';
  return transfer
    ? `${train} <strong>${alight}</strong>. Change to the ${LINES[transfer.lineId].name} towards ${transfer.towards}.`
    : `${train} <strong>${alight}</strong>.`;
}

function boardingTerminal(boarding) {
  const line = LINES[boarding.lineId];
  const terminal = boarding.approach?.terminal ?? boarding.arrival.terminal;
  return terminal === undefined ? line.termini[boarding.direction] : STATIONS[line.stations[terminal]].name;
}

function arrivalMarkup(arrival, approach, instruction = '') {
  const distance = approach?.kilometers ?? null;
  const status = approach ? (distance < 0.005 ? 'At station · timetable estimate'
    : `${arrivalCountdown(approach.seconds)} · ${distance < 0.1 ? `${Math.max(10, Math.round(distance * 100) * 10)} m` : `${distance.toFixed(1)} km`} away along the track`)
    : arrival.waitSeconds > 0 && arrival.waitSeconds < 3600 ? arrivalCountdown(arrival.waitSeconds) : '';
  return `<p class="font-bold tabular-nums">${arrival.value}</p>
    ${status ? `<p class="text-sm font-semibold text-[var(--positive)]">${status}</p>` : ''}
    ${instruction ? `<p class="text-sm mt-1">${instruction}</p>` : ''}
    <a href="${arrival.source}" class="text-xs underline text-[var(--muted-foreground)]">${arrival.note}</a>`;
}

function renderStationArrival(station, boardings, routeBoarding) {
  document.getElementById('mobilePlanTrip').textContent = routeBoarding ? 'View trip' : 'Plan trip';
  document.getElementById('stationArrivalHeading').textContent = routeBoarding
    ? 'Next train for your trip' : 'Next train at this station';
  if (routeBoarding) boardings = [routeBoarding];
  const summary = document.getElementById('stationArrival');
  const candidates = boardings.map(boarding => ({
    ...boarding, seconds: boarding.approach?.seconds ?? boarding.arrival.waitSeconds
  })).filter(boarding => Number.isFinite(boarding.seconds));
  const next = candidates.sort((a, b) => a.seconds - b.seconds)[0];
  let markup;
  if (next) {
    const { lineId, arrival, seconds } = next;
    const towards = boardingTerminal(next);
    const headline = seconds === 0 ? 'Train at station' : seconds < 3600 ? arrivalCountdown(seconds) : arrival.value;
    markup = `<p class="text-lg font-bold text-[var(--positive)]">${headline}</p>
      <p class="text-sm">${stationBadge(lineId)} Towards ${towards}</p>
      ${routeBoarding ? `<p class="text-sm">${boardingInstruction(activeRouteLegs, true)}</p>` : ''}
      <a href="${arrival.source}" class="text-xs underline text-[var(--muted-foreground)]">${arrival.note.startsWith('Published') ? arrival.note : 'Timetable estimate'}</a>`;
  } else {
    const frequencies = station.lines.map(lineId => boardings.find(boarding => boarding.lineId === lineId &&
      boarding.arrival.note.startsWith('Published frequency'))).filter(Boolean);
    markup = frequencies.length ? frequencies.map(({ lineId, arrival }) =>
      `<p class="text-sm">${stationBadge(lineId)} ${arrival.value}</p>
        <a href="${arrival.source}" class="text-xs underline text-[var(--muted-foreground)]">Published frequency · individual arrival times unavailable</a>`).join('')
      : '<p class="text-sm text-[var(--muted-foreground)]">No upcoming arrival estimate available.</p>';
    if (routeBoarding) markup += `<p class="text-sm">${boardingInstruction(activeRouteLegs, false)}</p>`;
  }
  if (summary.innerHTML !== markup) summary.innerHTML = markup;
}

function refreshTrainTimes() {
  if (!selectedStationId) return;
  const now = new Date();
  const vehicles = scheduledTrainsAt(now);
  const station = STATIONS[selectedStationId];
  const boardings = new Map();
  for (const lineId of station.lines) {
    for (const direction of stationDirections(station, LINES[lineId])) {
      const arrival = arrivalPresentation(station.id, lineId, direction, null, now);
      const approach = approachingTrain(vehicles, station.id, lineId, direction);
      boardings.set(`${lineId}:${direction}`, { lineId, direction, arrival, approach });
    }
  }
  const leg = activeRouteLegs?.[0];
  const routeBoarding = leg ? {
    lineId: leg.lineId,
    direction: leg.dir === 1 ? 'fwd' : 'bwd',
    destination: leg.stations.at(-1)
  } : null;
  if (routeBoarding) {
    const { lineId, direction, destination } = routeBoarding;
    routeBoarding.approach = approachingTrain(vehicles, station.id, lineId, direction, destination);
    routeBoarding.arrival = arrivalPresentation(station.id, lineId, direction, destination, now);
  }
  renderStationArrival(station, [...boardings.values()], routeBoarding);
  document.querySelectorAll('[data-next-line]').forEach(card => {
    const { nextLine, direction, nextDestination } = card.dataset;
    const boarding = nextDestination ? routeBoarding : boardings.get(`${nextLine}:${direction}`);
    if (!boarding) return;
    const { approach, arrival } = boarding;
    const displayArrival = approach?.seconds === 0 ? { ...arrival, value: 'Due now' } : arrival;
    const hasEstimate = Boolean(approach) || Number.isFinite(arrival.waitSeconds);
    const instruction = nextDestination ? boardingInstruction(activeRouteLegs, hasEstimate) : '';
    const markup = arrivalMarkup(displayArrival, approach, instruction);
    if (card.innerHTML !== markup) card.innerHTML = markup;
  });
}

const timetableDialog = document.getElementById('timetableDialog');
const timetableDate = document.getElementById('timetableDate');
const timetableSearch = document.getElementById('timetableSearch');
const timetableRowsView = document.getElementById('timetableRows');
let timetableStationId = '';

function renderTimetable() {
  if (!timetableDate.value || !timetableDate.validity.valid) {
    timetableRowsView.textContent = 'Choose a date within the timetable dataset’s date range.';
    return;
  }
  const date = timetableDate.value;
  const station = STATIONS[timetableStationId];
  if (!station) {
    timetableRowsView.textContent = 'Choose a station to view its timetable.';
    return;
  }
  timetableRowsView.innerHTML = station.lines.map(lineId => {
    const service = METRO_NETWORK.service[lineId];
    const line = LINES[lineId];
    const yellowHeadway = lineId === 'yellow' && usesFrequencyOnly(lineId, date);
    return `<section class="timetable-section">
      <h3 class="font-semibold">${stationBadge(lineId)} <span>${line.name}</span></h3>
      ${stationDirections(station, line).map(direction => {
        const title = `<h4 class="text-sm font-semibold">Towards ${line.termini[direction]}</h4>`;
        if (lineId === 'pink') {
          const bounds = publishedPinkBounds(direction, date);
          if (!bounds) return `${title}<p class="text-sm">This service had not opened on the selected date.</p>`;
          return `${title}<p class="text-sm">${publishedFrequency(lineId, date)}</p>
            <p class="text-sm text-[var(--muted-foreground)]">First terminal departure ${formatHHMM(bounds.first)} IST · last ${formatHHMM(bounds.last)} IST.
            ${station.id === line.stations[direction === 'fwd' ? 0 : line.stations.length - 1] ?
              'Individual scheduled times between these departures are unavailable.' :
              'These times are for the departure terminal. Stop-level arrival times are unavailable.'}</p>`;
        }
        const rows = timetableRows(station.id, lineId, direction, date);
        if (!rows.length) return `${title}<p class="text-sm">No timetable records for this direction and date.</p>`;
        if (yellowHeadway) return `${title}<p class="text-sm">${publishedFrequency(lineId, date)}</p>
          <p class="text-sm text-[var(--muted-foreground)]">First and last arrivals in the August timetable are about
            ${clockTime(rows[0][0])} and ${clockTime(rows.at(-1)[0])} IST. The November frequency update did not publish individual arrival times.</p>`;
        return `<details class="timetable-direction">
          <summary>Towards ${line.termini[direction]} · ${rows.length} estimated times</summary>
          <table class="w-full text-left text-sm">
            <caption class="text-left text-[var(--muted-foreground)]">Timetable estimates · IST</caption>
            <thead><tr><th scope="col">Arrival</th><th scope="col">Train terminates at</th></tr></thead>
            <tbody>${rows.map(([seconds, terminal]) => `<tr><td>${clockTime(seconds)}${seconds >= DAY_SECONDS ? ' (+1 day)' : ''}</td>
              <td>${STATIONS[line.stations[terminal]].name}</td></tr>`).join('')}</tbody>
          </table>
        </details>`;
      }).join('')}
      <a class="text-sm underline text-[var(--link)]" href="${lineId === 'pink' || yellowHeadway ? service.source : TIMETABLE_SOURCE}">
        ${lineId === 'pink' || yellowHeadway ? 'BMRCL service notice' : 'Community timetable source and methodology'}
      </a>
    </section>`;
  }).join('') + '<p class="text-sm text-[var(--muted-foreground)]">Special service changes may override these times. <a class="underline text-[var(--link)]" href="https://www.bmrc.co.in/metro-timings/">Check BMRCL service information</a>.</p>';
}

timetableDate.addEventListener('change', renderTimetable);
function openTimetable() {
  timetableStationId = selectedStationId || '';
  timetablePicker.close();
  timetableDate.value = istDate();
  renderTimetable();
  timetableDialog.showModal();
}
document.getElementById('viewTimetable').addEventListener('click', openTimetable);
document.getElementById('openTimetable').addEventListener('click', openTimetable);
document.getElementById('mobileTimetable').addEventListener('click', openTimetable);

function renderStationService() {
  const station = STATIONS[selectedStationId];
  document.getElementById('stationService').innerHTML = `
    ${station.lines.map(lineId => {
      const line = LINES[lineId];
      return `<div class="rounded-xl border border-[var(--border)] p-3 space-y-2">
        <p class="text-sm font-semibold">${stationBadge(lineId)} ${line.name}</p>
        ${stationDirections(station, line).map(direction => `
          <div>
            <p class="text-sm">Towards ${line.termini[direction]}</p>
            <div data-next-line="${lineId}" data-direction="${direction}"></div>
          </div>`).join('')}
      </div>`;
    }).join('')}`;
  refreshTrainTimes();
}

window.setInterval(refreshTrainTimes, 15000);

const timeFormatSelect = document.getElementById('timeFormatSelect');
timeFormatSelect.value = timeFormat;
timeFormatSelect.addEventListener('change', () => {
  timeFormat = timeFormatSelect.value;
  try {
    localStorage.setItem(timeFormatStorageKey, timeFormat);
  } catch {
    // Keep the selected format for this session when storage is unavailable.
  }
  if (selectedStationId) {
    updatePlatformGuidance();
    renderStationService();
  }
  if (timetableDialog.open) renderTimetable();
});

const sourcesDialog = document.getElementById('sourcesDialog');
for (const id of ['openSources', 'trainMapInfo', 'mobileDataSources']) {
  document.getElementById(id).addEventListener('click', () => sourcesDialog.showModal());
}
document.getElementById('networkStatus').textContent = METRO_NETWORK.status;
document.getElementById('sourceLinks').innerHTML = METRO_NETWORK.sources.map(source =>
  `<li><a href="${source.url}" class="underline text-[var(--link)]">${source.name}</a>
    <p class="text-sm text-[var(--muted-foreground)]">${source.covers}</p></li>`).join('');

// =========================================================================
// 7. UI CONTROLS & SEARCH HANDLERS
// =========================================================================
document.getElementById('closeDrawer').addEventListener('click', () => {
  drawer.classList.add('hidden');
  closeExitPopup();
  selectedStationId = null;
  selectedDestId = '';
  activeRouteLegs = null;
  showMobileView('map');
  renderRecentTrips();
});

// Line filter buttons
document.querySelectorAll('.line-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    activeLineFilter = btn.dataset.line;
    document.querySelectorAll('.line-filter').forEach(b => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
  });
});

const locateStation = document.getElementById('locateStation');
const locationStatus = document.getElementById('locationStatus');

function showLocationStatus(message) {
  locationStatus.textContent = message;
  locationStatus.classList.remove('hidden');
  const originStatus = document.getElementById('originStatus');
  originStatus.textContent = message;
  originStatus.hidden = false;
}

document.getElementById('originLocate').addEventListener('click', () => locateStation.click());

// The last position the browser gave us, so the Trip tab can offer the few stations around the rider.
let userCoords = null;
const MAX_NEARBY_KM = 5;

function walkLabel(km) {
  const distance = km < 1 ? `${Math.max(50, Math.round(km * 20) * 50)} m` : `${km.toFixed(1)} km`;
  // About 4.5 km/h, padded a little because streets are longer than a straight line.
  return km < 2.5 ? `${distance} · ~${Math.max(1, Math.round(km * 1.3 / 4.5 * 60))} min walk` : distance;
}

function renderNearbyStations() {
  const section = document.getElementById('nearbyStations');
  const nearby = userCoords
    ? nearestMappedStations(userCoords.latitude, userCoords.longitude, 3).filter(({ distanceKm }) => distanceKm <= MAX_NEARBY_KM)
    : [];
  section.hidden = !nearby.length;
  document.getElementById('nearbyStationsList').innerHTML = nearby.map(({ id, distanceKm }, index) => `
    <button type="button" class="nearby-station" data-station="${id}">
      <span class="nearby-station-name">${STATIONS[id].name}${index === 0 ? ' <span class="nearby-tag">Nearest</span>' : ''}</span>
      <span class="nearby-station-meta">${STATIONS[id].lines.map(lineId => stationBadge(lineId)).join('')}
        <span>${walkLabel(distanceKm)}</span></span>
    </button>`).join('');
}

document.getElementById('nearbyStationsList').addEventListener('click', event => {
  const button = event.target.closest('button[data-station]');
  if (!button) return;
  selectBoardingOrigin(button.dataset.station);
});

// If the rider already allowed location, refresh the nearby list without another prompt.
async function refreshNearbyQuietly() {
  if (!navigator.geolocation || !navigator.permissions?.query) return;
  try {
    const status = await navigator.permissions.query({ name: 'geolocation' });
    if (status.state !== 'granted') return;
  } catch {
    return;
  }
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    userCoords = coords;
    renderNearbyStations();
  }, () => {}, { timeout: 10000, maximumAge: 120000 });
}

// `automatic` is the lookup made on page load: it must not take over once the rider has picked
// a station themselves, and a refusal stays quiet (the rider already answered the browser).
function locateNearestStation({ automatic = false } = {}) {
  if (!navigator.geolocation) {
    if (!automatic) showLocationStatus('Location is unavailable in this browser. Search for a station instead.');
    return;
  }

  const fromBoarding = document.body.dataset.tripOrigin === 'pending';
  locateStation.disabled = true;
  showLocationStatus('Finding the nearest mapped station…');
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    locateStation.disabled = false;
    userCoords = coords;
    renderNearbyStations();
    if ((automatic && selectedStationId) || (fromBoarding && !pendingMobileTrip)) {
      locationStatus.classList.add('hidden');
      document.getElementById('originStatus').hidden = true;
      return;
    }
    const { id, distanceKm } = findNearestMappedStation(coords.latitude, coords.longitude);
    if (distanceKm > 30) {
      showLocationStatus('No mapped station within 30 km. Search for a station to explore the map.');
      return;
    }
    if (activeLineFilter !== 'all' && !STATIONS[id].lines.includes(activeLineFilter)) {
      document.querySelector('.line-filter[data-line="all"]').click();
    }
    showLocationStatus(`Nearest mapped station: ${STATIONS[id].name} · ${distanceKm.toFixed(1)} km straight-line`);
    if (fromBoarding) {
      selectBoardingOrigin(id);
      return;
    }
    selectStation(id);
    // Finding your station means you want to travel: go straight to "Where do you want to go?".
    if (smallLayout.matches) planMobileTrip();
    else destinationSearch.focus({ preventScroll: true });
  }, error => {
    locateStation.disabled = false;
    if (automatic && (error.code === 1 || selectedStationId)) {
      locationStatus.classList.add('hidden');
      document.getElementById('originStatus').hidden = true;
      return;
    }
    const message = error.code === 1 ? 'Location access was blocked.'
      : error.code === 3 ? 'Finding your location timed out.' : 'Your location is unavailable.';
    showLocationStatus(`${message} Retry or search for a station.`);
  }, { timeout: 10000, maximumAge: 60000 });
}

locateStation.addEventListener('click', () => locateNearestStation());

let showCity = true;
const cityToggle = document.getElementById('cityToggle');
cityToggle.addEventListener('click', () => {
  showCity = !showCity;
  cityToggle.textContent = showCity ? 'City on' : 'City off';
  cityToggle.setAttribute('aria-pressed', String(showCity));
});

const stationSoundToggle = document.getElementById('stationSoundToggle');
const SoundContext = window.AudioContext || window.webkitAudioContext;
let stationAudio;
let stationSoundOn = false;
let lastChime = -Infinity;

try {
  stationSoundOn = localStorage.getItem('namma-metro-station-sound') === 'on';
} catch {
  // Sound remains optional in browsers that block storage.
}

function updateStationSoundButton() {
  stationSoundToggle.setAttribute('aria-pressed', String(stationSoundOn));
  stationSoundToggle.textContent = stationSoundOn ? 'Station sound on' : 'Station sound off';
}

async function playStationSound() {
  if (!stationSoundOn || !SoundContext) return;
  if (performance.now() - lastChime < 280) return;
  lastChime = performance.now();
  try {
    stationAudio ??= new SoundContext();
    if (stationAudio.state === 'suspended') await stationAudio.resume();
    if (!stationSoundOn || stationAudio.state !== 'running') return;
    const start = stationAudio.currentTime;
    [659.25, 880].forEach((frequency, index) => {
      const time = start + index * 0.085;
      const tone = stationAudio.createOscillator();
      const envelope = stationAudio.createGain();
      tone.type = 'sine';
      tone.frequency.value = frequency;
      envelope.gain.setValueAtTime(0.0001, time);
      envelope.gain.exponentialRampToValueAtTime(0.11, time + 0.016);
      envelope.gain.exponentialRampToValueAtTime(0.0001, time + 0.17);
      tone.connect(envelope);
      envelope.connect(stationAudio.destination);
      tone.start(time);
      tone.stop(time + 0.18);
    });
  } catch {
    // Audio availability does not affect station selection.
  }
}

stationSoundToggle.hidden = !SoundContext;
updateStationSoundButton();
stationSoundToggle.addEventListener('click', () => {
  stationSoundOn = !stationSoundOn;
  updateStationSoundButton();
  try {
    localStorage.setItem('namma-metro-station-sound', stationSoundOn ? 'on' : 'off');
  } catch {
    // Keep the preference for this session.
  }
  if (stationSoundOn) playStationSound();
});

// Camera controls
document.getElementById('resetCamera').addEventListener('click', () => {
  camera.targetX = 25;
  camera.targetY = 100;
  camera.overview = true;
  camera.targetZoom = overviewZoom();
  document.getElementById('tiltToggle').textContent = '3D Tilt';
  document.querySelector('.map-settings').open = false;
  camera.targetTilt = 0.58;
  camera.targetRot = -0.20;
});

document.getElementById('zoomIn').addEventListener('click', () => {
  changeZoom(camera.targetZoom * 1.25);
});
document.getElementById('zoomOut').addEventListener('click', () => {
  changeZoom(camera.targetZoom * 0.8);
});
document.getElementById('tiltToggle').addEventListener('click', e => {
  camera.targetTilt = camera.targetTilt < 0.8 ? 0.98 : 0.58;
  e.target.textContent = camera.targetTilt > 0.8 ? '2D Top' : '3D Tilt';
});
document.getElementById('rotateBtn').addEventListener('click', () => {
  camera.targetRot += Math.PI / 6;
});
document.getElementById('compassBtn')?.addEventListener('click', () => {
  camera.targetRot = Math.abs(camera.targetRot) < 0.05 ? -0.20 : 0;
});

// Origin and destination use the same searchable, color-coded station rows.
const sortedStations = Object.values(STATIONS).sort((a, b) => a.name.localeCompare(b.name));
function bindStationPicker(input, results, { onChoose, exclude = () => null, onClose, initialQuery = () => input.value }) {
  const buttons = () => Array.from(results.querySelectorAll('button'));
  const close = () => {
    results.hidden = true;
    onClose?.();
  };

  function render(query) {
    const q = query.trim().toLowerCase();
    const matches = sortedStations.filter(station => station.id !== exclude() &&
      [station.name, ...(station.aliases ?? []), ...station.lines.map(id => LINES[id].name)]
        .some(name => name.toLowerCase().includes(q)));
    const exact = matches.findIndex(station => [station.name, ...(station.aliases ?? [])]
      .some(name => name.toLowerCase() === q));
    if (exact > 0) matches.unshift(...matches.splice(exact, 1));
    results.innerHTML = matches.length ? matches.map(station => `
      <button type="button" class="station-option" data-station="${station.id}">
        <span>${station.name}</span>
        <span class="station-badges">${station.lines.map(id => stationBadge(id)).join('')}</span>
      </button>`).join('') : '<p class="station-empty" role="status">No matching stations</p>';
    results.scrollTop = 0;
    results.hidden = false;
  }

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('click', () => {
    if (results.hidden) render(initialQuery());
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowDown') {
      if (results.hidden) render(initialQuery());
      const first = buttons()[0];
      if (!results.hidden && first) {
        event.preventDefault();
        first.focus();
      }
    } else if (event.key === 'Enter' && !results.hidden) {
      event.preventDefault();
      buttons()[0]?.click();
    }
  });
  results.addEventListener('click', event => {
    const option = event.target.closest('button[data-station]');
    if (option) onChoose(option.dataset.station);
  });
  results.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      close();
      input.focus();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const options = buttons();
      const index = options.indexOf(document.activeElement);
      const next = index + (event.key === 'ArrowDown' ? 1 : -1);
      if (next < 0) input.focus();
      else options[next]?.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!results.hidden && event.target !== input && !results.contains(event.target)) close();
  });
  document.addEventListener('click', event => {
    if (!results.hidden && event.target !== input && !results.contains(event.target)) close();
  }, { capture: true });
  return { close, open: () => render(initialQuery()) };
}

const quickSearch = document.getElementById('quickSearch');
const originPicker = bindStationPicker(quickSearch, document.getElementById('quickSearchResults'), {
  onChoose(id) {
    quickSearch.value = '';
    originPicker.close();
    selectStation(id);
    // Searching for a starting station skips the separate "Plan trip" tap on phones.
    if (smallLayout.matches) planMobileTrip();
  }
});
const originSearch = document.getElementById('originSearch');
const tripOriginPicker = bindStationPicker(originSearch, document.getElementById('originResults'), {
  onChoose(id) {
    exitMobileSearch();
    tripOriginPicker.close();
    originSearch.blur();
    selectBoardingOrigin(id);
  }
});
const destinationPicker = bindStationPicker(destinationSearch, document.getElementById('destinationResults'), {
  initialQuery: () => destinationSearch.value === STATIONS[selectedDestId]?.name ? '' : destinationSearch.value,
  exclude: () => selectedStationId,
  onClose: showDestination,
  onChoose(id) {
    exitMobileSearch();
    chooseDestination(id);
    if (smallLayout.matches) destinationSearch.blur();
    else destinationSearch.focus({ preventScroll: true });
  }
});

function selectBoardingOrigin(id) {
  selectStation(id);
  if (selectedDestId && activeRouteLegs?.length) saveRecentTrip(id, selectedDestId);
  planMobileTrip();
  if (!selectedDestId) destinationPicker.open();
}

document.getElementById('boardTrain').addEventListener('click', () => {
  selectedDestId = '';
  pendingMobileTrip = true;
  showMobileView('trip');
  document.body.dataset.tripOrigin = 'pending';
  drawer.classList.remove('hidden');
  originSearch.value = '';
  if (smallLayout.matches) {
    document.getElementById('tripOriginHeading').focus({ preventScroll: true });
    tripOriginPicker.open();
  } else {
    tripOriginPicker.close();
    originSearch.focus({ preventScroll: true });
  }
  refreshNearbyQuietly();
});

const mobileExitSearch = document.getElementById('mobileExitSearch');
const mobileExitAnswer = document.getElementById('mobileExitAnswer');
const mobileExitPicker = bindStationPicker(mobileExitSearch, document.getElementById('mobileExitStations'), {
  initialQuery: () => '',
  onChoose(id) {
    const station = STATIONS[id];
    exitMobileSearch();
    mobileExitPicker.close();
    mobileExitSearch.blur();
    mobileExitSearch.value = station.name;
    document.getElementById('mobileExitStationName').textContent = station.name;
    renderExitGates(station, stationExits(id), document.getElementById('mobileExitGates'),
      document.getElementById('mobileExitSource'));
    mobileExitAnswer.hidden = false;
    // Desktop keeps Back and the search box in view so riders can look up another station.
    mobileExitAnswer.focus({ preventScroll: !smallLayout.matches });
    if (!smallLayout.matches) {
      // The map sits beside the sidebar on desktop: fly to the station so the gates have context.
      if (activeLineFilter !== 'all' && !station.lines.includes(activeLineFilter)) {
        document.querySelector('.line-filter[data-line="all"]').click();
      }
      camera.targetX = station.x;
      camera.targetY = station.y;
      camera.overview = false;
      camera.targetZoom = Math.max(1.35, camera.targetZoom);
    }
  }
});

// Enter focused mobile search mode when typing so results stay visible above the virtual keyboard.
const mobileSearchBindings = {
  origin: { input: originSearch, picker: tripOriginPicker },
  destination: { input: destinationSearch, picker: destinationPicker },
  exit: { input: mobileExitSearch, picker: mobileExitPicker },
};
for (const [mode, { input, picker }] of Object.entries(mobileSearchBindings)) {
  input.addEventListener('focus', () => {
    if (!smallLayout.matches) return;
    enterMobileSearch(mode);
    picker.open();
  });
}
document.querySelectorAll('[data-cancel-search]').forEach(btn => {
  btn.addEventListener('click', () => {
    const binding = mobileSearchBindings[btn.dataset.cancelSearch];
    if (binding) {
      binding.picker.close();
      binding.input.blur();
    }
    exitMobileSearch();
  });
});

document.getElementById('getOffTrain').addEventListener('click', () => {
  showMobileView('exit');
  mobileExitSearch.value = '';
  mobileExitAnswer.hidden = true;
  if (smallLayout.matches) {
    document.getElementById('mobileExitHeading').focus();
    mobileExitPicker.open();
  } else {
    mobileExitPicker.close();
    mobileExitSearch.focus({ preventScroll: true });
  }
});

// Desktop sidebar back buttons: leave origin search for the open station, or return to the start.
document.querySelectorAll('[data-desktop-back]').forEach(button => {
  button.addEventListener('click', () => {
    tripOriginPicker.close();
    mobileExitPicker.close();
    pendingMobileTrip = false;
    if (selectedStationId) {
      delete document.body.dataset.tripOrigin;
      showMobileView('trip');
      document.getElementById('drawerStationName').focus({ preventScroll: true });
    } else {
      showMobileView('home');
      document.getElementById('boardTrain').focus({ preventScroll: true });
    }
  });
});

const timetablePicker = bindStationPicker(timetableSearch, document.getElementById('timetableResults'), {
  initialQuery: () => timetableSearch.value === STATIONS[timetableStationId]?.name ? '' : timetableSearch.value,
  onClose() { timetableSearch.value = STATIONS[timetableStationId]?.name ?? ''; },
  onChoose(id) {
    timetableStationId = id;
    timetablePicker.close();
    renderTimetable();
    timetableSearch.focus({ preventScroll: true });
  }
});

// Riders mostly repeat a few journeys, so remember them on this device for one-tap answers.
const recentTripsStorageKey = 'namma-metro-recent-trips';
const MAX_RECENT_TRIPS = 4;
let recentTrips = [];
try {
  const saved = JSON.parse(localStorage.getItem(recentTripsStorageKey) || '[]');
  if (Array.isArray(saved)) {
    recentTrips = saved.filter(trip => Array.isArray(trip) && STATIONS[trip[0]] && STATIONS[trip[1]] &&
      trip[0] !== trip[1]).slice(0, MAX_RECENT_TRIPS);
  }
} catch {
  // Recent trips are a convenience; without storage the planner works as before.
}

function saveRecentTrip(fromId, toId) {
  if (!fromId || !toId || fromId === toId) return;
  recentTrips = [[fromId, toId], ...recentTrips.filter(([from, to]) => from !== fromId || to !== toId)]
    .slice(0, MAX_RECENT_TRIPS);
  try {
    localStorage.setItem(recentTripsStorageKey, JSON.stringify(recentTrips));
  } catch {
    // Keep them for this visit when storage is unavailable.
  }
  renderRecentTrips();
  renderDestinationShortcuts();
}

function renderRecentTrips() {
  const markup = recentTrips.length ? `<div class="recent-trips-header">
    <h2 class="recent-trips-heading">Recent trips</h2>
    <button type="button" class="clear-recent-trips" aria-label="Clear recent trips">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
      <span>Clear</span>
    </button>
  </div>
    <div class="recent-trips-list">${recentTrips.map(([from, to]) => `
      <button type="button" class="recent-trip" data-from="${from}" data-to="${to}"
        aria-label="${STATIONS[from].name} to ${STATIONS[to].name}">
        <span class="recent-trip-dots">${STATIONS[from].lines.map(lineId => stationBadge(lineId, true)).join('')}</span>
        <span>${STATIONS[from].name}</span><span aria-hidden="true" class="recent-trip-arrow">→</span><span>${STATIONS[to].name}</span>
      </button>`).join('')}</div>` : '';
  for (const id of ['recentTrips', 'originRecentTrips', 'homeRecentTrips']) {
    const container = document.getElementById(id);
    if (!container) continue;
    if (container.innerHTML !== markup) container.innerHTML = markup;
    // The map copy is only useful before a station is open; the Trip copy only shows while choosing an origin.
    container.hidden = !recentTrips.length || (id === 'recentTrips' && Boolean(selectedStationId));
  }
}

function openTrip(fromId, toId) {
  if (activeLineFilter !== 'all' && !STATIONS[fromId].lines.includes(activeLineFilter)) {
    document.querySelector('.line-filter[data-line="all"]').click();
  }
  selectedDestId = toId;
  selectStation(fromId);
  saveRecentTrip(fromId, toId);
  if (smallLayout.matches) planMobileTrip();
}

let clearConfirmTimer = null;
for (const id of ['recentTrips', 'originRecentTrips', 'homeRecentTrips']) {
  document.getElementById(id)?.addEventListener('click', event => {
    const trip = event.target.closest('button[data-from]');
    if (trip) openTrip(trip.dataset.from, trip.dataset.to);
    const clearBtn = event.target.closest('.clear-recent-trips');
    if (!clearBtn) return;
    if (!clearBtn.classList.contains('is-confirming')) {
      clearBtn.classList.add('is-confirming');
      clearBtn.querySelector('span').textContent = 'Confirm clear?';
      window.clearTimeout(clearConfirmTimer);
      clearConfirmTimer = window.setTimeout(() => {
        clearBtn.classList.remove('is-confirming');
        const label = clearBtn.querySelector('span');
        if (label) label.textContent = 'Clear';
      }, 4000);
      return;
    }
    window.clearTimeout(clearConfirmTimer);
    try {
      localStorage.removeItem(recentTripsStorageKey);
    } catch {
      // Clear the in-memory history when storage is unavailable.
    }
    recentTrips = [];
    renderRecentTrips();
    renderDestinationShortcuts();
    (id === 'originRecentTrips' ? originSearch : quickSearch).focus({ preventScroll: true });
  });
}

document.getElementById('returnTrip').addEventListener('click', () => {
  if (selectedStationId && selectedDestId) openTrip(selectedDestId, selectedStationId);
});

document.getElementById('changeOrigin').addEventListener('click', () => {
  pendingMobileTrip = true;
  document.body.dataset.tripOrigin = 'pending';
  originSearch.value = '';
  if (smallLayout.matches) {
    document.getElementById('tripOriginHeading').focus({ preventScroll: true });
    tripOriginPicker.open();
  } else {
    originSearch.focus({ preventScroll: true });
  }
  refreshNearbyQuietly();
});

// Destination shortcuts: places this rider has recently travelled to, then the busiest hubs.
const DEFAULT_DESTINATIONS = ['majestic', 'mg_road', 'whitefield', 'electronic_city'];
function renderDestinationShortcuts() {
  const ids = [...new Set([...recentTrips.map(([, to]) => to), ...DEFAULT_DESTINATIONS])]
    .filter(id => STATIONS[id] && id !== selectedStationId).slice(0, 4);
  popularDestinations.innerHTML = ids.map(id => {
    const station = STATIONS[id];
    return `<button type="button" class="station-shortcut" data-station="${id}"
      aria-label="${station.name}, ${station.lines.map(lineId => LINES[lineId].name).join(' and ')}">
      ${station.lines.map(lineId => stationBadge(lineId, true)).join('')}${station.name}
    </button>`;
  }).join('');
}
renderDestinationShortcuts();
renderRecentTrips();
popularDestinations.addEventListener('click', event => {
  const button = event.target.closest('button[data-station]');
  if (button) chooseDestination(button.dataset.station);
});
clearDestination.addEventListener('click', () => {
  chooseDestination('');
  destinationSearch.focus();
});
document.getElementById('closeDrawer').addEventListener('click', () => {
  (smallLayout.matches ? canvas : document.getElementById('boardTrain')).focus({ preventScroll: true });
});

showMobileView(smallLayout.matches ? 'home' : 'map');

// Start 60fps loop
requestAnimationFrame(tick);

// Desktop starts on the journey choices too. Nearby stations fill in only if location was already allowed.
if (!smallLayout.matches) refreshNearbyQuietly();
  
