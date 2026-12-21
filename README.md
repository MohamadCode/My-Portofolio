# Mohammed Manla · Portfolio

Personal site for Mohammed Manla, a final-year CS student at PMAU building applied AI.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- GSAP + ScrollTrigger + SplitText for scroll animations, Lenis for smooth scrolling

## Editing content

Every fact on the site comes from `src/content/profile.ts`. Values in square
brackets, like `[month year]`, are placeholders still waiting for real details.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- The projects section pins and slides sideways on screens at least 1024px wide and 760px tall. Smaller screens get stacked cards that slide in.
- Everything respects `prefers-reduced-motion`, and the page reads fine with JavaScript off.
- Light and dark themes: the toggle in the nav saves the choice; first visits follow the system setting.
- Project screenshots in `public/projects/` come from each project's own repo (`docs/screenshots`).
