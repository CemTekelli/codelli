"""Prépare les images de l'accueil à partir des rendus (fr.png, nl.png, en.png, f00.png à f17.png).
Usage : python3 scripts/photos.py <dossier des rendus>. À relancer seulement si les rendus changent."""
import glob, os, sys
import numpy as np
from PIL import Image, ImageFilter

SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'photos')
FOND = (238, 238, 236)
L, H = 2880, 1056
ZONE = (1483, 21, 2239, 369)          # zone animée, reprise en % dans HeroPhoto.astro
MOBILE = (900, 0, 2230, H)            # recadrage téléphone : la lettre et le dossier bleu
os.makedirs(OUT, exist_ok=True)

def poser(img, sur):
    img = img.convert('RGBA'); b = sur.copy(); b.paste(img, (0, 0), img); return b
def raccord(img, sur, zone, flou=9):
    """colle un rendu partiel sur la photo, bords fondus"""
    a = Image.new('L', (L, H), 0); a.paste(255, (zone[0] + flou, zone[1] + flou, zone[2] - flou, zone[3] - flou))
    a = a.filter(ImageFilter.GaussianBlur(flou / 2.5)); b = sur.copy(); b.paste(poser(img, Image.new('RGB', (L, H), FOND)), (0, 0), a); return b
def ecrire(img, nom, avif=60, webp=84):
    img.save(f'{OUT}/{nom}.avif', quality=avif, speed=3); img.save(f'{OUT}/{nom}.webp', quality=webp, method=6)

leve = poser(Image.open(f'{SRC}/fr.png'), Image.new('RGB', (L, H), FOND))
F = sorted(glob.glob(f'{SRC}/f[0-9][0-9].png'))
Z = (1484, 22, 2217, 358)
films = [raccord(Image.open(f), leve, Z) for f in F] if len(F) == 18 else [leve] * 18
bas = films[0]
for l in ('fr', 'nl', 'en'):
    p = f'{SRC}/{l}.png'
    v = bas if l == 'fr' or not os.path.exists(p) else raccord(Image.open(p), bas, (908, 190, 1353, H + 30))
    for w in (1280, 1920, 2880): ecrire(v.resize((w, round(w * H / L)), Image.LANCZOS) if w != L else v, f'rangee-{l}-{w}')
    m = v.crop(MOBILE)
    for w in (560, 840, 1330): ecrire(m.resize((w, round(w * H / 1330)), Image.LANCZOS) if w != 1330 else m, f'rangee-{l}-m-{w}')
ecrire(leve.crop(ZONE), 'haut', 60, 84)
w, h = 528, 243
S = Image.new('RGB', (w, h * 16))
for k, i in enumerate(np.linspace(0, 17, 16).round().astype(int)): S.paste(films[i].crop(ZONE).resize((w, h), Image.LANCZOS), (0, k * h))
ecrire(S, 'leve', 50, 74)
print(sum(os.path.getsize(x) for x in glob.glob(OUT + '/*')) // 1024, 'Ko')
