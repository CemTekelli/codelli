#!/usr/bin/env node
// Contrôle du site construit. Usage : npm run build && node scripts/verif.mjs [dossier]
// Sans dépendance. Code de sortie 1 s'il reste au moins une ERREUR.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = process.argv[2] ?? 'dist';
const SITE = 'https://codelli.tech';
// Blog : le vocabulaire technique y est permis, les promesses invérifiables non.
const estArticle = (url) => /\/blog\//.test(url);

const INTERDITS = [
  [/\b2\s?[-–à]\s?3\s?(x|fois|times|keer)\b/i, 'promesse de vitesse invérifiable'],
  [/3\s?×|0 fraude|3[ .  ]?000\+?\s*leads|\+\s?3[ .  ]?000/i, 'chiffre de résultat non prouvé'],
  [/0\s?% (de )?commission|sans commission|zero commission/i, 'Noctix : ne pas parler de prix'],
  [/r[ée]ponse [àa] compl[ée]ter|prix [àa] compl[ée]ter|\bTODO\b|lorem ipsum/i, 'texte provisoire'],
];
const INTERDITS_HORS_BLOG = [
  [/\bstart-?ups?\b/i, 'cible abandonnée : startups'],
  [/\bMVP\b/, 'offre retirée : MVP'],
  [/chatbots?\b/i, 'offre retirée : chatbot'],
  [/audit ia gratuit|free ai audit|gratis ai-audit/i, 'contredit le Diagnostic payant'],
  [/—/, 'tiret long : utiliser le tiret simple'],
];

const fichiers = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? fichiers(p) : [p]; });
const html = fichiers(DIST).filter((f) => f.endsWith('.html'));
const url = (f) => '/' + relative(DIST, f).replaceAll('\\', '/').replace(/index\.html$/, '');
const pages = new Map(html.map((f) => [url(f), readFileSync(f, 'utf8')]));
const un = (s, re) => s.match(re)?.[1];
const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"');
const texte = (s) => decode(s.replace(/<(script|style|svg)[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/[ \t\n]+/g, ' ');

const erreurs = [], alertes = [];
const err = (u, m) => erreurs.push(`${u}  ${m}`), alerte = (u, m) => alertes.push(`${u}  ${m}`);
const existe = (chemin) => pages.has(chemin) || existsSync(join(DIST, chemin));
const redirections = existsSync('netlify.toml') ? [...readFileSync('netlify.toml', 'utf8').matchAll(/from\s*=\s*"([^"]+)"/g)].map((m) => m[1]) : [];
const titres = new Map();

for (const [u, s] of pages) {
  if (u.includes('404')) continue;
  const t = decode(un(s, /<title>([\s\S]*?)<\/title>/) ?? ''), d = decode(un(s, /<meta name="description" content="([^"]*)"/) ?? '');
  if (!t) err(u, 'pas de <title>'); else if (t.length > 65) alerte(u, `titre long (${t.length} caractères)`);
  if (!d) err(u, 'pas de description'); else if (d.length > 160) alerte(u, `description longue (${d.length} caractères)`);
  if (titres.has(t)) err(u, `même titre que ${titres.get(t)}`); titres.set(t, u);

  const c = un(s, /rel="canonical" href="([^"]*)"/);
  if (c !== SITE + u) err(u, `canonical : ${c ?? 'absent'}, attendu ${SITE + u}`);
  const og = decode(un(s, /property="og:title" content="([^"]*)"/) ?? '');
  if (og && og !== t && !['/', '/en/', '/nl/'].includes(u)) err(u, `og:title différent du titre : « ${og} »`);

  const h1 = (s.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) err(u, `${h1} balises h1`);
  if (!/<html[^>]*lang="/.test(s)) err(u, 'langue absente sur <html>');

  // hreflang : chaque adresse existe et renvoie le lien
  for (const [, lang, href] of s.matchAll(/hreflang="([^"]*)" href="([^"]*)"/g)) {
    const p = href.replace(SITE, '');
    if (!pages.has(p)) err(u, `hreflang ${lang} vers une page absente : ${p}`);
    else if (!pages.get(p).includes(`href="${SITE + u}"`)) err(u, `hreflang ${lang} : ${p} ne renvoie pas vers cette page`);
  }
  // liens et fichiers internes
  for (const [, , h] of s.matchAll(/<(a|link|img|script|source)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(h) && !h.startsWith(SITE)) { if (/^#./.test(h) && !s.includes(`id="${h.slice(1)}"`)) err(u, `ancre morte : ${h}`); continue; }
    const [p, a] = h.replace(SITE, '').split('#'), chemin = p.split('?')[0];
    if (!chemin) continue;
    if (!existe(chemin)) {
      if (pages.has(chemin + '/')) alerte(u, `lien sans barre finale (redirection inutile) : ${chemin}`);
      else if (!redirections.includes(chemin)) err(u, `lien mort : ${chemin}`);
    } else if (a && pages.has(chemin) && !pages.get(chemin).includes(`id="${a}"`)) err(u, `ancre morte : ${chemin}#${a}`);
  }
  for (const [img] of s.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|[\s>])/.test(img)) err(u, `image sans alt : ${img.slice(0, 80)}`);

  // appels à des tiers écrits en dur, donc avant tout consentement
  for (const [, h] of s.matchAll(/(https:\/\/(?:fonts\.googleapis|fonts\.gstatic|api\.fontshare|cdn\.fontshare|cdn\.jsdelivr|cdnjs\.cloudflare)[^"'\s)]*)/g)) { alerte(u, `ressource tierce : ${h.slice(0, 70)}`); break; }

  const visible = texte(s) + ' ' + t + ' ' + d;
  for (const [re, pourquoi] of [...INTERDITS, ...(estArticle(u) ? [] : INTERDITS_HORS_BLOG)]) { const m = visible.match(re); if (m) err(u, `« ${m[0].trim()} » : ${pourquoi}`); }
  for (const [, j] of s.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) try { JSON.parse(j); } catch (e) { err(u, `JSON-LD invalide : ${e.message}`); }
}

console.log(`${pages.size} pages contrôlées dans ${DIST}`);
if (alertes.length) console.log(`\nALERTES (${alertes.length})\n` + alertes.map((x) => '  ' + x).join('\n'));
if (erreurs.length) console.log(`\nERREURS (${erreurs.length})\n` + erreurs.map((x) => '  ' + x).join('\n'));
else console.log('\nAucune erreur.');
process.exit(erreurs.length ? 1 : 0);
