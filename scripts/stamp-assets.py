"""Update the browser cache keys for the assets loaded by index.html."""
import hashlib
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
index = root / "index.html"
assets = ("metro.css", "metro.js", "network.js", "timetable.js", "timetable-data.js", "exits-data.js", "metro-icon.png")
html = index.read_text()
for asset in assets:
    version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:12]
    pattern = r'((?:src|href)=")' + re.escape(asset) + r'(?:\?v=[^"]+)?(")'
    html = re.sub(pattern, lambda match: f"{match[1]}{asset}?v={version}{match[2]}", html)
index.write_text(html)
