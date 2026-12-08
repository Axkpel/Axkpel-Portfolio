# Kent John Montebon: Developer Portfolio

A responsive personal developer portfolio built with **Vue 3, Vite, Tailwind CSS, and JavaScript**. It presents my skills, services, projects, background, and contact details, with a case study for my capstone project, **DigiPort**.

**Live site:** _add your Vercel link here_
**GitHub:** https://github.com/Axkpel

## Features
- **Pages:** Home, About, Services, Projects (with a case-study page per project), and Contact / FAQs.
- **Data-driven projects:** add a project to one file and the Projects page and its routes update automatically.
- **Themes:** Dark Roast, Latte, and Midnight, with a theme picker.
- **Accessibility tools:** larger text, higher contrast, reduced motion, and reset.
- **Responsive layout:** desktop layouts fit common laptop heights at 100% zoom; tablet and mobile layouts stack and scroll naturally.
- **Kumedasai assistant:** a chat panel with quick prompts, a typing state, an optional reply chime, and an inquiry flow.
- **Self-hosted fonts:** Inter (UI) and Bricolage Grotesque (display), so no font CDN is needed.

## Tech stack
Vue 3, Vue Router, Vite, Tailwind CSS, PostCSS.

## Getting started
```bash
cd frontend
npm install
npm run dev        # local dev server
npm run build      # production build to frontend/dist
npm run preview    # preview the production build
```

## Project structure
```
frontend/
  public/                  favicons and static files
  src/
    assets/                images, DigiPort screenshots, fonts
    components/            sidebar, theme picker, accessibility tools, assistant
    data/portfolio.js      profile, tools, services, projects, experience, FAQs
    router/index.js        routes
    styles/                global.css and themes.css (design tokens)
    utils/theme.js         theme registry
    views/                 Home, About, Services, Projects, Project, Contact
```

## Editing content
All portfolio content lives in `frontend/src/data/portfolio.js`. To add a project, add an entry to the `projects` array with its title, stack, summary, screenshots, and live link.

## Adding a theme
1. Add an entry to `THEMES` in `src/utils/theme.js`.
2. Add a matching `html[data-theme='your-theme']` block in `src/styles/themes.css`.

Colors are defined as tokens (`--tone-*`, `--cream-*`, `--sand-*`, `--accent-rgb`), and the text colors were checked against WCAG AA contrast on all pages and themes.

## Kumedasai assistant
Kumedasai is a front-end assistant that answers from the portfolio's local data and rules. It does not call an AI model or use an API key.

Inquiries open a pre-filled email by default. To send inquiries directly, set an optional endpoint (for example, a Formspree URL) in `frontend/.env`:
```
VITE_INQUIRY_ENDPOINT=https://formspree.io/f/your-id
```

## Deploying to Vercel
1. Push the repository to GitHub.
2. Import it in Vercel and set **Root Directory** to `frontend`. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
3. Keep `frontend/vercel.json` so direct links and refreshes on routes like `/about` work:
```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

## Featured project: DigiPort
A role-based digital portfolio system for Naawan Central School (capstone), built with Vue 3, Django, PostgreSQL, and Tailwind CSS. It covers student outputs, teacher grading and feedback, and progress monitoring for admin, teacher, and student roles. It was evaluated with a System Usability Scale survey of 30 participants.

## Credits
Fonts: Inter and Bricolage Grotesque, licensed under the SIL Open Font License (licenses are in `frontend/src/assets/fonts`).
