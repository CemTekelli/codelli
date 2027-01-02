#!/usr/bin/env python3
"""Prépare les scènes de la journée (accueil) : photos en trois tailles et carte de relief.

Usage : python3 scripts/jour.py DOSSIER_DES_PHOTOS MODELE.onnx
Le dossier contient cles, chassis, presse, chantier, compresseur et jour (.png ou .jpg, 16:9).
Le modèle est Depth Anything V2 base au format ONNX (huggingface.co/onnx-community/depth-anything-v2-base).
Sortie : src/assets/jour/NOM-{1920,1280,768}.{avif,webp} et NOM-relief.webp (clair = proche).
Le relief (z) de chaque repère de src/day.ts est recalculé : si une photo change, déplacer d'abord x et y.
"""
import re
import sys
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort
from PIL import Image

NAMES = ['cles', 'chassis', 'presse', 'chantier', 'compresseur', 'jour']
OUT = Path(__file__).parent.parent / 'src/assets/jour'
src, model = Path(sys.argv[1]), sys.argv[2]
net = ort.InferenceSession(model, providers=['CPUExecutionProvider'])
MEAN, STD = np.array([0.485, 0.456, 0.406], np.float32), np.array([0.229, 0.224, 0.225], np.float32)


def relief(rgb: np.ndarray, name: str) -> np.ndarray:
    x = cv2.resize(rgb, (14 * 92, 14 * 52), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    run = lambda a: net.run(None, {net.get_inputs()[0].name: ((a - MEAN) / STD).transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
    d = (run(x) + run(x[:, ::-1].copy())[:, ::-1]) / 2
    lo, hi = np.percentile(d, 0.2), np.percentile(d, 99.8)
    d = np.clip((d - lo) / (hi - lo), 0, 1)
    # Un mur vu de face est presque plat : on écarte les clés de leur tableau.
    if name in ('cles', 'jour'):
        d = np.sqrt(d)
    # Le premier plan déborde un peu, puis le bord est adouci : ni frange ni dents de scie quand la caméra bouge.
    d = cv2.dilate(d.astype(np.float32), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
    return cv2.GaussianBlur(d, (0, 0), 3)


OUT.mkdir(parents=True, exist_ok=True)
for name in NAMES:
    path = next(p for p in src.iterdir() if p.stem == name)
    im = Image.open(path).convert('RGB')
    w, h = im.size
    k = min(w / 16, h / 9)
    im = im.crop((int((w - 16 * k) / 2), int((h - 9 * k) / 2), int((w + 16 * k) / 2), int((h + 9 * k) / 2)))
    for size in (1920, 1280, 768):
        r = im.resize((size, size * 9 // 16), Image.LANCZOS)
        r.save(OUT / f'{name}-{size}.avif', quality=54, speed=3)
        r.save(OUT / f'{name}-{size}.webp', quality=74, method=6)
    d = relief(np.asarray(im), name)
    Image.fromarray((cv2.resize(d, (1280, 720), interpolation=cv2.INTER_AREA) * 255).astype(np.uint8)).save(OUT / f'{name}-relief.webp', quality=82, method=6)
    # Le relief des repères de la journée est écrit dans src/day.ts.
    day = Path(__file__).parent.parent / 'src/day.ts'
    near = lambda m: f'{m[1]}{float(d[int(float(m[2]) * d.shape[0]) - 1, int(float(m[1].split("x: ")[1].split(",")[0]) * d.shape[1]) - 1]):.2f}'
    marks = lambda b: re.sub(r'(\{ x: [\d.]+, y: ([\d.]+), z: )[\d.]+', near, b[0])
    day.write_text(re.sub(rf"photo: '{name}',\n.*?\n  \}}", marks, day.read_text(), flags=re.S))
