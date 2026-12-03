"""Build station timetable records from the attributed Vonter BMRCL GTFS ZIP."""
import csv
import json
import sys
from collections import defaultdict
from pathlib import Path
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
network_file = (root / "network.js").read_text()
stations_start = network_file.index("  stations: [")
stations_end = network_file.index("\n  ],", stations_start)
stations = [json.loads(row.strip().rstrip(",")) for row in network_file[stations_start:stations_end].splitlines()[1:]]
lines = json.loads(next(row for row in network_file.splitlines() if row.startswith("  lines: ")).removeprefix("  lines: ").rstrip(","))
coords_to_id = {(s["latitude"], s["longitude"]): s["id"] for s in stations}

with ZipFile(sys.argv[1]) as feed:
    def table(name):
        return csv.DictReader(feed.read(name + ".txt").decode("utf-8-sig").splitlines())

    stops = {row["stop_id"]: row for row in table("stops")}
    trips = {row["trip_id"]: row for row in table("trips")}
    times = defaultdict(list)
    for row in table("stop_times"):
        times[row["trip_id"]].append(row)

    def seconds(time):
        hour, minute, second = map(int, time.split(":"))
        return hour * 3600 + minute * 60 + second

    data = {}
    vehicle_patterns = defaultdict(list)
    for trip_id, rows in times.items():
        trip = trips[trip_id]
        line = trip["route_id"].lower()
        if line not in ("purple", "green", "yellow"):
            continue
        positions = {station_id: idx for idx, station_id in enumerate(lines[line])}
        # Platform coordinates vary by direction. Match the GTFS parent station to our center.
        def station_id(row):
            stop = stops[row["stop_id"]]
            center = stops[stop["parent_station"] or stop["stop_id"]]
            return coords_to_id[(float(center["stop_lat"]), float(center["stop_lon"]))]

        rows.sort(key=lambda row: int(row["stop_sequence"]))
        last = positions[station_id(rows[-1])]
        first = positions[station_id(rows[0])]
        direction = "fwd" if last > first else "bwd"
        service = trip["service_id"]
        start = seconds(rows[0]["departure_time"])
        pattern = tuple(
            (positions[station_id(row)], seconds(row["arrival_time"]) - start,
             seconds(row["departure_time"]) - start)
            for row in rows
        )
        vehicle_patterns[line, service, pattern].append(start)
        for row in rows[:-1]:
            stop_id = station_id(row)
            if row.get("pickup_type") == "1":
                continue
            service_times = data.setdefault(stop_id, {}).setdefault(line, {}).setdefault(direction, {}).setdefault(service, [])
            # For origins, arrival is the scheduled boarding time. At intermediate stops use the estimated arrival.
            service_times.append([seconds(row["arrival_time"]), last])

    for by_line in data.values():
        for by_direction in by_line.values():
            for by_service in by_direction.values():
                for key, records in by_service.items():
                    by_service[key] = sorted(set(map(tuple, records)))

    calendar = {entry["service_id"]: {k: v for k, v in entry.items() if k != "service_id"} for entry in table("calendar")}
    exceptions = defaultdict(dict)
    for entry in table("calendar_dates"):
        exceptions[entry["date"]][entry["service_id"]] = entry["exception_type"] == "1"
    version = next(table("feed_info"))["feed_version"]

metadata = {
    "calendar": calendar,
    "exceptions": exceptions,
    "version": version,
    "vehiclePatterns": [[line, service, stops, sorted(set(starts))]
                        for (line, service, stops), starts in vehicle_patterns.items()],
}
with (root / "timetable-data.js").open("w") as output:
    output.write("// ODbL 1.0. Derived from Vonter bmrcl-gtfs and BMRCL timetables. See SOURCES.md.\n")
    output.write("const TIMETABLE_DATA = " + json.dumps(metadata, separators=(",", ":"))[:-1] + ',\n"stations": {\n')
    output.write(",\n".join(json.dumps(key) + ":" + json.dumps(value, separators=(",", ":")) for key, value in sorted(data.items())))
    output.write("\n}};\n")
