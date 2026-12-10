# Prathamesh Shende – Portfolio

A responsive, interactive React portfolio for Prathamesh Shende, a 2026 B.E. Computer Science graduate and Software Developer (Java Full Stack | Python).

## Features

- Dark and light themes, saved per visitor
- Animated hero with a typing role line and an interactive request-flow visual (tilts with the mouse on desktop)
- Animated counters, scroll-reveal sections and pointer-following card highlights
- **Working terminal**: visitors can type `help`, `skills`, `projects`, `contact`, `resume` and more
- Skills page with search and filters; selecting a skill shows the projects where it was used
- Projects page with search, filters, cover images and a detail view with an animated architecture diagram, plus previous/next navigation and shareable links (`/projects?project=legal-assistant`)
- Resume download in the header, hero, contact section, footer and terminal
- Contact form that really delivers messages (see below), copy-email button and WhatsApp button
- Respects the visitor's "reduce motion" setting; keyboard accessible; works on phones, tablets and desktops

## Tech Stack

React 19 · Vite · React Router · Framer Motion · Lucide icons · plain CSS

## Project Structure

```text
public/
├── projects/                    # cover image for each project (SVG)
├── Prathamesh_Shende_Resume.pdf # downloadable resume
├── og-image.png                 # link preview image for LinkedIn/WhatsApp
├── favicon.svg
└── _redirects                   # Netlify SPA fallback
src/
├── data/siteData.js             # ALL text content: profile, skills, projects, FAQ
├── App.jsx                      # components and pages
├── index.css                    # styles
└── main.jsx
vercel.json                      # Vercel SPA fallback
.env.example                     # optional contact form key
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Works on Vercel or Netlify with no extra settings: `vercel.json` and `public/_redirects` make links like `/projects` work when opened directly or refreshed.

The site is set up for https://prathameshshende.in (canonical URL and link-preview tags in `index.html`).

## Contact Form

The form sends messages straight from the page, so visitors don't need an email app.

- **Default (no setup):** messages go through [FormSubmit](https://formsubmit.co). The **first** message sends an activation email to prathmeshshende28@gmail.com. Open it and click **Activate Form**; every message after that arrives in the inbox. Until then, visitors see a "being set up" note with a pre-filled Gmail draft instead.
- **Optional:** to use Web3Forms instead, get a free key at [web3forms.com](https://web3forms.com) and set `VITE_WEB3FORMS_KEY` (see `.env.example`).
- If sending ever fails, the visitor gets "Send with Gmail instead" and "Copy message" buttons, so no message is lost.
- A hidden field filters out simple spam bots.

## Email Links

Email icons open a small menu (Gmail, Outlook, default email app, copy address). A plain `mailto:` link does nothing on computers without a desktop email app set up.

## Updating Content

Edit `src/data/siteData.js`. Every project claim there was checked against its GitHub repository, so keep descriptions matched to the code. To replace the resume, overwrite `public/Prathamesh_Shende_Resume.pdf`.

## Contact

- Email: prathmeshshende28@gmail.com
- Phone: +91 8010923301
- LinkedIn: https://www.linkedin.com/in/prathamesh-shende
- GitHub: https://github.com/Mr-PrathameshShende
