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

function timetableRows(stationId, lineId, direction, date, destinationId) {
  const services = TIMETABLE_DATA.stations[stationId]?.[lineId]?.[direction];
  if (!services) return [];
  const key = date.replaceAll('-', '');
  const weekday = DAY_NAMES[serviceDay(date).getUTCDay()];
  const destination = LINES[lineId].stations.indexOf(destinationId);
  return Object.entries(TIMETABLE_DATA.calendar).flatMap(([serviceId, calendar]) => {
    const exception = TIMETABLE_DATA.exceptions[key]?.[serviceId];
    const active = exception ?? (key >= calendar.start_date && key <= calendar.end_date && calendar[weekday] === '1');
    if (!active) return [];
    return (services[serviceId] ?? []).filter(([, terminal]) =>
      destination < 0 || (direction === 'fwd' ? terminal >= destination : terminal <= destination));
  }).sort((a, b) => a[0] - b[0]);
}

function clockTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return `${String(hours % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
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
      return { seconds, terminal, day: offset + Math.floor(seconds / DAY_SECONDS) };
    }
  }
  return null;
}

function publishedFrequency(lineId, date) {
  const weekday = serviceDay(date).getUTCDay();
  const weekend = weekday === 0 || weekday === 6;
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
  const weekday = serviceDay(date).getUTCDay();
  const line = LINES[lineId];
  const originTerminal = line.stations[direction === 'fwd' ? 0 : line.stations.length - 1];
  if (lineId === 'pink' || (lineId === 'yellow' && date >= '2026-11-16' && weekday >= 1 && weekday <= 5)) {
    const cutoff = lineId === 'pink' ? '2026-11-14' : '2026-11-16';
    if (date < cutoff) return { value: 'Unavailable', note: 'No timetable for this date', source: notice };
    if (lineId === 'pink' && stationId === originTerminal) {
      const bounds = publishedPinkBounds(direction, date);
      const nowTime = new Date(now.getTime() + IST_OFFSET_MS).toISOString().slice(11, 16);
      if (nowTime < bounds.first || nowTime >= bounds.last) {
        const tomorrow = nowTime >= bounds.last;
        const next = tomorrow ? publishedPinkBounds(direction, serviceDay(date, 1).toISOString().slice(0, 10)) : bounds;
        return { value: `${tomorrow ? 'Tomorrow ' : ''}${next.first} IST`, note: 'Published first departure', source: notice };
      }
    }
    return { value: publishedFrequency(lineId, date), note: 'Published frequency · individual arrivals unavailable', source: notice };
  }
  const next = nextTimetableTrain(stationId, lineId, direction, destinationId, now);
  if (!next) return { value: 'Unavailable', note: 'No upcoming estimate in the timetable data', source: TIMETABLE_SOURCE };
  return {
    value: `${next.day > 0 ? 'Tomorrow ' : ''}${clockTime(next.seconds)} IST`,
    note: `Timetable estimate · towards ${STATIONS[line.stations[next.terminal]].name}`, source: TIMETABLE_SOURCE
  };
}
