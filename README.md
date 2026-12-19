# EUROPA — Beyond the Postcard

A digital European cultural experience: one landing page that reads Europe as stories, identities, landscapes and living traditions rather than as a holiday brochure.

Built with React + Vite + TypeScript + Tailwind CSS, animated with GSAP / ScrollTrigger, smooth-scrolled with Lenis, text-split with SplitType, galleries with Swiper, icons with Lucide, and the map drawn from real GeoJSON borders with d3-geo.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Node 20+ recommended. No backend, no API keys, no external services at runtime.

## What is inside

| Section | What it does |
| --- | --- |
| 01 Hero | Clip-path image reveal, letter-by-letter wordmark, word-by-word headline, layered plates on parallax, scroll cue |
| 02 Discover | Five entry categories on an asymmetric grid, plus an autoplay featured slider with pause |
| 03 Landmarks | Ten landmarks on an editorial magazine grid; hover reveals country, year and story; click opens the editorial panel |
| 04 Hidden Beauty | Pinned horizontal gallery that scrubs with vertical scroll; counter and captions follow the active frame |
| 05 Cultures | Six cultures as a typographic list with a hover-swapped image panel |
| 06 Interactive Europe | 20 countries from real GeoJSON borders, conic projection, click to select, map zooms and a side panel loads the country |
| Interlude | One Continent. Many Worlds. Five editorial regions, each with its own photograph, palette and highlights |
| 07 Stories | Five long-form pieces with reading time, opening in a reading panel |
| 08 Visual Journey | 24-frame masonry gallery with category filters and a keyboard-navigable lightbox |

## Languages and themes

- English and Arabic, full RTL: the whole document flips direction, navigation mirrors, arrows flip, and Arabic uses its own display and body faces (Alexandria, IBM Plex Sans Arabic).
- Light and dark are two independent palettes, not an inversion.
- Language and theme persist in `localStorage` and are applied before first paint by a small inline script in `index.html`, so there is no flash.
- `prefers-reduced-motion` is respected: animations and smooth scroll switch off.

## Structure

```
public/photos/        68 photographs, all licensed (see credits below)
public/fonts/         self-hosted woff2, latin + arabic subsets
src/components/       one file per section, plus Nav and Footer
src/context/          language + theme provider
src/data/             landmarks, hidden places, cultures, stories, regions, countries, europe.geo.json
src/i18n/             all UI strings, EN + AR
src/lib/              Lenis + ScrollTrigger setup, reveal/parallax hooks, image path helper
src/styles/           design tokens, both palettes, typography, section styles
scripts/              build-time helpers (image fetch, GeoJSON preparation, QA screenshots)
```

## Content

All copy is written for the project, in both languages, with an editorial rather than promotional voice. The cultural sections deliberately avoid national stereotypes; the "Many Worlds" grouping is labelled in the interface as an editorial device, not an official geographic or political division.

## Photography

68 real photographs, sourced from Pexels under the Pexels License (free to use, attribution not required). Every frame was reviewed before use; no AI-generated imagery. The credits panel in the site footer links each image back to its source search page.

## Notes

- Borders come from open geographic data and are clipped to a European bounding box at build time, then projected with d3-geo. They are drawn for exploration, not for any legal or political purpose.
- The build has no tracking, no analytics and no third-party requests at runtime.
