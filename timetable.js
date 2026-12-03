// Service days and wall-clock times are evaluated in Bengaluru.
const IST_OFFSET_MS = 5.5 * 3600 * 1000;
const DAY_SECONDS = 86400;
const TIMETABLE_SOURCE = 'https://github.com/Vonter/bmrcl-gtfs#caveat';
const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

function istDate(date = new Date()) {
  return new Date(date.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

function serviceDay(date, offset = 0) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + offset * DAY_SECONDS * 1000);
}

function serviceIsActive(serviceId, date) {
  const key = date.replaceAll('-', '');
  const weekday = DAY_NAMES[serviceDay(date).getUTCDay()];
  const calendar = TIMETABLE_DATA.calendar[serviceId];
  const exception = TIMETABLE_DATA.exceptions[key]?.[serviceId];
  return exception ?? (key >= calendar.start_date && key <= calendar.end_date && calendar[weekday] === '1');
}

// Public holidays and 2nd/4th Saturdays run the GTFS "holiday" service. The notices only cover
// weekdays and weekends, so holidays are treated as weekends, matching that service.
function isHoliday(date) {
  return serviceIsActive('holiday', date);
}

// Pink has no stop-level data. Yellow's August weekday trips predate the 16 November headway
// revision; that service also runs on 1st/3rd/5th Saturdays, so those days are frequency-only too.
// Yellow's holiday service was not revised, so holidays keep their timetable estimates.
function usesFrequencyOnly(lineId, date) {
  if (lineId === 'pink') return true;
  if (lineId !== 'yellow' || date < '2026-11-16' || isHoliday(date)) return false;
  const weekday = serviceDay(date).getUTCDay();
  return (weekday >= 1 && weekday <= 5) || serviceIsActive('weekday', date);
}

// A frequency is only shown while trains run; beyond this gap the line is treated as closed.
const SERVICE_GAP_SECONDS = 30 * 60;

function timetableRows(stationId, lineId, direction, date, destinationId) {
  const services = TIMETABLE_DATA.stations[stationId]?.[lineId]?.[direction];
  if (!services) return [];
  const destination = LINES[lineId].stations.indexOf(destinationId);
  return Object.keys(services).flatMap(serviceId => {
    if (!serviceIsActive(serviceId, date)) return [];
    return (services[serviceId] ?? []).filter(([, terminal]) =>
      destination < 0 || (direction === 'fwd' ? terminal >= destination : terminal <= destination));
  }).sort((a, b) => a[0] - b[0]);
}

function scheduledTrainsAt(now = new Date()) {
  const currentDate = istDate(now);
  const vehicles = [];
  for (const offset of [-1, 0]) {
    const date = serviceDay(currentDate, offset).toISOString().slice(0, 10);
    const serviceStart = Date.parse(`${date}T00:00:00+05:30`);
    const nowSeconds = (now.getTime() - serviceStart) / 1000;
    const services = new Set(Object.keys(TIMETABLE_DATA.calendar).filter(id => serviceIsActive(id, date)));
    TIMETABLE_DATA.vehiclePatterns.forEach(([lineId, serviceId, stops, starts], patternIndex) => {
      if (!services.has(serviceId) || usesFrequencyOnly(lineId, date)) return;
      const terminal = stops.at(-1)[0];
      const dir = Math.sign(terminal - stops[0][0]);
      if (!dir) return;
      for (const start of starts) {
        const elapsed = nowSeconds - start;
        if (elapsed < 0 || elapsed >= stops.at(-1)[1]) continue;
        const next = stops.findIndex(([, , departure]) => departure >= elapsed);
        if (next < 0) continue;
        const [station, arrival] = stops[next];
        const atStation = elapsed >= arrival;
        let pos = station;
        if (!atStation && next > 0) {
          const [previous, , departed] = stops[next - 1];
          pos = previous + (station - previous) * (elapsed - departed) / (arrival - departed);
        }
        vehicles.push({ id: `${date}:${patternIndex}:${start}`, lineId, dir, pos, terminal, stops,
          nextIndex: next, atStation, elapsed, start });
      }
    });
  }
  return vehicles;
}

function approachingTrain(vehicles, stationId, lineId, direction, destinationId) {
  const line = LINES[lineId];
  const station = line.stations.indexOf(stationId);
  const destination = line.stations.indexOf(destinationId);
  const dir = direction === 'fwd' ? 1 : -1;
  let closest = null;
  for (const vehicle of vehicles) {
    if (vehicle.lineId !== lineId || vehicle.dir !== dir || station === vehicle.terminal) continue;
    const remaining = vehicle.stops.slice(vehicle.nextIndex);
    const stopIndex = remaining.findIndex(([index]) => index === station);
    if (stopIndex < 0 || (destination >= 0 && !remaining.slice(stopIndex + 1).some(([index]) => index === destination))) continue;
    const [, arrival, departure] = remaining[stopIndex];
    if (vehicle.elapsed > departure) continue;
    const seconds = Math.max(0, arrival - vehicle.elapsed);
    if (closest && seconds >= closest.seconds) continue;
    const low = Math.min(vehicle.pos, station);
    const high = Math.max(vehicle.pos, station);
    let mapUnits = 0;
    for (let i = Math.floor(low); i < high; i++) {
      mapUnits += line.segments[i].length * (Math.min(high, i + 1) - Math.max(low, i));
    }
    closest = { seconds, kilometers: mapUnits * KM_PER_MAP_UNIT, terminal: vehicle.terminal };
  }
  return closest;
}

const timeFormatStorageKey = 'namma-metro-time-format';
let timeFormat = /h1[12]/.test(new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hourCycle) ? '12' : '24';
try {
  const savedTimeFormat = localStorage.getItem(timeFormatStorageKey);
  if (savedTimeFormat === '12' || savedTimeFormat === '24') timeFormat = savedTimeFormat;
} catch {
  // Browser storage can be unavailable when the site is opened as a file.
}

// Display a 24-hour "HH:MM" time in the rider's chosen format.
function formatHHMM(hhmm) {
  if (timeFormat !== '12') return hhmm;
  const [hours, minutes] = hhmm.split(':').map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`;
}

function clockTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return formatHHMM(`${String(hours % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`);
}

function nextTimetableTrain(stationId, lineId, direction, destinationId, now = new Date()) {
  const date = istDate(now);
  const serviceStart = Date.parse(`${date}T00:00:00+05:30`);
  for (const offset of [-1, 0, 1]) {
    const tripDate = serviceDay(date, offset).toISOString().slice(0, 10);
    const rows = timetableRows(stationId, lineId, direction, tripDate, destinationId);
    const row = rows.find(([seconds]) => serviceStart + (seconds + offset * DAY_SECONDS) * 1000 >= now.getTime());
    if (row) {
      const [seconds, terminal] = row;
      return { seconds, terminal, day: offset + Math.floor(seconds / DAY_SECONDS),
        waitSeconds: (serviceStart - now.getTime()) / 1000 + seconds + offset * DAY_SECONDS };
    }
  }
  return null;
}

function publishedFrequency(lineId, date) {
  const weekday = serviceDay(date).getUTCDay();
  const weekend = weekday === 0 || weekday === 6 || isHoliday(date);
  return weekend ? 'Every 10 min' : lineId === 'yellow' ? 'Every 5½ min at peak · 10 min off-peak'
    : 'Every 8 min at peak · 10 min off-peak';
}

function publishedPinkBounds(direction, date) {
  if (date < '2026-11-14') return null;
  const weekday = serviceDay(date).getUTCDay();
  return {
    first: weekday === 0 ? '07:00' : weekday === 1 ? (direction === 'fwd' ? '04:55' : '05:00') : '06:00',
    last: direction === 'fwd' ? '22:50' : '22:54'
  };
}

function arrivalPresentation(stationId, lineId, direction, destinationId, now = new Date()) {
  const date = istDate(now);
  const notice = METRO_NETWORK.service[lineId].source;
  const line = LINES[lineId];
  const originTerminal = line.stations[direction === 'fwd' ? 0 : line.stations.length - 1];
  const endTerminal = line.stations[direction === 'fwd' ? line.stations.length - 1 : 0];
  // No train departs a terminus in the direction it terminates in.
  if (stationId === endTerminal) return { value: 'Unavailable', note: 'Trains in this direction end at this station', source: notice };
  if (usesFrequencyOnly(lineId, date)) {
    const cutoff = lineId === 'pink' ? '2026-11-14' : '2026-11-16';
    if (date < cutoff) return { value: 'Unavailable', note: 'No timetable for this date', source: notice };
    const frequency = { value: publishedFrequency(lineId, date), note: 'Published frequency · individual arrivals unavailable', source: notice };
    if (lineId === 'pink') {
      const bounds = publishedPinkBounds(direction, date);
      const nowTime = new Date(now.getTime() + IST_OFFSET_MS).toISOString().slice(11, 16);
      if (nowTime >= bounds.first && nowTime < bounds.last) return frequency;
      const tomorrow = nowTime >= bounds.last;
      const nextDate = tomorrow ? serviceDay(date, 1).toISOString().slice(0, 10) : date;
      const next = tomorrow ? publishedPinkBounds(direction, nextDate) : bounds;
      const value = `${tomorrow ? 'Tomorrow ' : ''}${formatHHMM(next.first)} IST`;
      if (stationId === originTerminal) {
        const waitSeconds = (Date.parse(`${nextDate}T${next.first}:00+05:30`) - now.getTime()) / 1000;
        return { value, waitSeconds, note: 'Published first departure', source: notice };
      }
      // Only terminal departures are published, so no arrival time or countdown for this stop.
      const origin = STATIONS[originTerminal].name;
      return { value, source: notice, note: tomorrow
        ? `Last train left ${origin} at ${formatHHMM(bounds.last)} IST · first train tomorrow leaves ${origin} at this time`
        : `No trains yet · first train leaves ${origin} at this time` };
    }
    // Yellow: the August trips are stale for frequency, but still mark when the line is closed.
    const next = nextTimetableTrain(stationId, lineId, direction, destinationId, now);
    if (!next || next.waitSeconds <= SERVICE_GAP_SECONDS) return frequency;
    return {
      value: `${next.day > 0 ? 'Tomorrow ' : ''}${clockTime(next.seconds)} IST`,
      waitSeconds: next.waitSeconds,
      note: 'No trains now · first train from the August timetable', source: TIMETABLE_SOURCE
    };
  }
  const next = nextTimetableTrain(stationId, lineId, direction, destinationId, now);
  if (!next) return { value: 'Unavailable', note: 'No upcoming estimate in the timetable data', source: TIMETABLE_SOURCE };
  return {
    value: `${next.day > 0 ? 'Tomorrow ' : ''}${clockTime(next.seconds)} IST`,
    waitSeconds: next.waitSeconds,
    terminal: next.terminal,
    note: `Timetable estimate · towards ${STATIONS[line.stations[next.terminal]].name}`, source: TIMETABLE_SOURCE
  };
}
