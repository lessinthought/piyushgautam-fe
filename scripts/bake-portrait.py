"""Bake scripts/portrait-source.jpg into a point cloud for the WebGL field.

The source is a square head-and-shoulders crop, head centred at about
(0.50, 0.42) of the side. It is not committed (see .gitignore): drop your own
crop at that path to re-bake.

Output: public/field/portrait.bin (for a dark ground) or portrait-light.bin
(for a light ground) — N records of 6 bytes: x and y as little-endian uint16,
then z and size as bytes. x/y/z map to [-1, 1]; size maps to [0, 1].

Needs numpy, Pillow and opencv-python-headless.
Run: python3 scripts/bake-portrait.py "" dark && python3 scripts/bake-portrait.py "" light
Optional args: a preview PNG path in place of "", and a third path for a
debug image of the cut-out and hair mask.
"""
import sys
import cv2
import numpy as np
from PIL import Image, ImageFilter

N = 16000
S = 400
rng = np.random.default_rng(7)

# Where the head sits in the square photo, as fractions of its side.
FACE_X, FACE_Y = 0.5, 0.42
FACE_RX, FACE_RY = 0.235, 0.33

src = Image.open("scripts/portrait-source.jpg").convert("RGB").resize((S, S), Image.LANCZOS)
rgb = np.asarray(src).astype(np.float32) / 255.0
lum = rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32)

# Cut the sitter out of the backdrop with GrabCut, seeded by a rough
# head-and-shoulders shape.
yy_, xx_ = np.mgrid[0:S, 0:S] / S
head_d = np.hypot((xx_ - FACE_X) / FACE_RX, (yy_ - FACE_Y - 0.01) / FACE_RY)
mask = np.full((S, S), cv2.GC_PR_BGD, np.uint8)
mask[head_d < 1.05] = cv2.GC_PR_FGD
mask[(yy_ > 0.78) & (xx_ > 0.04) & (xx_ < 0.96)] = cv2.GC_PR_FGD
mask[head_d < 0.6] = cv2.GC_FGD
mask[(head_d < 0.9) & (yy_ < FACE_Y)] = cv2.GC_FGD  # dark hair against a dark room
mask[(yy_ > 0.86) & (xx_ > 0.25) & (xx_ < 0.75)] = cv2.GC_FGD
mask[yy_ < 0.045] = cv2.GC_BGD
mask[(yy_ < 0.55) & ((xx_ < 0.17) | (xx_ > 0.83))] = cv2.GC_BGD
bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
cv2.grabCut(cv2.cvtColor(np.asarray(src), cv2.COLOR_RGB2BGR), mask, None, bgd, fgd, 8, cv2.GC_INIT_WITH_MASK)
cut = ((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)).astype(np.uint8) * 255
fg = Image.fromarray(cut).filter(ImageFilter.MedianFilter(7))
fg = np.asarray(fg.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255.0

# Edges carry the hair, glasses and lapels, which are too dark to show by tone.
g = np.asarray(src.convert("L").filter(ImageFilter.GaussianBlur(1.0))).astype(np.float32) / 255.0
gy, gx = np.gradient(g)
edge = np.clip(np.hypot(gx, gy) * 9.0, 0, 1)

# Local contrast first: even office light flattens a face, and the stipple
# needs the planes of it (brow, cheek, jaw) to separate.
clahe = cv2.createCLAHE(clipLimit=2.4, tileGridSize=(5, 5))
lum_c = clahe.apply((lum * 255).astype(np.uint8)).astype(np.float32) / 255.0
lum_c = np.asarray(Image.fromarray((lum_c * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255.0
tone = np.clip((lum_c - 0.16) / 0.62, 0, 1) ** 1.9
sil_y, sil_x = np.gradient(fg)
outline = np.clip(np.hypot(sil_x, sil_y) * 3.0, 0, 1)

# Hair: dark, and on or above the head. Local contrast stretching lifts it to
# skin tone, so it is found on the untouched image and handled on its own.
soft = np.asarray(src.convert("L").filter(ImageFilter.GaussianBlur(2.0))).astype(np.float32) / 255.0
cy_g, cx_g = np.gradient(lum_c)
strand = np.clip(np.hypot(cx_g, cy_g) * 5.0, 0, 1)
hair = fg * np.clip((0.34 - soft) / 0.12, 0, 1)
hair *= ((head_d > 0.8) | (yy_ < FACE_Y - 0.15)) & (yy_ < FACE_Y + 0.08) & (head_d < 1.3)
hair = np.asarray(Image.fromarray((hair * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))).astype(np.float32) / 255.0

# A key light from the upper left. The photo is lit flat from the front, and a
# stipple on black needs one side of the face to fall away to have any form.
nx = (xx_ - FACE_X) / (FACE_RX * 1.05)
ny = (yy_ - FACE_Y) / (FACE_RY * 1.05)
nz = np.sqrt(np.clip(1 - nx * nx - ny * ny, 0.0, 1))
L = np.array([-0.52, -0.3, 0.8]); L /= np.linalg.norm(L)
key = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)
key = np.where(head_d < 1.05, 0.34 + 0.66 * key, 0.6)
key = np.asarray(Image.fromarray((key * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(np.float32) / 255.0

# Two versions. On a dark ground the lit skin carries the points; on a light
# ground it is the hair and the shadows, with the face kept detailed.
face = np.clip(1.25 - head_d, 0, 1)
INVERT = len(sys.argv) > 2 and sys.argv[2] == "light"
if INVERT:
    mixed = 0.55 * lum_c + 0.45 * lum
    dark = (1 - np.clip((mixed - 0.08) / 0.7, 0, 1)) ** 1.5
    dark = np.maximum(dark, hair * (0.55 + 0.45 * strand))
    weight = fg * (0.012 + 0.5 * dark * (1 + 1.8 * face) + 1.25 * edge * (1 + face))
    tone = dark
else:
    lit = np.clip((0.6 * lum_c + 0.4 * lum - 0.2) / 0.66, 0, 1) * key * (1 - hair)
    tone = np.minimum(lit, 0.74) ** 1.55
    body = np.clip((head_d - 1.0) / 0.35, 0, 1)  # the jacket should not outweigh the face
    weight = fg * (0.012 + 1.1 * tone * (1 + 1.4 * face) * (1 - 0.5 * body) + 0.5 * edge * (1 + face))
    weight += hair * (0.06 + 0.55 * strand)
    tone = np.maximum(tone, hair * 0.1)
weight[fg < 0.5] = 0
# The photo is cropped at the shoulders: thin the points out toward the sides
# and the bottom so the figure dissolves instead of ending on a straight line.
def ramp(v, a, b):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)
feather = ramp(xx_, 0.0, 0.2) * ramp(1 - xx_, 0.0, 0.2) * ramp(1 - yy_, 0.0, 0.16)
weight *= 0.02 + 0.98 * feather ** 1.4
outline = outline * feather
weight += outline * 0.45
weight /= weight.max()

# Variable-radius dart throwing: even spacing, density follows the weight.
# White noise at this count reads as static; a stipple reads as a face.
def stipple(k):
    cell = 2.0
    gw = int(S / cell) + 1
    grid = [[] for _ in range(gw * gw)]
    pts = []
    cand_idx = rng.choice(S * S, size=900000, p=(weight / weight.sum()).ravel())
    cy_, cx_ = np.divmod(cand_idx, S)
    fx = cx_ + rng.random(cand_idx.size)
    fy = cy_ + rng.random(cand_idx.size)
    rad = k / np.sqrt(np.maximum(weight[cy_, cx_], 0.004))
    rad = np.clip(rad, 0.9, 9.0)
    for i in range(cand_idx.size):
        x_, y_, r = fx[i], fy[i], rad[i]
        gx_, gy_ = int(x_ / cell), int(y_ / cell)
        span = int(r / cell) + 1
        ok = True
        for yy in range(max(gy_ - span, 0), min(gy_ + span + 1, gw)):
            row = yy * gw
            for xx in range(max(gx_ - span, 0), min(gx_ + span + 1, gw)):
                for (px_, py_, pr) in grid[row + xx]:
                    d = min(r, pr)
                    if (px_ - x_) ** 2 + (py_ - y_) ** 2 < d * d:
                        ok = False
                        break
                if not ok:
                    break
            if not ok:
                break
        if ok:
            grid[gy_ * gw + gx_].append((x_, y_, r))
            pts.append((x_, y_))
            if len(pts) >= N:
                break
    return np.array(pts, np.float32)

k = 1.25
pts = stipple(k)
while len(pts) < N:
    k *= 0.93
    pts = stipple(k)
print("spacing k", round(k, 3))
order = rng.permutation(N)  # any prefix must still be a fair sample
jx, jy = pts[order, 0], pts[order, 1]
xs = np.clip(jx.astype(int), 0, S - 1)
ys = np.clip(jy.astype(int), 0, S - 1)

# Depth: an ellipsoid over the head plus a shallower one over the shoulders.
cx, cy = FACE_X * S, FACE_Y * S
hx, hy = (jx - cx) / ((FACE_RX + 0.04) * S), (jy - cy) / ((FACE_RY + 0.06) * S)
head = np.sqrt(np.clip(1 - hx * hx - hy * hy, 0, 1))
bx, by = (jx - 0.53 * S) / (0.55 * S), (jy - 1.0 * S) / (0.5 * S)
body = np.sqrt(np.clip(1 - bx * bx - by * by, 0, 1)) * 0.45
l = lum[ys, xs]
z = np.maximum(head * 0.85, body) + (l - 0.4) * 0.12

x = (jx / S) * 2 - 1
y = 1 - (jy / S) * 2
size = np.clip(0.25 + 0.75 * tone[ys, xs] + 0.25 * edge[ys, xs], 0, 1)

def q8(v, lo, hi):
    return np.clip((v - lo) / (hi - lo) * 255 + 0.5, 0, 255).astype(np.uint8)

out = np.zeros(N, dtype=[("x", "<u2"), ("y", "<u2"), ("z", "u1"), ("s", "u1")])
out["x"] = np.clip((x + 1) / 2 * 65535 + 0.5, 0, 65535)
out["y"] = np.clip((y + 1) / 2 * 65535 + 0.5, 0, 65535)
out["z"] = q8(z, -1, 1)
out["s"] = q8(size, 0, 1)
out.tofile("public/field/portrait-light.bin" if INVERT else "public/field/portrait.bin")
print("wrote", out.shape, "fg coverage", float((fg > 0.5).mean()))

if len(sys.argv) > 3:  # debug: the cut-out and the hair mask over the photo
    dbg = np.asarray(src).astype(np.float32) * (0.25 + 0.75 * fg[..., None])
    dbg[..., 0] = np.maximum(dbg[..., 0], hair * 255)
    Image.fromarray(dbg.astype(np.uint8)).save(sys.argv[3])
if len(sys.argv) > 1 and sys.argv[1]:  # preview at roughly on-screen size
    P = 780
    im = np.zeros((P, P), np.float32)
    for xi, yi, si in zip((x + 1) / 2 * (P - 1), (1 - y) / 2 * (P - 1), size):
        r = (0.46 + si * 0.8) * 2.9 / 2
        cv2.circle(im, (int(xi), int(yi)), max(int(round(r)), 1), 1.0, -1, cv2.LINE_AA)
    im = np.clip(im, 0, 1)
    if INVERT:
        im = 1 - im * 0.95
    Image.fromarray((im * 255).astype(np.uint8)).save(sys.argv[1])
