# Noch 'n Biss

A website for a fictional fusion comfort-food restaurant, built with React, Vite and Tailwind CSS.

**Live demo:** https://296apurva.github.io/Restaurant_Noch-nBiss/

> This is a practice project. The restaurant is not real and reservations are not processed.

## Features

- **Home:** hero section introducing the restaurant
- **Menu:** dish cards for Käsespätzle, Aloo Tikki and Germknödel
- **About Us:** the restaurant's story and contact details
- **Reservations:** form for name, date and time, with a confirmation alert (demo only)
- Page switching with React state, without reloading

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 3
- ESLint
- GitHub Pages

## Project Structure

```
src/
├── assets/        # Dish images
├── components/    # Navbar, MenuCard
├── pages/         # Home, Menu, About, Reservations
├── App.jsx        # Switches between pages
├── main.jsx       # Entry point
└── index.css      # Tailwind and fonts
```

## Getting Started

You need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/296apurva/Restaurant_Noch-nBiss.git
cd Restaurant_Noch-nBiss
npm install
npm run dev
```

Open the address shown in the terminal.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with ESLint |

## Deployment

The site is served from the `gh-pages` branch. Set `base` in `vite.config.js` to `/Restaurant_Noch-nBiss/`, then run:

```bash
npm run build
npx gh-pages -d dist
```

## Author

[Apurva Karan](https://github.com/296apurva)
