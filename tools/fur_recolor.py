"""Shift Ert's dark reddish-brown body fur toward the reference sheet's black-grey.

Only pixels that look like the main fur are changed: dark, red > green, and
green ~= blue (so orange/brown props like boots, belt, book pouch, suitcase,
coin sack and the orange cats, where green is clearly above blue, are left alone),
and not strongly saturated (so red effects like the magic X are left alone).
Brightness is kept; only the red tint is reduced.

usage: python tools/fur_recolor.py IN.png OUT.png [--strength 0.75] [--mask MASK.png]
"""
import argparse
import numpy as np
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--strength', type=float, default=0.75, help='0 = no change, 1 = fully neutral grey')
ap.add_argument('--mask', help='optional: save a preview of the changed pixels')
a = ap.parse_args()

im = np.array(Image.open(a.src).convert('RGBA')).astype(float)
r, g, b, al = im[..., 0], im[..., 1], im[..., 2], im[..., 3]
lum = 0.299 * r + 0.587 * g + 0.114 * b
fur = (al > 0) & (lum < 105) & (r > g) & ((g - b) < 22) & ((b - g) < 45) & ((r - g) < 105) & (r < 175)

# reference tint: sheet fur ~ (83,58,59): keep a slight warm tint, not pure grey
target = np.stack([lum * 1.10, lum * 0.95, lum * 0.97], -1)
out = im.copy()
for c in range(3):
    ch = out[..., c]
    ch[fur] = ch[fur] * (1 - a.strength) + target[..., c][fur] * a.strength
out = np.clip(out, 0, 255).astype(np.uint8)
Image.fromarray(out, 'RGBA').save(a.dst, optimize=True)
if a.mask:
    m = np.zeros_like(out); m[..., 3] = 255; m[fur] = (255, 0, 255, 255)
    Image.fromarray(m, 'RGBA').save(a.mask)
print(a.dst, 'changed pixels:', int(fur.sum()))
