---
name: portfolio-builder
description: >-
  Skill for maintaining and extending Muhamad Khairi's professional portfolio
  website. Ensures consistent design quality, code standards, and professional
  presentation across all modifications.
---

# Portfolio Builder Skill

This skill guides all future modifications to the portfolio website at:
`D:\Jobs\Projects\Website\Portfolio`

## Project Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Runtime | Node.js 26 |

---

## 1. Professional Portfolio Design Principles

### Visual Identity
- **Accent colour**: Cyan (`#06b6d4`, `cyan-500`) — use exclusively and sparingly.
- **Background**: Near-black (`neutral-950`) with section variation using `neutral-900/40`.
- **Typography**: Neutral whites and muted greys. No decorative fonts.
- **Borders**: `neutral-800` default, `neutral-700` on hover. Never heavy strokes.
- **Radius**: `rounded-xl` for cards, `rounded-lg` for buttons, `rounded-md` for small elements.

### Visual Don'ts
- No excessive glowing or neon effects.
- No percentage-based skill bars.
- No generic stock illustrations or AI-generated images.
- No busy gradient backgrounds.
- No excessive 3D transforms or floating elements.
- No auto-scrolling carousels.

### Typography Hierarchy
```
H1: text-4xl–6xl font-bold text-neutral-100   (hero name only)
H2: text-3xl font-bold text-neutral-100        (section titles)
H3: text-lg font-semibold text-neutral-100     (card titles)
H4: text-xs font-semibold uppercase tracking-widest text-neutral-300 (sub-labels)
Body: text-neutral-400 leading-relaxed
Muted: text-neutral-500
Accent labels: text-cyan-400 text-xs uppercase tracking-widest
```

---

## 2. Frontend Architecture

### Directory Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page (all sections)
│   ├── not-found.tsx       # 404 page
│   └── projects/[slug]/    # Dynamic project detail pages
├── components/
│   ├── ui/                 # Reusable primitive components
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   └── SectionHeader.tsx
│   ├── layout/             # Page-level layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/           # Page section components
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Experience.tsx
│       ├── Projects.tsx
│       ├── Education.tsx
│       ├── Contact.tsx
│       └── ProjectDetail.tsx
├── data/                   # All content — edit here, never hardcode in components
│   ├── personal.ts         ← PRIMARY CONFIG FILE
│   ├── skills.ts
│   ├── experience.ts
│   ├── projects.ts
│   └── education.ts
├── hooks/
│   └── useActiveSection.ts
└── lib/
    └── utils.ts            # cn() utility
```

### Central Configuration Rule
> **ALL personal information lives in `src/data/personal.ts`.**
> Never hardcode names, emails, URLs, or personal details in components.
> All sections import from their respective data files in `src/data/`.

---

## 3. Component Guidelines

### New Section Components
- Use `"use client"` only when the component requires browser APIs or state.
- Server components are preferred for static content.
- Always include a `section` element with `id` matching the nav link target.
- Always add `aria-labelledby` pointing to the section heading.
- Use `<SectionHeader>` for consistent section introductions.

### Animation Pattern (Framer Motion)
```tsx
// Standard entrance animation
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-80px" }}
  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
>
```
- Always use `viewport={{ once: true }}` — animate only once.
- Stagger sibling elements with `delay: i * 0.08`.
- Keep durations between 0.4s and 0.7s.
- Use easing `[0.22, 1, 0.36, 1]` (ease-out-expo) for entrances.

### Button Component
- Use `Button` from `@/components/ui/Button` for all interactive calls-to-action.
- Variants: `primary` (cyan fill), `outline` (bordered), `ghost` (text only).
- Always include `aria-label` for icon-only buttons.

---

## 4. Responsive Design Requirements

### Breakpoints
- Mobile-first. Use `sm:`, `md:`, `lg:` Tailwind prefixes.
- Mobile: single column, full-width cards.
- Tablet (`sm:`): 2-column grids where appropriate.
- Desktop (`lg:`): 2–3 column grids, sidebar layouts.

### Critical Responsive Rules
- Navbar collapses to hamburger below `md:`.
- Section padding: `py-24` desktop, `py-16` acceptable on mobile.
- Max content width: `max-w-6xl` with `px-6` padding.
- Text never overflows on any viewport.
- Touch targets minimum 44×44px.

---

## 5. Accessibility Standards

### Requirements
- All interactive elements reachable by keyboard (`Tab`, `Enter`, `Space`).
- `focus-visible` ring: `focus-visible:ring-2 focus-visible:ring-cyan-500`.
- All images have descriptive `alt` text.
- Decorative elements have `aria-hidden="true"`.
- Section headings have `id` attributes for `aria-labelledby` references.
- Colour contrast: minimum 4.5:1 for body text, 3:1 for large text.
- External links include `rel="noopener noreferrer"`.
- External links labelled `(opens in new tab)` in `aria-label` where helpful.

### Semantic HTML
- `<main>` wraps the page content.
- `<section>` for each portfolio section with `aria-label` or `aria-labelledby`.
- `<article>` for standalone cards (project cards, experience items).
- `<nav>` for navigation with `aria-label`.
- `<header>` and `<footer>` for respective page areas.

---

## 6. SEO Practices

### Metadata (src/app/layout.tsx)
- Page title format: `Name | Professional Title`
- Meta description: 150–160 characters, includes name, role, location.
- Open Graph: `title`, `description`, `type: "website"`, `locale`.
- Keywords: include full name, role variations, technologies, location.
- `robots`: `index: true, follow: true`.

### Content
- Heading hierarchy: single `<h1>` per page, logical `<h2>` → `<h3>` nesting.
- Name appears in `<h1>` on the homepage.
- All project pages have unique `<title>` via `generateMetadata`.
- Use semantic HTML throughout (not divs for everything).

---

## 7. Project Presentation Conventions

Each project MUST include:
1. **Title** — concise and professional.
2. **Tagline** — one-line description.
3. **Category** — technology domain.
4. **Description** — 2–3 sentences explaining what it is.
5. **Problem Statement** — why it was needed.
6. **Objectives** — 3–5 clear goals.
7. **Technologies** — accurate list (no fabrications).
8. **Key Features** — what it does.
9. **My Contributions** — specific, first-person.
10. **Results** — only if verified; omit if unknown.

**Never fabricate**:
- Performance metrics or model accuracy numbers.
- Financial figures or business results.
- Professional achievements or certifications.
- Employment titles or responsibilities.

---

## 8. Performance Guidelines

- Prefer Server Components for static content.
- Use `"use client"` only when necessary (state, browser APIs, event listeners).
- Use `next/image` for all images with `width`, `height`, and `alt`.
- Lazy-load below-the-fold images with `loading="lazy"`.
- Keep bundle size small: avoid heavy libraries for simple tasks.
- `framer-motion` animations use `whileInView` with `once: true` to avoid reanimation.
- Fonts via `next/font` for zero layout shift.
- CSS: utility-first (Tailwind), avoid inline `style` except for dynamic values.

---

## 9. Code Quality & Testing Checklist

### Before Committing Any Change
- [ ] TypeScript: no type errors (`npm run build` passes clean).
- [ ] All new components follow the existing naming and directory conventions.
- [ ] No hardcoded personal information — always from `src/data/`.
- [ ] No `any` types unless absolutely necessary.
- [ ] All buttons and links are functional (no dead hrefs).
- [ ] New interactive elements are keyboard accessible.
- [ ] All images have `alt` text.
- [ ] Responsive layout tested at mobile, tablet, and desktop widths.
- [ ] No console errors in browser.
- [ ] Dark mode displays correctly.
- [ ] Light mode displays correctly (if implemented).
- [ ] Resume download button links to `/public/resume.pdf`.
- [ ] External links open in new tab with correct `rel` attributes.
- [ ] No confidential information exposed.

### After Major Changes
- Run `npm run build` and confirm zero errors.
- Check production output in browser.
- Verify Open Graph metadata with a validator.
- Test navigation scroll behaviour on all sections.
