# Alif Portfolio (React + Vite)

## Run
npm install
npm run dev        → http://localhost:5173

## Edit content
Shob text, project, certificate, skill gulo `src/data.js` e ache.
Style `src/index.css` + `src/custom.css` e ache.

## Animation
- Hero intro (page refresh e fade-in) : `src/components/Hero.jsx` (framer-motion)
- Card 3D tilt hover : `src/components/TiltCard.jsx` (jei card e tilt lagbe, `<TiltCard className="..." max={10}>` diye wrap koro)

## Deploy (GitHub Pages)
npm run deploy
Tarpor GitHub repo > Settings > Pages > Source: gh-pages branch.
