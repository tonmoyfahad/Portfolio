# Junior Frontend Developer Portfolio

A modern, dark-mode-first personal portfolio built with **React (Vite)**, **Tailwind CSS**, **Lucide React**, and **Framer Motion**.

## Features

- **Dark / Light Theme Toggle:** Deep `#09090b` dark mode default with glassmorphic surfaces, cyan/emerald/indigo highlights, and persistent `localStorage` preference.
- **Sticky Glassmorphic Navbar:** Brand logo, smooth-scrolling links (`About`, `Skills`, `Projects`, `Education`, `Contact`), theme switcher, `Download CV` button, and responsive mobile drawer.
- **Hero & Education Showcase:** Availability status badge, clear value proposition, primary/secondary CTAs, social links, and a dedicated CST Diploma (CGPA `3.40`) education card.
- **Categorized Skills & Interactive Projects:** Filterable projects (`All`, `React`, `JavaScript`, `UI/Tailwind`) with problem/solution summaries, tech badges, and Live Demo / GitHub Repo links.
- **Validated Contact Section:** Client-side form validation with toast confirmation + one-click email copy-to-clipboard.

## Customization

1. Update your personal info, social URLs, skills, education details, and projects in [`src/data/portfolioData.js`](src/data/portfolioData.js).
2. Replace [`public/Junior_Frontend_Developer_CV.pdf`](public/Junior_Frontend_Developer_CV.pdf) with your real resume PDF.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
