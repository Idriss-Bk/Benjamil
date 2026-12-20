# Benjamil — Restaurant Marocain à Marrakech

Site vitrine immersif : React 19 + TypeScript + Vite + Tailwind CSS 4,
animations GSAP (ScrollTrigger) et scène Three.js (poussière dorée +
étoile à huit branches) dans le hero. Bilingue FR / EN.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'URL affichée (par défaut http://localhost:3000).

## Aperçu rapide sans installation

Ouvrir `preview.html` directement dans Chrome (version compilée autonome).

## À personnaliser avant mise en ligne

- Coordonnées (téléphone, WhatsApp, email, adresse) : `src/i18n/translations.ts` → `CONTACT`
- Photos : remplacer les images de `public/images/` par les vraies photos du restaurant
  (garder les mêmes noms de fichiers : hero, salon, interior, tagine, pastilla, couscous, tea)
- Menu et prix : `src/i18n/translations.ts`

## Build production

```bash
npm run build   # génère dist/
```
