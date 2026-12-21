# TARRAF — Interior Design & Turnkey Finishing

Marketing site for م. أحمد طراف, an interior design and turnkey finishing office in Egypt. The office takes a flat on bare brick and hands it back finished: electrical, plumbing, painting and full fit-out under engineering supervision.

The site is Arabic-first (`lang="ar"`, `dir="rtl"`) with a one-click switch to English; every string exists in both languages in `src/data.ts`.

## Sections

- **Hero** — the office's promise with two calls to action.
- **Services** — the finishing trades on offer, with inline SVG icons.
- **Process** — how a project runs from site visit to handover.
- **Projects** and **Gallery** — project cards and an eight-photo gallery lightbox.
- **Stats**, **About**, **Contact** — numbers, the office's story, phone lines and a WhatsApp button that opens with a pre-written message.
- Scroll-reveal animation on each section (`src/components/Reveal.tsx`).

All copy, service lists, project entries and contact details live in `src/data.ts`, so the site can be re-pointed at another office without touching the components.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite 7 (`vite-plugin-singlefile` for a single deployable HTML file) |
| Styling | Tailwind CSS 4 |
| Deploy | Vercel (`vercel.json`) |

## Run locally

```bash
npm install
npm run dev      # Vite dev server
npm run build    # production build
npm run preview  # serve the build locally
```

## Layout

```
index.html
public/images/       project and gallery photos
src/data.ts          all bilingual content
src/components/      Hero, Services, Process, Projects, Gallery, Stats, About, Contact, Nav, Footer
src/index.css        Tailwind entry + fonts
```
