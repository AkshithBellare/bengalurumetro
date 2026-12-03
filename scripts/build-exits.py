"""Build exits-data.js: metro exit gates and the landmarks near each one.

Source: OpenStreetMap (ODbL 1.0) via the Overpass API. Gate letters and side labels
come from mapped `railway=subway_entrance` nodes. Landmarks and roads are the named
OSM features nearest each gate, assigned to whichever gate of that station is closest.

Usage: python3 scripts/build-exits.py [cache_dir]
Raw Overpass responses are cached in cache_dir (default: a temp folder) so reruns
do not hit the API again; delete the cache to refresh.
"""
import json
import math
import re
import sys
import tempfile
import time
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.gettempdir()) / "metro-exits-cache"
CACHE.mkdir(parents=True, exist_ok=True)
BBOX = "12.80,77.40,13.15,77.80"
MIRRORS = [
    "https://overpass.private.coffee/api/interpreter",
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
]
STATION_RADIUS_M = 450   # entrance belongs to the nearest station within this distance
LANDMARK_RADIUS_M = 250
ROAD_RADIUS_M = 70
MAX_LANDMARKS = 4

ENTRANCE_QUERY = f"""[out:json][timeout:90];
node["railway"="subway_entrance"]({BBOX});
out body;"""

NEARBY_QUERY = f"""[out:json][timeout:170];
node["railway"="subway_entrance"]({BBOX})->.e;
(
 nwr(around.e:{LANDMARK_RADIUS_M})["amenity"~"^(hospital|school|college|university|place_of_worship|bus_station|police|townhall|library|cinema|theatre|marketplace|post_office|courthouse|fire_station|community_centre|arts_centre)$"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["shop"~"^(mall|department_store)$"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["tourism"~"^(attraction|museum|gallery)$"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["leisure"~"^(park|stadium)$"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["historic"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["office"="government"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["railway"="station"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["highway"="bus_stop"]["name"];
 nwr(around.e:{LANDMARK_RADIUS_M})["building"~"^(commercial|office|government|hospital|university|college|retail)$"]["name"];
);
out tags center;
way(around.e:{ROAD_RADIUS_M})["highway"~"^(trunk|primary|secondary|tertiary|residential|unclassified)$"]["name"];
out tags geom;"""


def overpass(name, query):
    path = CACHE / f"{name}.json"
    if path.exists():
        return json.loads(path.read_text())
    body = urllib.parse.urlencode({"data": query}).encode()
    last = None
    for attempt in range(6):
        url = MIRRORS[attempt % len(MIRRORS)]
        try:
            req = urllib.request.Request(url, data=body, headers={"User-Agent": "metro-map-build/1.0"})
            with urllib.request.urlopen(req, timeout=200) as res:
                data = json.loads(res.read())
            path.write_text(json.dumps(data))
            return data
        except Exception as exc:  # network errors, 429/502/504, non-JSON busy pages
            last = exc
            print(f"{name}: {url} failed ({exc}); retrying", file=sys.stderr)
            time.sleep(5 * (attempt + 1))
    raise SystemExit(f"Overpass query {name} failed: {last}")


def meters(a_lat, a_lon, b_lat, b_lon):
    r = 6371000
    p1, p2 = math.radians(a_lat), math.radians(b_lat)
    dp, dl = p2 - p1, math.radians(b_lon - a_lon)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(h))


def bearing(a_lat, a_lon, b_lat, b_lon):
    p1, p2 = math.radians(a_lat), math.radians(b_lat)
    dl = math.radians(b_lon - a_lon)
    x = math.sin(dl) * math.cos(p2)
    y = math.cos(p1) * math.sin(p2) - math.sin(p1) * math.cos(p2) * math.cos(dl)
    return (math.degrees(math.atan2(x, y)) + 360) % 360


COMPASS = ["North", "North-east", "East", "South-east", "South", "South-west", "West", "North-west"]


def compass(deg):
    return COMPASS[round(deg / 45) % 8]


def point_to_segment_m(lat, lon, a, b):
    # Equirectangular approximation is fine at these distances.
    kx = 111320 * math.cos(math.radians(lat))
    ky = 110540
    ax, ay = (a["lon"] - lon) * kx, (a["lat"] - lat) * ky
    bx, by = (b["lon"] - lon) * kx, (b["lat"] - lat) * ky
    dx, dy = bx - ax, by - ay
    t = 0 if dx == dy == 0 else max(0, min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy)))
    return math.hypot(ax + t * dx, ay + t * dy)


def load_stations():
    text = (ROOT / "network.js").read_text()
    stations = []
    for line in text.splitlines():
        line = line.strip().rstrip(",")
        if line.startswith('{"id"') and '"latitude"' in line:
            stations.append(json.loads(line))
    return stations


KIND = [
    (("railway", "station"), "Railway station"),
    (("amenity", "bus_station"), "Bus station"),
    (("highway", "bus_stop"), "Bus stop"),
    (("amenity", "hospital"), "Hospital"),
    (("building", "hospital"), "Hospital"),
    (("amenity", "university"), "University"),
    (("amenity", "college"), "College"),
    (("building", "college"), "College"),
    (("building", "university"), "University"),
    (("amenity", "school"), "School"),
    (("amenity", "place_of_worship"), "Place of worship"),
    (("shop", "mall"), "Mall"),
    (("shop", "department_store"), "Shopping"),
    (("leisure", "park"), "Park"),
    (("leisure", "stadium"), "Stadium"),
    (("tourism", "museum"), "Museum"),
    (("tourism", "gallery"), "Gallery"),
    (("tourism", "attraction"), "Attraction"),
    (("amenity", "marketplace"), "Market"),
    (("amenity", "cinema"), "Cinema"),
    (("amenity", "theatre"), "Theatre"),
    (("amenity", "police"), "Police"),
    (("amenity", "post_office"), "Post office"),
    (("amenity", "library"), "Library"),
    (("office", "government"), "Government office"),
    (("building", "government"), "Government office"),
    (("amenity", "townhall"), "Civic"),
    (("amenity", "courthouse"), "Court"),
    (("amenity", "fire_station"), "Fire station"),
    (("amenity", "community_centre"), "Community hall"),
    (("amenity", "arts_centre"), "Arts centre"),
]
# Lower is more useful to a rider looking for a landmark.
PRIORITY = {"Railway station": 0, "Bus station": 0, "Hospital": 1, "Mall": 1, "University": 1, "College": 1,
            "Park": 1, "Stadium": 1, "Museum": 1, "Attraction": 1, "Market": 1, "Government office": 2,
            "Civic": 2, "Court": 2, "Place of worship": 2, "School": 2, "Cinema": 2, "Theatre": 2,
            "Bus stop": 3}


def kind_of(tags):
    if "historic" in tags:
        return "Heritage"
    for (k, v), label in KIND:
        if tags.get(k) == v:
            return label
    return "Landmark"


GENERIC_LABEL = re.compile(r"^(metro\s+)?(station\s+)?(entrance|exit|entry|gate)(\s*\w)?$", re.I)


def gate_label(tags, station_name):
    for key in ("name", "alt_name", "description"):
        raw = tags.get(key, "").strip()
        if not raw:
            continue
        label = re.sub(r"^[A-Z]\d?\s*[:\-–]\s*", "", raw).strip()
        lower = label.lower()
        if GENERIC_LABEL.match(label) or lower.endswith("station entrance") or lower == station_name.lower():
            continue
        if "entrance" in lower and station_name.split()[0].lower() in lower:
            continue
        return label
    return ""


def gate_ref(tags):
    if tags.get("ref"):
        return tags["ref"].strip()
    m = re.match(r"^([A-Z]\d?)\s*[:\-–]", tags.get("name", ""))
    return m[1] if m else ""


def apply_reviewed_exits(out, stations):
    # Sources and verification limits are recorded in SOURCES.md.
    station_by_id = {station["id"]: station for station in stations}

    def add_entrance(station_id, gate, label, lat, lon):
        records = out.setdefault(station_id, [])
        if any(record["gate"] == gate for record in records):
            return
        station = station_by_id[station_id]
        side = compass(bearing(station["latitude"], station["longitude"], lat, lon))
        records.append({"gate": gate, "label": label, "lat": lat, "lon": lon,
                        "side": side, "landmarks": [], "roads": []})

    for gate in out.get("majestic", []):
        if gate["gate"] == "D":
            gate["label"] = "KSRTC Terminals 2 and 2A"

    for gate in out.get("kr_pura", []):
        if gate.get("osm") == 12654717187:
            gate["gate"] = "B"
            gate.pop("inferred", None)
        elif gate.get("osm") == 12134110035 and gate.get("inferred"):
            gate["gate"] = ""
            del gate["inferred"]

    for gate in out.get("hlru", []):
        if gate.get("osm") == 3820147040:
            gate["gate"] = "A"
            gate["label"] = "Ramakrishna Mutt side"
            gate.pop("inferred", None)

    add_entrance("hlru", "A", "Ramakrishna Mutt side", 12.976232, 77.626301)
    add_entrance("hlru", "B", "Ramakrishna Mutt side", 12.976600, 77.626537)
    add_entrance("hlru", "C", "Jogupalya side", 12.976372, 77.626867)
    add_entrance("mnjn", "A", "Manjunath Nagar side", 13.049806, 77.494862)

    if "vswa" in out:
        out["vswa"] = [gate for gate in out["vswa"] if gate.get("osm") != 9777549158]
    for gate in out.get("peya", []):
        if gate["osm"] == 12513661493 and gate.get("label") == ", CMTI":
            gate["label"] = "CMTI side"

    for gate in out.get("electronic_city", []):
        if gate["osm"] == 13048471371:
            for place in gate["landmarks"]:
                if place["name"] == "Konnappana Agrahara" and place["kind"] == "Bus stop":
                    distance = meters(gate["lat"], gate["lon"], place["lat"], place["lon"])
                    place["m"] = round(distance / 10) * 10
            gate["landmarks"].sort(key=lambda place: place["m"])


def main():
    stations = load_stations()
    entrances = [el for el in overpass("entrances", ENTRANCE_QUERY)["elements"]
                 if el.get("tags", {}).get("railway") == "subway_entrance"]
    nearby = overpass("nearby", NEARBY_QUERY)["elements"]

    places, roads = [], []
    for el in nearby:
        tags = el.get("tags", {})
        name = tags.get("name:en") or tags.get("name")
        if not name:
            continue
        if "geometry" in el and "highway" in tags and tags["highway"] != "bus_stop":
            roads.append({"name": name, "geom": el["geometry"]})
            continue
        lat = el.get("lat") or el.get("center", {}).get("lat")
        lon = el.get("lon") or el.get("center", {}).get("lon")
        if lat is None:
            continue
        if tags.get("station") == "subway" or "metro" in name.lower() and tags.get("railway") == "station":
            continue
        places.append({"name": name, "kind": kind_of(tags), "lat": lat, "lon": lon})

    by_station = {}
    for el in entrances:
        best = min(stations, key=lambda s: meters(el["lat"], el["lon"], s["latitude"], s["longitude"]))
        dist = meters(el["lat"], el["lon"], best["latitude"], best["longitude"])
        if dist > STATION_RADIUS_M:
            continue
        by_station.setdefault(best["id"], []).append(el)

    out = {}
    for st in stations:
        gates = by_station.get(st["id"])
        if not gates:
            continue
        # Merge duplicate nodes for the same lettered gate (e.g. stairs and lift on either side).
        records = []
        for el in gates:
            tags = el["tags"]
            records.append({
                "gate": gate_ref(tags),
                "label": gate_label(tags, st["name"]),
                "lat": el["lat"], "lon": el["lon"],
                "side": compass(bearing(st["latitude"], st["longitude"], el["lat"], el["lon"])),
                "wheelchair": tags.get("wheelchair", ""),
                "note": tags.get("note", ""),
                "osm": el["id"],
            })
        records.sort(key=lambda r: (r["gate"] == "", r["gate"], r["label"]))
        # One gate letter can be mapped as several nodes (stairs on both sides of a road).
        # Keep one record per letter; the extra nodes still attract landmarks below.
        extra_nodes = []
        merged = []
        for r in records:
            twin = next((m for m in merged if r["gate"] and m["gate"] == r["gate"]), None)
            if twin:
                if not twin["label"]:
                    twin["label"] = r["label"]
                if r["wheelchair"] == "yes" or not twin["wheelchair"]:
                    twin["wheelchair"] = r["wheelchair"] or twin["wheelchair"]
                extra_nodes.append((r, twin))
            else:
                merged.append(r)
        records = merged
        unnamed = iter("ABCDEFGHIJ")
        used = {r["gate"] for r in records}
        for r in records:
            if not r["gate"]:
                letter = next(unnamed)
                while letter in used:
                    letter = next(unnamed)
                used.add(letter)
                r["gate"] = letter
                r["inferred"] = True

        claims = {i: [] for i in range(len(records))}
        # Every mapped node, including merged twins, pulls landmarks toward its gate.
        nodes = [(r, i) for i, r in enumerate(records)]
        nodes += [(node, records.index(twin)) for node, twin in extra_nodes]
        seen = set()
        for p in places:
            dist, i = min((meters(p["lat"], p["lon"], n["lat"], n["lon"]), idx) for n, idx in nodes)
            key = (p["name"].lower(), i)
            if dist > LANDMARK_RADIUS_M or key in seen:
                continue
            seen.add(key)
            claims[i].append({"name": p["name"], "kind": p["kind"], "m": round(dist / 10) * 10,
                              "lat": round(p["lat"], 6), "lon": round(p["lon"], 6)})

        for i, r in enumerate(records):
            picks = sorted(claims[i], key=lambda c: (PRIORITY.get(c["kind"], 2), c["m"]))
            bus = [c for c in picks if c["kind"] == "Bus stop"][:1]
            other = [c for c in picks if c["kind"] != "Bus stop"]
            r["landmarks"] = sorted(other[:MAX_LANDMARKS - len(bus)] + bus, key=lambda c: c["m"])
            near_roads = []
            for road in roads:
                g = road["geom"]
                d = min(point_to_segment_m(r["lat"], r["lon"], g[k], g[k + 1]) for k in range(len(g) - 1)) if len(g) > 1 else 1e9
                if d <= ROAD_RADIUS_M:
                    near_roads.append((d, road["name"]))
            names = []
            for _, name in sorted(near_roads):
                if name not in names:
                    names.append(name)
            r["roads"] = names[:2]
            r["lat"], r["lon"] = round(r["lat"], 6), round(r["lon"], 6)
            for key in ("note", "wheelchair", "label"):
                if not r[key]:
                    del r[key]
        out[st["id"]] = records

    apply_reviewed_exits(out, stations)
    payload = {"checked": date.today().isoformat(), "stations": out}
    js = ("// Exit gates © OpenStreetMap contributors (ODbL 1.0), generated by scripts/build-exits.py.\n"
          "// Landmarks are the nearest named OSM features to each gate, not BMRCL signage. See SOURCES.md.\n"
          f"const STATION_EXITS = {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))};\n")
    (ROOT / "exits-data.js").write_text(js)
    gates = sum(len(v) for v in out.values())
    print(f"{len(out)} stations, {gates} gates, {len(places)} landmarks, {len(roads)} roads")


if __name__ == "__main__":
    main()
