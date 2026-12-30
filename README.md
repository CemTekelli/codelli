# codelli.tech

Site de Codelli, en français, néerlandais et anglais. Astro, sans base de données ni framework côté navigateur, hébergé sur Netlify.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # contrôle les types et les traductions, puis construit dist/
npm run verif     # contrôle dist/ : liens, titres, hreflang, textes interdits
npm run preview   # sert dist/
```

Node 22.23.4 ou plus récent.

## Où changer quoi

| Pour changer | Aller dans |
| --- | --- |
| un texte | `src/content/fr/`, puis le même fichier dans `nl/` et `en/` |
| un prix, le téléphone, le lien Calendly | `src/config.ts` |
| une adresse de page | `src/i18n/routes.ts`, et une redirection dans `netlify.toml` |
| un article | `src/articles/<langue>/` |
| les couleurs, la police, les boutons | `src/styles/base.css` |

Les détails sont dans [CLAUDE.md](CLAUDE.md).
