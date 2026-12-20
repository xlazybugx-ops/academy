"""Measure saved browser output without altering any screenshots."""
import os
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

root = Path(os.environ.get("FRAMES", "/tmp/frames701"))
poses = sorted(root.glob("pose*.png"))
eyes = sorted(root.glob("eye*.png"))
assert len(poses) == 3168 and len(eyes) == 486
largest_extra = {}
bounds = []
for path in poses:
    rgb = np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)
    assert rgb.shape == (326, 300, 3)
    mask = np.max(np.abs(rgb - [81, 51, 79]), axis=2) > 10
    labels, count = ndimage.label(mask, np.ones((3, 3)))
    sizes = np.bincount(labels.ravel())[1:]
    assert count and sizes.max() > 13000, path
    yy, xx = np.where(labels == sizes.argmax() + 1)
    bounds.append([xx.min(), yy.min(), 299-xx.max(), 325-yy.max()])
    key = path.stem.split("-")[1]
    other = int(sorted(sizes)[-2]) if count > 1 else 0
    largest_extra[key] = max((other, path.name), largest_extra.get(key, (0, "")))
print("Minimum margins", np.min(bounds, axis=0))
print("Largest separate areas per costume", largest_extra)
assert np.min(bounds) > 0 and max(v[0] for v in largest_extra.values()) < 150
for i in range(6):
    for j in range(9):
        def read(k):
            return np.asarray(Image.open(root / f"eye{i}-0-{j:02}-{k:02}.png"), dtype=np.int16)
        delta = np.abs(read(0) - read(8)).sum()
        if j == 0:
            assert delta > 1000, (i, delta)
        if j == 8:
            assert delta == 0, (i, delta)
print("PASS open gaze moves and closed eyes mask gaze")
