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

- `src/App.jsx` empile les sections dans l'ordre : `Header` (fixe) → `HeroHeader` → `FirstSection` (à propos) → `SecondSection` (la naturopathie + accompagnements) → `ThirdSection` (prestations/tarifs) → `Contact` → `Footer`.
- **Navigation par ancres** : les liens du menu (`components/common/Section.jsx`) et `Button` pointent vers des `id` posés sur chaque section (`#firstSection`, `#whatIsIt`, `#MonAccompagnement`, `#Prestation`, `#Contact`). Renommer un `id` casse la nav (couvert par `src/App.test.jsx`) ; les sections utilisent `scroll-mt-20` pour compenser le header fixe.
- **Menu burger mobile** : `Header/includes/function.js` manipule le DOM directement (`document.querySelector` sur `#burger`, `#section`, `#contact`) au lieu d'utiliser du state React. Garder ces `id` si on touche au Header.
- **Desktop vs mobile** : certaines sections ont deux composants distincts rendus selon le breakpoint (ex. `Support.jsx` en onglets pour `md+`, `SupportMobile.jsx` sinon, via `hidden md:block` / `block md:hidden`). Toute modif de contenu doit être faite dans les deux.
- **Contenu en dur dans le JSX** : les textes (ex. tableau `tabsData` dans `Support.jsx`) sont codés directement dans les composants, pas de fichier de données.
- Chaque section = `components/<Section>/<Section>.jsx` + sous-composants dans `includes/` ; composants réutilisables dans `components/common/`. Tout fichier contenant du JSX doit être en `.jsx`.
- SEO (title, meta description/keywords) et import des Google Fonts (Dancing Script, Fustat) sont dans `index.html`.

## Styles / Tailwind v4

- Pas de `tailwind.config.js` : le thème est défini en CSS dans `src/index.css` via `@theme`, chargé par le plugin `@tailwindcss/vite`.
- `@theme` **réinitialise** les couleurs et arrondis (`--color-*: initial;`, `--radius-*: initial;`) : seules les couleurs du thème existent (`primary`, `primarySoft`, `accent`, `hover`, `shadow`, `nothing`, `special`, `copyright`, `white`) — `text-gray-500`, `bg-black`, etc. ne génèrent rien. Arrondi custom : `rounded-primary`. Polices : `font-title`, `font-text`.
- Opacité : syntaxe v4 `bg-primary/40` (plus de `bg-opacity-*`).
- Images de fond en classes arbitraires `bg-[url('./assets/…')]` : le chemin est résolu par Vite relativement à `src/index.css`.
- Classes composants partagées (`.supportSwitchOn/Off`, `.input`) dans `src/index.css` ; CSS spécifique aux onglets dans `SecondSection/Support/support.css`.

## Déploiement

Firebase Hosting sert `build/` avec rewrite `** → /index.html` (`firebase.json`).
