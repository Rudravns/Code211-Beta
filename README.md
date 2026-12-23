# Code211 Beta

Preview website for **Code211** — the free, student-led 12-hour District 211 hackathon taking place on **April 3, 2027** at Hoffman Estates High School.

This preview site serves as a landing page until the official website launches around February 2027.

## Features

- **Dark / Light Mode** — Follows system `prefers-color-scheme` by default, with a persistent manual toggle in the navbar (`localStorage` + cross-tab sync) and FOUC prevention.
- **Mouse-Reactive Background** — Subtle cursor-following spotlight, illuminated dot grid, and drifting gradient orbs that gracefully disable on touch devices and when `prefers-reduced-motion: reduce` is enabled.
- **Live Countdown** — Real-time days, hours, and minutes countdown to April 3, 2027.
- **Scroll Reveals & Polish** — Smooth `IntersectionObserver` reveal animations, accessible skip link, keyboard-friendly focus states, and crisp hover transitions.
- **One-Click Email Copy** — Accessible copy-to-clipboard button with live feedback beside the `mailto:` link.
- **Responsive Navigation** — Sticky glass header with a mobile-friendly dropdown menu (`Escape`, outside-click, and resize handling).
- **GitHub Pages Ready** — Preconfigured Vite `base` path and automated GitHub Actions deployment workflow.

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- Plain CSS with custom properties, `color-scheme`, and `light-dark()`
- GitHub Actions for GitHub Pages deployment

## Project Structure

```text
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages build & deploy workflow
├── public/                 # Favicons, icons, and static assets
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Countdown.jsx
│   │   ├── Footer.jsx
│   │   ├── InteractiveBackground.jsx
│   │   ├── Navbar.jsx
│   │   └── Reveal.jsx
│   ├── data/
│   │   ├── contact.js      # Email & social links
│   │   └── event.js        # Event details & countdown target ISO date
│   ├── pages/
│   │   └── Home.jsx
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── EventInfo.jsx
│   │   └── Hero.jsx
│   ├── styles/
│   │   ├── animations.css
│   │   ├── global.css
│   │   └── variables.css   # Light/dark tokens & shared variables
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

### Build & Preview Production

```bash
npm run build
npm run preview
```

## Customization

- **Event details & countdown time:** Edit [`src/data/event.js`](src/data/event.js) (update `dateISO` once check-in time is finalized, e.g., `2027-04-03T09:00:00-05:00`).
- **Contact & social links:** Edit [`src/data/contact.js`](src/data/contact.js).
- **Theme colors & tokens:** Edit [`src/styles/variables.css`](src/styles/variables.css).

## Deployment (GitHub Pages)

1. Push changes to the `main` branch.
2. In your repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) will automatically build `dist/` and publish to:
   `https://rudravns.github.io/Code211-Beta/`

### Using a Custom Domain (e.g., `code211.net`)

- Change the fallback `base` in [`vite.config.js`](vite.config.js) from `'/Code211-Beta/'` to `'/'`, or uncomment `env: BASE_PATH: /` in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
- Configure your custom domain under **Settings → Pages → Custom domain**.

## Contact

- Email: [hackathon.d211@gmail.com](mailto:hackathon.d211@gmail.com)
- Instagram: [@official_code211](https://www.instagram.com/official_code211/)
- Discord: [Join the Code211 server](https://discord.gg/B2WFHdkxCX)
- GitHub: [github.com/Code211](https://github.com/Code211)
