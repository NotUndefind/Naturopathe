# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projet

Site vitrine one-page (SPA) d'une naturopathe (Bénédicte Manin). Create React App (react-scripts 5) + React 18 + Tailwind CSS, hébergé sur Firebase Hosting. Contenu et UI entièrement en français. Pas de backend, pas de routing, pas de state global.

## Commandes

```bash
npm start            # dev server (http://localhost:3000)
npm run build        # build prod dans build/
npm test             # Jest en mode watch (aucun test n'existe pour l'instant)
npm test -- --watchAll=false src/chemin/Fichier.test.js   # un seul test, sans watch
firebase deploy --only hosting   # déploie build/ sur le projet "site-web-naturopathie-734d1"
```

Pas de script lint dédié : ESLint (`react-app`) tourne via `npm start` / `npm run build`.

## Architecture

- `src/App.js` empile les sections dans l'ordre : `Header` (fixe) → `HeroHeader` → `FirstSection` (à propos) → `SecondSection` (la naturopathie + accompagnements) → `ThirdSection` (prestations/tarifs) → `Contact` → `Footer`.
- **Navigation par ancres** : les liens du menu (`components/common/Section.js`) et `Button` pointent vers des `id` posés sur chaque section (`#firstSection`, `#whatIsIt`, `#MonAccompagnement`, `#Prestation`, `#Contact`). Renommer un `id` casse la nav ; les sections utilisent `scroll-mt-20` pour compenser le header fixe.
- **Menu burger mobile** : `Header/includes/function.js` manipule le DOM directement (`document.querySelector` sur `#burger`, `#section`, `#contact`) au lieu d'utiliser du state React. Garder ces `id` si on touche au Header.
- **Desktop vs mobile** : certaines sections ont deux composants distincts rendus selon le breakpoint (ex. `Support.js` en onglets pour `md+`, `SupportMobile.js` sinon, via `hidden md:block` / `block md:hidden`). Toute modif de contenu doit être faite dans les deux.
- **Contenu en dur dans le JSX** : les textes (ex. tableau `tabsData` dans `Support.js`) sont codés directement dans les composants, pas de fichier de données.
- Chaque section = `components/<Section>/<Section>.js` + sous-composants dans `includes/` ; composants réutilisables dans `components/common/`.
- SEO (title, meta description/keywords) et import des Google Fonts (Dancing Script, Fustat) sont dans `public/index.html`.

## Styles / Tailwind — piège

- `package.json` déclare `tailwindcss@^4`, mais **CRA ignore `postcss.config.js` et utilise le Tailwind 3.4 embarqué dans `node_modules/react-scripts/node_modules`**. Le code est donc du Tailwind v3 (`@tailwind base;`, `tailwind.config.js` en `module.exports`, `bg-opacity-*`). Ne pas utiliser la syntaxe v4 (`@import "tailwindcss"`, `@theme`).
- `tailwind.config.js` **remplace** (pas `extend`) `colors`, `borderRadius` et `fontFamily` : seules les couleurs du thème existent (`primary`, `primarySoft`, `accent`, `hover`, `shadow`, `nothing`, `special`, `copyright`, `white`) — `text-gray-500`, `bg-black`, etc. ne fonctionnent pas. Arrondi custom : `rounded-primary`. Polices : `font-title`, `font-text`.
- Classes composants partagées (`.supportSwitchOn/Off`, `.input`) dans `src/index.css` ; CSS spécifique aux onglets dans `SecondSection/Support/support.css`.

## Déploiement

Firebase Hosting sert `build/` avec rewrite `** → /index.html` (`firebase.json`).
