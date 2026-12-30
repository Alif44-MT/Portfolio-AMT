# MY Portfolio (React + Vite)

![Portfolio preview](src/assets/avatar-developer.webp)

A personal portfolio website built with React and Vite. It showcases my education, skills, projects, experience, design work, and achievements, with smooth scrolling, animated backgrounds, and a light and dark theme.

## Features

- Responsive layout for desktop and mobile
- Light and dark theme
- Smooth scrolling with Lenis
- Interactive 3D particle background with three.js
- Animated hero section with Framer Motion
- 3D tilt effect on cards
- Swipeable project and skill carousels

## Tech Stack

- React 18
- Vite 5
- Framer Motion
- Lenis
- three.js

## Project Structure

```
src/
├── components/   # Page sections (Hero, About, Projects, Skills, ...)
├── assets/       # Images and animations
├── data.js       # All text, projects, skills and social links
├── index.css     # Base styles
└── custom.css    # Theme and component styles
```

## Customization

All content lives in `src/data.js`. Edit it to update the name, roles, projects, skills, experience, and links. Styles are in `src/index.css` and `src/custom.css`.

## Deployment

The site deploys to GitHub Pages automatically on every push to `main`, using GitHub Actions.

Live site: https://alif44-mt.github.io/Portfolio-AMT/

## Contact

- GitHub: https://github.com/Alif44-MT
- LinkedIn: https://www.linkedin.com/in/alif-mahmud-talha-40278a2bb/

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173
