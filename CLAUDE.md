# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projet

Site vitrine one-page (SPA) d'une naturopathe (Bénédicte Manin). Vite + React 19 + Tailwind CSS v4, hébergé sur Firebase Hosting. Contenu et UI entièrement en français. Pas de backend, pas de routing, pas de state global.

## Commandes

```bash
npm run dev          # dev server (http://localhost:5173)
npm run build        # build prod dans build/ (outDir gardé pour firebase.json)
npm run preview      # sert build/ en local
npm test             # Vitest en mode watch
npx vitest run src/App.test.jsx   # un seul fichier, sans watch
firebase deploy --only hosting    # déploie build/ sur le projet "site-web-naturopathie-734d1"
```

Config Vite + Vitest (jsdom, `globals`, `src/setupTests.js`) : `vite.config.js`. Point d'entrée : `index.html` (racine) → `src/main.jsx`.

## Architecture

- `src/App.jsx` empile les sections : `Header` (sticky) → `main` : `Hero` → `About` → `Naturopathy` → `Techniques` → `Pricing` → `Contact` → `Footer`. Un composant par section, à plat dans `src/components/` ; briques partagées dans `components/common/` (`Container`, `Button` avec variantes `primary` / `gold` / `ghost`, `SectionHeading`).
- **Contenu dans `src/data/`** : `techniques.jsx` (les 4 accompagnements : texte, image, mentions légales), `prestations.js` (grille tarifaire), `contact.js` (téléphone, email, adresse, URL Google Maps). Modifier un tarif ou un texte = modifier ces fichiers, pas les composants.
- **Navigation par ancres** : les `id` de section (`#firstSection`, `#whatIsIt`, `#MonAccompagnement`, `#Prestation`, `#Contact`) sont visés par le menu et les CTA « Prendre rendez-vous ». Les renommer casse la nav (couvert par les tests). Le décalage du header sticky est géré par `scroll-padding-top` sur `html`.
- **Menu mobile** : `useState` dans `Header.jsx` ; une seule `<nav aria-label="Navigation principale">` affichée en ligne dès `md`, repliée en dessous.
- **Accompagnements** : `Techniques.jsx` (pattern ARIA tabs + flèches) : 4 vignettes illustrées (2×2 mobile, 4 colonnes desktop) puis le détail du soin choisi. Les 4 images du panneau restent montées et sont affichées en fondu via `data-active` (jamais de changement de `src`). Animations survol/sélection en CSS dans `src/index.css` (classes `.soin-tile*`, `.soin-in`, `.soin-panel-img`), pilotées par `aria-selected`. Pas d'espaces dans les noms de fichiers d'assets.
- **Contenu validé par la cliente** : ne pas reformuler ni ajouter de texte (en particulier `Naturopathy.jsx`, couvert par des tests) ; seul le design peut évoluer.
- SEO (title, description) et Google Fonts (Dancing Script, Fustat) dans `index.html`.

## Styles / Tailwind v4

- Pas de `tailwind.config.js` : le thème est défini en CSS dans `src/index.css` via `@theme`, chargé par le plugin `@tailwindcss/vite`.
- `@theme` **réinitialise** couleurs et arrondis (`--color-*: initial;`, `--radius-*: initial;`) : seules les couleurs du thème existent (`primary`, `special`, `accent`, `hover`, `nothing`, `muted`, `line`, `gold-deep`, `white`, …) — `text-gray-500`, `bg-black`, etc. ne génèrent rien. Opacité : `bg-primary/40`.
- **Typo = charte graphique, ne pas changer** : `font-title` (Dancing Script) pour tous les titres via la couche `base`, `font-text` (Fustat) pour tout le reste (prix, téléphone, sous-titres de soin).
- Direction visuelle : fond blanc, une seule bande lin (`bg-nothing`, section naturopathie) et une bande brune (tarifs) ; l'anneau doré du hero (`.anneau`, tracé au chargement) est le seul mouvement autonome. `prefers-reduced-motion` coupe animations et transitions.

## Déploiement

Firebase Hosting sert `build/` avec rewrite `** → /index.html` (`firebase.json`).
