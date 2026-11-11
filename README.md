# Muhamad Khairi — Portfolio

Personal portfolio website of **Muhamad Khairi bin Mohd Sayuti**, an Intelligent Systems Engineering graduate from Universiti Teknologi MARA (UiTM) based in Shah Alam, Selangor, Malaysia.

Built to showcase projects and experience across **AI & Machine Learning**, **Data Analytics**, **Workflow Automation**, and **Cloud Application Development**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Icons | Lucide React |

---

## Key Features

- **Data-Driven Content** — All personal info, skills, work experience, projects, and education are centralized in `src/data/` for clean updates without touching UI components.
- **Dedicated Project Pages** — Dynamic `/projects/[slug]` routes statically generated via `generateStaticParams` with detailed technical breakdowns.
- **Theme Support** — Light and dark mode managed through `ThemeProvider`.
- **Smooth Motion & Navigation** — Scroll-triggered section reveals via Framer Motion and active section tracking (`useActiveSection`).
- **SEO & Accessibility** — OpenGraph/Twitter metadata, `schema.org` Person JSON-LD, semantic landmarks, and skip-to-content navigation.
- **Resume Verification** — `ResumeButton` checks for `/public/resume.pdf` availability and provides direct download access.

---

## Project Structure

```text
├── public/
│   └── resume.pdf              # Downloadable CV/resume
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, metadata, and JSON-LD
│   │   ├── page.tsx            # Home page composition
│   │   └── projects/[slug]/    # Static project detail pages
│   ├── components/
│   │   ├── layout/             # Navbar and Footer
│   │   ├── providers/          # ThemeProvider
│   │   ├── sections/           # Hero, About, Skills, Experience, Projects, Education, Contact
│   │   └── ui/                 # Reusable UI primitives
│   ├── data/                   # Centralised portfolio content
│   │   ├── personal.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   └── education.ts
│   ├── hooks/                  # Custom hooks (e.g. useActiveSection)
│   └── lib/                    # Shared utilities
├── next.config.ts
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/Kazuhaxxx/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Create production build (`next build --webpack`) |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run TypeScript type checks |

---

## Updating Content

All portfolio content lives in `src/data/`:

- `src/data/personal.ts` — Name, headline, bio, contact links, and resume path
- `src/data/skills.ts` — Skill categories and technologies
- `src/data/experience.ts` — Work and leadership history
- `src/data/projects.ts` — Featured projects and detail page content
- `src/data/education.ts` — Academic background

---

## Contact

- **Email:** [muhamadkhxiri@gmail.com](mailto:muhamadkhxiri@gmail.com)
- **LinkedIn:** [linkedin.com/in/muhamad-khairi-089477272](https://www.linkedin.com/in/muhamad-khairi-089477272/)
- **GitHub:** [github.com/Kazuhaxxx](https://github.com/Kazuhaxxx)
