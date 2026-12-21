# Hotel Mareld — Astro build

A static Astro recreation of the Hotel Mareld Framer site (hotelmared.framer.website):
a 34-room boutique hotel in Chiado, Lisbon.

## Pages

- `/` — Home
- `/rooms` — Room list
- `/rooms/[slug]` — Room detail (6 rooms)
- `/offers` — Offer list
- `/offers/[slug]` — Offer detail (4 offers)
- `/dining` — Dining & Spa
- `/dining/menu` — Full menu grid
- `/about` — About
- `/contact` — Contact form
- `/404` — Not found

## Content

All copy and CMS-style data (rooms, offers, reviews, experiences, services, FAQ, menu)
live in `src/data/` as plain JS, mirroring the Framer project's CMS collections.
Images are served live from Unsplash (the same source photos used in the original design).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Notes

This port focuses on content completeness, layout, type scale and color fidelity
(Inter / Inter Tight, near-black `#0A0A0A` / near-white `#F4F4F2` palette, the site's
numbered-row and full-bleed hero patterns). The original Framer site also used a
custom WebGL mouse-distortion shader on several hero images and a cursor-follow
hover effect; those are not reproduced here, since they depend on Framer's
runtime and were out of scope for a first complete pass. The FAQ accordion
(auto-closing siblings) and the mobile nav (auto-closing on link tap) are
reproduced with plain JS.
