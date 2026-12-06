# Deodato Vasconcelos Bastos Neto — Academic Webpage

Personal academic website built with Astro and configured for GitHub Pages (`https://deodatobastos.github.io/`).

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start local dev server
npm test           # Run Vitest unit tests
npm run check      # Run Astro & TypeScript diagnostics
npm run build      # Build production static site to dist/
npm run format     # Format files with Prettier
```

## Updating Content

- **Publications:** Add a Markdown file in `src/content/publications/` following the frontmatter schema in `src/content.config.ts`.
- **Projects:** Add a Markdown file in `src/content/projects/`.
- **Profile, Research Overview & Milestones:** Edit `src/data/scholarProfile.ts`.
- **Curriculum Vitae:** Edit `src/data/curriculumVitae.ts` (use the "Print / Save as PDF" button on `/cv/` for a printable PDF).
- **Deployment:** Pushes to `main` automatically run tests, typechecks, Astro build, and deploy via `.github/workflows/deploy.yml`.
