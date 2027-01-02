# CLAUDE.md

Consignes pour travailler sur ce dépôt. Répondre en français.

## Le projet

Site vitrine de **Codelli** (Bruxelles) : l'IA sur mesure qui s'attaque à ce qui coûte cher aux entreprises belges, tous secteurs. Une page à part pour les cabinets d'avocats, accessible par le pied de page. Site statique Astro, trois langues, hébergé sur Netlify à `https://codelli.tech`. Pas de backend, pas de framework côté navigateur.

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | serveur local, `localhost:4321`. N'applique pas la politique de sécurité (CSP). |
| `npm run build` | `astro check` puis construction. Une clé oubliée en NL ou EN arrête tout ici. |
| `npm run verif` | contrôle `dist/` : canonical, hreflang, liens et ancres morts, h1, alt, mots interdits, JSON-LD. |

Netlify lance `build` puis `verif`. Il n'y a pas de tests unitaires ni de linter.

## Règles permanentes

1. **Ne rien inventer** : aucun client, chiffre, résultat, délai ou engagement qui n'est pas déjà dans les textes.
2. Ne citer aucun client, employeur ou mission sans l'accord de Cem. Noctix sans parler de prix.
3. Vouvoiement, phrases courtes, le métier du client plutôt que la technologie. Une seule voix : « nous » pour Codelli, « Cem » pour la personne, jamais « on ». Tiret simple, jamais de tiret long.
4. Ne jamais fusionner dans `main` ni publier sans l'accord écrit de Cem.
5. Ne jamais envoyer le formulaire de contact ni réserver un créneau pour tester.
6. Le logo, les couleurs et la police ne changent pas.
7. Le dépôt est public : pas de stratégie, pas de notes internes.
8. **Partir d'un problème qui coûte de l'argent** (devis en retard, heures jamais facturées, planning, pannes, savoir qui part), jamais d'une tâche de bureau : trier des mails, ChatGPT le fait déjà.
9. **Simple d'abord.** On comprend l'accueil en 5 secondes. Une idée par section, une phrase par idée. Un seul vocabulaire : « l'IA » et « vous ». Pas d'agent, de système, de processus ou de périmètre dans les pages (les noms des offres font exception). Avant d'ajouter un texte, en retirer un.

## Architecture

```
src/
  config.ts          coordonnées, prix, Calendly, GTM
  i18n/routes.ts     LA table des adresses (pages et articles, 3 langues)
  i18n/text.ts       espaces insécables, écriture des prix
  i18n/dates.ts      dates des démonstrations
  content/{fr,nl,en} textes, un fichier par page
  content/types.ts   forme des exemples à essayer
  articles/{fr,nl,en} articles en Markdown
  pages/             un fichier par type de page : il donne ses 3 adresses
  views/             une vue par page, commune aux 3 langues
  components/        sections (Hero, Cost, Path, Who, Proof, Problems, Trio), Decision (un exemple à essayer), Portrait et visuals/ (les dessins)
  scripts/           tout le JavaScript du navigateur
  layouts/Base.astro la seule mise en page (head, en-tête, pied, cookies)
  cost.ts            hypothèses du calcul de l'accueil
  schema.ts          données structurées
  llms.ts            contenu de /llms.txt et /llms-full.txt
```

**Adresses.** Menu, canonical, hreflang, sitemap et choix de langue viennent tous de `routes.ts`. Ajouter une page : une ligne dans `PAGES`, un fichier dans `pages/`, une vue, un fichier de textes par langue. Ne jamais écrire une adresse interne à la main, utiliser `url('page', lang)`.

**Textes.** Le fichier français définit le type, NL et EN doivent avoir exactement la même forme. On écrit avec des espaces simples : `typography()` pose les insécables. Les balises `<mark>`, `<strong>` et `<a>` sont permises dans les champs affichés avec `set:html`. Le néerlandais est celui de Belgique.

**Prix.** Uniquement dans `config.ts`. Attention, les articles `integrer-chatbot-ia-pme-belgique` et `heures-jamais-facturees` les citent en toutes lettres (le second donne aussi les 9 000 € de la première année et les 12 heures par mois qui en découlent). Le diagnostic est déduit si le client continue dans les 3 mois. L'utilisation de l'IA et l'hébergement sont facturés en plus, au prix coûtant.

**Un exemple à essayer.** `Decision.astro` : à gauche le panneau, ce que l'IA a préparé ; à droite en cobalt, ce que vous décidez. Il sert à l'entrée de l'accueil et à la page avocats, une seule fois par écran. Oui : le cobalt passe sur le panneau, tout devient noir, et `sent` montre ce qui est parti chez chacun. Non : rien n'a bougé. « Exemple fictif » est écrit dans chaque panneau, à garder. Ses boutons restent plus petits que « Réserver un appel ».

**Un dessin** (`components/visuals/`) est du HTML et du CSS, jamais une image. Ce qui attend la décision a la couleur `var(--deal)` (cobalt, puis noir). Il gère trois états : `.play` (il s'anime une fois, en moins d'une seconde et demie), `.yes`, `.no`. Sans animation, on voit l'état final. `.wait` le met en pause tant qu'il n'est pas à l'écran (`scripts/seen.ts`).
- Ses mots sont dans `visuals` (`home.ts`, `lawyers.ts`), ses chiffres dans le composant. Ils doivent tomber juste avec le texte de l'exemple (les lignes du devis font 46 200 €, les 14 heures font 910 €).
- `Planning` : personne n'est libre, deux visites changent d'heure (contour), trois clients changent de personne (plein). Il se retourne quand il est étroit : une colonne par personne.

**Le cœur de l'accueil.** `Cost.astro`, section noire `#problemes` : on choisit son problème, le montant qu'il coûte en un an s'affiche en très grand, puis la part que l'IA doit en récupérer pour se payer, deux curseurs, et ce que l'IA préparerait. C'est le seul effet fort de la page. Un bloc par problème, montré par `:has()` : tout marche sans JavaScript, sauf les curseurs. Le choix, le montant et les curseurs tiennent dans un écran de 674 px de haut.

**Le fil de l'accueil.** Un écran pour comprendre, puis les titres se répondent, à garder dans cet ordre : quel problème vous coûte le plus cher ? comment ça se passe, qui s'en occupe ? parlons de votre problème. **La page tient en quatre écrans et demi sur ordinateur, sept sur téléphone. Aucun défilement bloqué, aucune scène à traverser avant la suite, jamais deux fois le même bloc.**

**Calcul.** `cost.ts` : deux curseurs par problème, dans l'ordre de `cost.items`. 48 € de l'heure est le coût horaire moyen en Belgique (Eurostat, 2024, à mettre à jour avec la note des trois `home.ts`), les autres valeurs de départ sont des exemples et la page le dit. Le calcul montre ce que le problème coûte, jamais ce que l'IA rapporterait. `judge()` donne la part à récupérer pour payer la première année (une automatisation, diagnostic déduit, et douze mois de suivi) : au-delà de 60 % on prévient que c'est beaucoup, et si la perte est plus petite que le prix, on dit que l'IA ne se justifie pas. À garder : c'est ce qui rend le chiffre crédible.

**Page avocats.** `Problems.astro` : des boutons radio, un exemple à la fois. Sur téléphone, l'exemple s'ouvre sous la réponse choisie.

**Photo de Cem.** Déposer `src/assets/cem.jpg` (cadré en hauteur) suffit : elle apparaît à l'accueil et sur la page À propos.

**Dates des démonstrations.** `{{53|long}}` veut dire 53 jours après le lundi de la semaine en cours. Écrit à la construction, remis à jour à la visite. Aucune date de démonstration en dur.

**Articles.** Le nom du fichier est l'adresse. Ajouter la ligne dans `ARTICLES`, et le même article dans les trois langues. On écrit pour un patron, pas pour un développeur. `listed: false` : l'article garde son adresse, mais le site n'y renvoie plus.

## Design

Deux formes, celles du logo : le panneau arrondi à gauche (C) et la barre (l). Barre noire : c'est réglé. **Barre cobalt : c'est à vous de décider.** Le cobalt ne sert qu'aux décisions et aux liens.

- Jetons en haut de `styles/base.css`. Page blanche, panneaux `--ground`, une section noire (le calcul), le pied de page cobalt. Coins droits partout, sauf le C. Pas de dégradé, pas d'ombre, pas de capitales pour les étiquettes, pas d'apparition en fondu à chaque section.
- **Deux colonnes à l'entrée** : à gauche l'IA prépare, à droite vous décidez. Le titre, le bouton et l'exemple s'y rangent. En néerlandais et en anglais aussi : la virgule du titre est la coupure.
- **Aucune image générée par IA, aucune photo d'illustration, aucune 3D.** On montre ce que le client aurait sous les yeux : un planning, un devis, une courbe. Une vraie photo de Cem ou d'un client serait la bienvenue.
- Le mouvement montre un changement : un rendez-vous change de personne, un total arrive, le cobalt règle la question. Une seule courbe, `--ease`. Rien ne tourne en boucle.
- `prefers-reduced-motion` coupe tout. Sans JavaScript (`@media (scripting: none)`), chaque page reste lisible.
- Police : `codelli-sans.woff2` est une version allégée de Mona Sans (licence OFL, renommée comme elle l'exige). Graisses 400 à 650, largeurs 100 à 110 %, alphabet latin.

## Netlify, mesure et sécurité

- `netlify.toml` contient les redirections (les trois règles 404 restent en dernier) et la **CSP**. Elle refuse tout script écrit dans une page : `assetsInlineLimit: 0` garde les scripts en fichiers. Un nouveau service extérieur doit y être ajouté, sinon il marche en local et casse en ligne.
- Google Tag Manager (`GTM-N6J49WQW`) se charge **après accord seulement**, voir `scripts/consent.ts`. GA4 est réglé dans GTM. Une balise HTML personnalisée dans GTM serait bloquée par la CSP.
- Évènements envoyés (`scripts/track.ts`, jamais avant l'accord) : `calendly_open`, `calendly_booked`, `contact_sent`, `example_decided` (answer), `problem_chosen` (problem, de 1 à 5), `cost_changed` (problem, lost). Chacun doit avoir son déclencheur dans GTM pour arriver dans GA4.
- Le formulaire s'appelle `contact` dans Netlify Forms (champs `name`, `email`, `message`, `langue`, piège `bot-field`). La détection des formulaires doit être activée dans Netlify (Forms), puis le site redéployé. Signe qu'elle marche : `data-netlify` disparaît du HTML en ligne. Tant qu'il est là, `booking.ts` n'envoie rien et propose l'e-mail : aucun message ne se perd.
- Calendly est une iframe créée au clic. Ne pas masquer son bandeau cookies.

## Avant de dire que c'est fini

`npm run build`, `npm run verif`, des captures regardées à 390 et 1440 px dans les trois langues, le clavier, et la console de l'aperçu Netlify.
