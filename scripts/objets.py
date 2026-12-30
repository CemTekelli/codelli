"""Prépare les photos d'objets (une par problème) à partir des rendus fini-<nom>.png : fond calé sur --ground, trois tailles, avif et webp.
Usage : python3 scripts/objets.py <dossier des rendus>. À relancer seulement si les rendus changent."""
import glob, os, sys
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'objets')
FOND = np.array((238, 238, 236), float)      # --ground dans base.css
os.makedirs(OUT, exist_ok=True)
s = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

def caler(f):
    """le sol du rendu prend la couleur de la page, le cadre se resserre sur l'objet et son ombre, les bords se fondent"""
    a = np.asarray(Image.open(f).convert('RGB')).astype(float); n = len(a); b = n // 60
    bord = np.concatenate([a[:n // 2, :b].reshape(-1, 3), a[:n // 2, -b:].reshape(-1, 3)])
    d = a * (FOND / np.median(bord, 0)) - FOND
    fort = np.abs(d).max(2) > 26; X, Y = np.where(fort.sum(0) > n // 200)[0], np.where(fort.sum(1) > n // 200)[0]
    w, h = X[-1] - X[0], Y[-1] - Y[0]; q = max(w, h)
    x0, x1, y0, y1 = max(0, X[0] - int(.1 * q)), min(n, X[-1] + int(.17 * q)), max(0, Y[0] - int(.08 * q)), min(n, Y[-1] + int(.11 * q))
    d = d[y0:y1, x0:x1]; H, W = d.shape[:2]; x, y = (np.arange(W) + .5) / W, (np.arange(H) + .5) / H
    d = d * ((s(x / .08) * s((1 - x) / .13))[None, :] * (s(y / .06) * s((1 - y) / .09))[:, None])[..., None]
    t = np.clip((np.abs(d).max(2, keepdims=True) - .8) / 2.2, 0, 1)
    return Image.fromarray(np.clip(FOND + d * t * t * (3 - 2 * t), 0, 255).round().astype('uint8'))

for f in sorted(glob.glob(f'{SRC}/fini-*.png')):
    nom, i = os.path.basename(f)[5:-4], caler(f)
    for w in (480, 800, 1200):
        j = i.resize((w, round(w * i.height / i.width)), Image.LANCZOS)
        j.save(f'{OUT}/{nom}-{w}.avif', quality=72, speed=3); j.save(f'{OUT}/{nom}-{w}.webp', quality=86, method=6)
    print(nom, i.size, [os.path.getsize(f'{OUT}/{nom}-{w}.avif') // 1024 for w in (480, 800, 1200)], 'ko')
