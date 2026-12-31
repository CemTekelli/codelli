"""Prépare les fichiers du film de l'accueil à partir des rendus : net-00.png (la pile), net-01.png (le dossier), f000.png à f071.png.
Usage : python3 scripts/film.py <dossier des rendus>. À relancer seulement si les rendus changent."""
import glob, os, subprocess, sys
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'film')
FOND = np.array((238, 238, 236), float)      # --ground dans base.css
os.makedirs(OUT, exist_ok=True)

def bords(n):
    """fondu vers la couleur de la page : 0 au bord de l'image, 1 à l'intérieur"""
    x = (np.arange(n) + .5) / n; s = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    h = s(x / .12) * s((1 - x) / .2); v = s(x / .08) * s((1 - x) / .12)
    return (v[:, None] * h[None, :])[..., None]

def caler(f):
    """le sol du rendu prend exactement la couleur de la page, jusqu'aux bords"""
    a = np.asarray(Image.open(f).convert('RGB')).astype(float); h, w, _ = a.shape; b = max(4, w // 60)
    bord = np.concatenate([a[:h // 2, :b].reshape(-1, 3), a[:h // 2, -b:].reshape(-1, 3)])
    d = (a * (FOND / np.median(bord, 0)) - FOND) * bords(w)
    t = np.clip((np.abs(d).max(2, keepdims=True) - .8) / 2.2, 0, 1); a = FOND + d * t * t * (3 - 2 * t)   # le grain du fond disparaît
    return Image.fromarray(np.clip(a, 0, 255).round().astype('uint8'))

for src, nom in (('net-00', 'pile'), ('net-01', 'dossier')):
    if not os.path.exists(f'{SRC}/{src}.png'): continue
    i = caler(f'{SRC}/{src}.png')
    for w in (640, 1000, 1600):
        j = i.resize((w, w), Image.LANCZOS) if w != i.width else i
        j.save(f'{OUT}/{nom}-{w}.avif', quality=78, speed=3); j.save(f'{OUT}/{nom}-{w}.webp', quality=90, method=6)

F = sorted(glob.glob(f'{SRC}/f[0-9][0-9][0-9].png'))
if F:
    w = Image.open(F[0]).width
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w}x{w}', '-r', '24', '-i', '-',
        '-vf', 'scale=720:720:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '22', '-preset', 'veryslow', '-tune', 'animation',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-an', f'{OUT}/pile.mp4'], stdin=subprocess.PIPE)
    for f in F: p.stdin.write(np.asarray(caler(f)).tobytes())
    p.stdin.close(); p.wait()
print({os.path.basename(f): os.path.getsize(f) // 1024 for f in sorted(glob.glob(OUT + '/*'))})
