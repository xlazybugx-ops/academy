"""Run from the repository root with Pillow installed."""
import hashlib
import json
from pathlib import Path
from xml.etree import ElementTree
from PIL import Image

files = sorted(p for p in Path("assets").rglob("*") if p.is_file())
files.extend([Path("icon.png"), Path("world.svg")])
cache = json.JSONDecoder().raw_decode(Path("sw.js").read_text().split("c.addAll(")[1])[0]
missing = [s for s in cache if not Path(s.split("?", 1)[0]).exists()]
assert not missing, missing
cached_paths = {s.split("?", 1)[0] for s in cache}
assert {"./icon.png", "./assets/rooms/games.svg", "./assets/rooms/console.svg", "./assets/kitchen/kitchen60.webp", "./assets/kitchen/shop60.webp"} <= cached_paths
print("path,width,height,bytes,offline,sha256")
for path in files:
    if path.suffix == ".svg":
        ElementTree.parse(path)
        width = height = "vector"
    else:
        with Image.open(path) as im:
            im.load()
            width, height = im.size
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    print(path, width, height, path.stat().st_size, "./"+str(path) in cached_paths, digest, sep=",")
