# Portfolio of Khalil Boumediene

Portfolio of a Java / Spring Boot software engineer who builds transport and inventory systems.

**Live site:** https://boumediene-portfolio.netlify.app

![Home page: a truck driving under a motorway sign](docs/preview.jpg)

## What to look at

- **Playable point of sale** (`src/app/components/till`): stock limits, amounts computed in whole centimes, VAT, gap-free invoice numbers, and French, English and Arabic with right-to-left layout.
- **Interactive route** (`src/app/components/route`): each business step is a stop, and the truck drives to the one you choose.
- **Animated scene** (`src/app/components/road-scene`): drawn with SVG and CSS only, with a pause button, a night mode and support for reduced motion.
- **Bilingual content** (`src/app/content`): every text is typed, so a missing translation does not compile.

## Tech stack

Angular 21 (standalone components, signals, control flow), TypeScript in strict mode, CSS. Hosted on Netlify.

## Run locally

```bash
npm install
npm start
```

Then open http://localhost:4200.
