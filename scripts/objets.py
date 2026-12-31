"""Prépare les photos d'objets à partir des rendus <nom>.png, dont le fond est déjà calé sur --ground :
un peu de fond est ajouté autour, les ombres s'y éteignent (sauf à gauche d'une image qui sort du cadre), trois tailles, avif et webp.
Usage : python3 scripts/objets.py <dossier des rendus>. À relancer seulement si les rendus changent."""
import os, sys
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'objets')
FOND = np.array((238, 238, 236), float)      # --ground dans base.css
NOMS = ['devis', 'facture', 'planning', 'panne', 'savoir', 'qui', 'avocats', 'delai', 'piece', 'croise']
SORT_A_GAUCHE = {'devis'}                    # l'objet dépasse du cadre à gauche : ce bord reste net
MARGE = dict(gauche=.02, droite=.05, haut=.02, bas=.04)   # fond ajouté autour du rendu, en part de sa largeur : les ombres ont la place de finir
os.makedirs(OUT, exist_ok=True)
s = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

for nom in NOMS:
    f = f'{SRC}/{nom}.png'
    if not os.path.exists(f): print('absent :', f); continue
    r = np.asarray(Image.open(f).convert('RGB')).astype(float) - FOND; h0, w0 = r.shape[:2]
    g, dr, ha, ba = (round(MARGE[k] * w0) for k in ('gauche', 'droite', 'haut', 'bas'))
    if nom in SORT_A_GAUCHE: g = 0
    # un objet coupé par le bord du rendu resterait coupé au milieu de la page : on le signale
    bords = [r[0], r[-1], r[:, -1]] + ([] if nom in SORT_A_GAUCHE else [r[:, 0]])
    if max((np.abs(b).max(1) > 120).mean() for b in bords) > .01: print('  attention,', nom, ': un objet est coupé par le bord du rendu')
    # près des anciens bords, les ombres légères s'effacent ; les objets, eux, ne changent pas
    x, y = (np.arange(w0) + .5) / w0, (np.arange(h0) + .5) / h0
    m = (s((1 - x) / .03) * (1 if nom in SORT_A_GAUCHE else s(x / .03)))[None, :] * (s(y / .03) * s((1 - y) / .03))[:, None]
    t = s((np.abs(r).max(2) - 70) / 50); r = r * (m + (1 - m) * t)[..., None]
    d = np.zeros((h0 + ha + ba, w0 + g + dr, 3)); d[ha:ha + h0, g:g + w0] = r; h, w = d.shape[:2]
    i = Image.fromarray(np.clip(FOND + d, 0, 255).round().astype('uint8'))
    for t in (480, 800, 1200):
        j = i.resize((t, round(t * h / w)), Image.LANCZOS)
        j.save(f'{OUT}/{nom}-{t}.avif', quality=64, speed=3); j.save(f'{OUT}/{nom}-{t}.webp', quality=84, method=6)
    print(nom, i.size, [os.path.getsize(f'{OUT}/{nom}-{t}.avif') // 1024 for t in (480, 800, 1200)], 'ko')
