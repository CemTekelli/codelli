"""Prépare les fichiers du film de l'accueil à partir des rendus, dont le fond est déjà calé sur --ground :
depart.png (tout en vrac), fin.png (tout rangé, la page bleue à part), f000.png, f001.png... (30 images par seconde) et reperes.json.
Usage : python3 scripts/film.py <dossier des rendus>. À relancer seulement si les rendus changent."""
import glob, os, shutil, subprocess, sys
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'film')
FOND = np.array((238, 238, 236), float)      # --ground dans base.css
os.makedirs(OUT, exist_ok=True)
s = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

def bords(f):
    """les ombres qui touchent le bord de l'image s'y éteignent ; les objets, eux, ne changent pas"""
    d = np.asarray(Image.open(f).convert('RGB')).astype(float) - FOND; n = len(d); x = (np.arange(n) + .5) / n
    m = (s(x / .025) * s((1 - x) / .06))[None, :] * (s(x / .025) * s((1 - x) / .05))[:, None]
    t = s((np.abs(d).max(2) - 70) / 50)
    return Image.fromarray(np.clip(FOND + d * (m + (1 - m) * t)[..., None], 0, 255).round().astype('uint8'))

for nom in ('depart', 'fin'):
    if not os.path.exists(f'{SRC}/{nom}.png'): continue
    i = bords(f'{SRC}/{nom}.png')
    for w in (640, 1000, 1600):
        j = i.resize((w, w), Image.LANCZOS) if w != i.width else i
        j.save(f'{OUT}/{nom}-{w}.avif', quality=70, speed=3); j.save(f'{OUT}/{nom}-{w}.webp', quality=86, method=6)

F = sorted(glob.glob(f'{SRC}/f[0-9][0-9][0-9].png'))
if F:
    w = Image.open(F[0]).width
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w}x{w}', '-r', '30', '-i', '-',
        '-vf', 'scale=720:720:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '23', '-preset', 'veryslow',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-an', f'{OUT}/film.mp4'], stdin=subprocess.PIPE)
    for f in F: p.stdin.write(np.asarray(bords(f)).tobytes())
    p.stdin.close(); p.wait()
if os.path.exists(f'{SRC}/reperes.json'): shutil.copy(f'{SRC}/reperes.json', f'{OUT}/reperes.json')
print({os.path.basename(f): os.path.getsize(f) // 1024 for f in sorted(glob.glob(OUT + '/*'))})
