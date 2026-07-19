# Asmitha — Portfolio Website

A modern, dark-themed, glassmorphism portfolio built with React, Tailwind CSS, and Framer Motion.

## Tech Stack
- **React 18** + **Vite** — fast dev/build tooling
- **Tailwind CSS** — utility-first styling with custom design tokens (see `tailwind.config.js`)
- **Framer Motion** — scroll reveals, hover/lift animations, page transitions
- **React Icons** (`react-icons/tb`, `react-icons/si`) — iconography

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project Structure

```
src/
  components/       # one component per section (Hero, About, Skills, ...)
  context/          # ThemeContext for dark/light mode
  data.js           # ALL editable content lives here (name, projects, skills, etc.)
  index.css         # global styles, glassmorphism utilities, animations
  App.jsx           # composes all sections
  main.jsx          # React entry point
public/
  resume.pdf        # replace with the real resume file
index.html          # SEO meta tags + Google Fonts
tailwind.config.js  # color palette, fonts, animation tokens
```

## Editing Content

Almost everything on the site — name, bio, skills, projects, education,
certifications, and contact details — is centralized in **`src/data.js`**.
Update the values there; you should not need to touch component files for
routine content changes.

To swap the hero profile photo placeholder for a real photo, replace the
inline SVG in `src/components/Hero.jsx` with an `<img>` tag pointing at an
image in `src/assets/`.

## Features Implemented
- Fixed, scroll-aware navbar with active-section highlighting and a mobile hamburger menu
- Hero section with a canvas-based animated neural network background and a typewriter role animation
- Animated statistic counters, skill progress bars, and hover-lift cards throughout
- Timeline-based education section, certification cards, and project cards with GitHub/Live Demo links
- Client-side validated contact form with a simulated send flow (wire up EmailJS/Formspree or your own API route to make it fully live — see the comment in `src/components/Contact.jsx`)
- Dark/light theme toggle (persisted to `localStorage`)
- Scroll-to-top button, animated page loader, and a cursor glow effect on desktop
- Respects `prefers-reduced-motion` and keeps visible focus states for accessibility
- SEO meta tags in `index.html`

## Making the Contact Form Live
The form currently simulates a successful send so the UI is fully
demonstrable without a backend. To send real emails, the simplest options
are:
1. **EmailJS** — call `emailjs.send()` inside the `handleSubmit` function in `Contact.jsx`.
2. **Formspree** — point the form's submit handler at your Formspree endpoint.
3. **Your own API route** — POST the form state to a serverless function that sends mail (e.g. via Resend, Nodemailer, or SendGrid).

## Deployment
This is a static Vite app — deploy the `dist/` folder (after `npm run build`) to Vercel, Netlify, GitHub Pages, or any static host.
