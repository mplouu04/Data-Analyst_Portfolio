# Data Analyst Portfolio

A modern, dark-mode-first portfolio website built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Recharts. Inspired by professional data analyst portfolios with interactive visualizations and recruiter-optimized project presentation.

## Features

- Single-page portfolio with smooth scroll navigation
- Dark mode design system (navy/blue/cyan palette)
- Interactive Recharts visualizations (bar, line, donut, sparklines, heatmap)
- Project filtering by tool (SQL, Python, Power BI, Excel, Tableau)
- STAR-D case study format
- Certifications timeline
- Contact form (Formspree or mailto fallback)
- SEO metadata, sitemap, robots.txt, JSON-LD structured data
- Static export ready for GitHub Pages

## Getting Started

### Option A — Double-click (easiest on Windows)

1. Open the `Portfolio` folder in File Explorer
2. Double-click **`dev.bat`**
3. Wait for `Ready` in the terminal, then open [http://localhost:3000](http://localhost:3000)

### Option B — Terminal (PowerShell)

```powershell
cd "C:\Users\paris\OneDrive\Desktop\Portfolio"
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

> **Note:** Use `npm run dev` — not `npm start`. `npm start` only works after a production build.

### Option C — Cursor / VS Code

1. **File → Open Folder** → select the `Portfolio` folder
2. **Terminal → Run Task** → `Portfolio: Run dev server`

## Troubleshooting

| Problem | Fix |
|---|---|
| `'node' is not recognized` | Install Node.js from [nodejs.org](https://nodejs.org/) (LTS), then restart your terminal |
| `'npm' is not recognized` | Reinstall Node.js (includes npm), restart terminal |
| `npm install` fails or hangs | Move project out of OneDrive, e.g. `C:\Projects\Portfolio`, then run `npm install` again |
| `Port 3000 is already in use` | Close other dev servers, or run `npm run dev -- -p 3001` and open `http://localhost:3001` |
| `npm start` gives an error | Run `npm run build` first, or use `npm run dev` for development |
| Blank page / won't load | Make sure the terminal shows `Ready` — first compile can take 15–20 seconds |
| Opened `out/index.html` directly | That is the built static site. For development, use `npm run dev` instead |

**OneDrive tip:** Projects on OneDrive Desktop can cause slow installs or file lock errors. If you hit issues, copy the folder to `C:\Projects\Portfolio` and work from there.

## Customization

1. **Personal info** — Edit `src/lib/metadata.ts` (name, links, SEO)
2. **Content** — Edit files in `src/data/` (projects, skills, certifications, platforms)
3. **Images** — Replace placeholders in `public/images/projects/`
4. **CV** — Add your resume as `public/cv.pdf`
5. **Contact form** — Set `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local` (optional)

## Deploy to GitHub Pages

```bash
npm run build
```

The static site exports to `out/`. Configure GitHub Pages to serve from the `out` folder or use a GitHub Action.

Set `NEXT_PUBLIC_SITE_URL` to your GitHub Pages URL before building.

## Tech Stack

- Next.js 14 (App Router, static export)
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- Framer Motion
- Recharts
- React Hook Form

## Project Structure

```
src/
├── app/           # Next.js app router
├── components/    # Layout, sections, UI primitives
├── data/          # All portfolio content (edit these!)
└── lib/           # Utils and metadata
```
