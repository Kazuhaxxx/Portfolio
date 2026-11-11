# Portfolio Project — Agent Instructions

## Project Overview

This is the personal portfolio website of **Muhamad Khairi bin Mohd Sayuti**, an Intelligent Systems Engineering graduate based in Shah Alam, Selangor, Malaysia.

The portfolio targets technical recruiters, hiring managers, and engineering managers at technology companies. It demonstrates competency across AI/ML, data analytics, workflow automation, and software development.

## Repository Location

```
D:\Jobs\Projects\Website\Portfolio
```

## Technology Stack

| Component | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Package Manager | npm |

## Key Files

| File | Purpose |
|---|---|
| `src/data/personal.ts` | **Primary config — all personal info lives here** |
| `src/data/skills.ts` | Skill categories and items |
| `src/data/experience.ts` | Work experience entries |
| `src/data/projects.ts` | Project details |
| `src/data/education.ts` | Education history |
| `src/app/layout.tsx` | Root layout with SEO metadata |
| `src/app/page.tsx` | Home page |
| `src/app/not-found.tsx` | 404 page |
| `src/app/projects/[slug]/page.tsx` | Dynamic project detail page |
| `public/resume.pdf` | Resume PDF (must be added by user) |

## Development Commands

```bash
# Navigate to project
cd "D:\Jobs\Projects\Website\Portfolio"

# Development server
npm run dev

# Production build (verify before shipping)
npm run build

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

## Content Update Rules

1. **Never invent** achievements, certifications, statistics, or work experience.
2. **Never expose** confidential company information, customer data, or proprietary business details.
3. All **personal information** is centralised in `src/data/personal.ts`.
4. All **content** (experience, projects, education, skills) lives in `src/data/`.
5. Update data files — never hardcode content in components.

## Design System

- **Background**: `neutral-950` (near-black)
- **Accent**: `cyan-500` (#06b6d4)
- **Typography**: `neutral-100` (headings), `neutral-400` (body), `neutral-500` (muted)
- **Borders**: `neutral-800` default, `neutral-700` on hover
- **Animations**: Framer Motion, `whileInView`, `once: true`, duration 0.4–0.7s

## Skill Reference

For detailed design principles, component guidelines, accessibility standards, and testing checklists, see:

```
.agents/skills/portfolio-builder/SKILL.md
```

## Important Notes

- **Email placeholder**: `src/data/personal.ts` has `email: "your.email@example.com"` — the owner must replace this with their actual email before publishing.
- **Resume**: Place `resume.pdf` in `/public/resume.pdf` for the download button to work.
- **baseUrl in layout.tsx**: Update `https://muhamadkhairi.dev` to the actual deployed domain.
