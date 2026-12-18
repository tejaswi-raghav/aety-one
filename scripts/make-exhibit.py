"""Derive exhibition assets from material the project already owns. No generation, no external service.

  public/exhibit/<id>.webp        tight crop of the dark ("-n") construction study
  public/exhibit/<id>-line.webp   white outline of the same study on transparent (Canny edges of the light study)
  public/flow/still-*.webp        stills pulled from the Flow concept films, used as era / room atmosphere

Run from the repo root:  python3 scripts/make-exhibit.py
"""
import os, glob, subprocess
import numpy as np
import cv2
from PIL import Image

R = 'public/renders'; O = 'public/exhibit'
os.makedirs(O, exist_ok=True)

ids = sorted({os.path.basename(f)[:-6] for f in glob.glob(f'{R}/*-n.png')})
manifest = {}
for i in ids:
    dark = cv2.imread(f'{R}/{i}-n.png'); light = cv2.imread(f'{R}/{i}.png')
    if dark is None or light is None or dark.shape != light.shape:
        print('skip', i); continue
    h, w = dark.shape[:2]
    bg = np.median(np.concatenate([dark[:6].reshape(-1, 3), dark[:, :6].reshape(-1, 3), dark[:, -6:].reshape(-1, 3)]), axis=0)
    diff = np.abs(dark.astype(int) - bg.astype(int)).sum(axis=2) > 40
    ys, xs = np.where(diff)
    if len(xs) < 50: print('empty', i); continue
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    pad = int(0.06 * max(x1 - x0, y1 - y0))
    x0, y0 = max(0, x0 - pad), max(0, y0 - pad); x1, y1 = min(w, x1 + pad), min(h, y1 + pad)
    crop = dark[y0:y1, x0:x1]
    # a 4:5-ish frame keeps layouts predictable: extend with the study's own background colour rather than stretching
    ch, cw_ = crop.shape[:2]; tw = int(ch * 0.8)
    if cw_ < tw:
        left = (tw - cw_) // 2; crop = cv2.copyMakeBorder(crop, 0, 0, left, tw - cw_ - left, cv2.BORDER_CONSTANT, value=bg.tolist())
    elif cw_ > tw:
        th = int(cw_ / 0.8); top = (th - ch) // 2; crop = cv2.copyMakeBorder(crop, top, th - ch - top, 0, 0, cv2.BORDER_CONSTANT, value=bg.tolist())
    img = Image.fromarray(cv2.cvtColor(crop, cv2.COLOR_BGR2RGB))
    img.thumbnail((900, 1125)); img.save(f'{O}/{i}.webp', quality=82)
    # outline: edges of the dark crop itself (garment against black reads clearly, and the lines align with the crop by construction)
    g = cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY); g = cv2.GaussianBlur(g, (3, 3), 0)
    e = cv2.Canny(g, 22, 70)
    e = cv2.dilate(e, np.ones((2, 2), np.uint8))
    rgba = np.zeros((*e.shape, 4), np.uint8); rgba[..., :3] = 255; rgba[..., 3] = e
    ol = Image.fromarray(rgba); ol.thumbnail((900, 1125)); ol.save(f'{O}/{i}-line.webp', quality=80)
    manifest[i] = {'bg': '#%02x%02x%02x' % tuple(int(v) for v in bg[::-1])}
print(len(manifest), 'studies cropped')
import json; json.dump(manifest, open('lib/world/exhibit.json', 'w'), indent=1)

# stills from the concept films
S = [('transition', 0.4, 'street'), ('transition', 3.2, 'turning'), ('transition', 6.8, 'city'), ('dawn', 4.0, 'dawn'), ('glasshouse', 3.0, 'glasshouse'), ('runway', 4.0, 'runway'), ('dusk', 4.0, 'dusk')]
for src, t, name in S:
    out = f'public/flow/still-{name}.webp'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', f'public/flow/plate-{src}.mp4', '-frames:v', '1', '-vf', 'scale=1280:-2', '-c:v', 'libwebp', '-quality', '78', out], check=True)
print('stills done')
