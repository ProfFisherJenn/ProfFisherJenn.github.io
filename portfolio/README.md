# Portfolio site: how it works

Plain HTML, CSS and JavaScript. No build step. Push to GitHub and Pages serves it.

## The one file you edit

`data/work.js` holds every word on the site: the nine case studies, their sections, captions, numbers and image names. The page files only point at an id.

- **Edit a case study:** change its entry in `data/work.js`.
- **Tag a section with skills:** add `tags: ["ops", "ai"]` to it. When someone filters the home page by that skill, the case study shows a link straight to that section.
- **Hide something that isn't ready:** set `status: "planned"`. Preview hidden items by adding `?dev=1` to the address.
- **Reorder:** change `order`.
- **Find unfinished text:** search for `TODO`. It shows yellow on the page.

## Résumé

`resume.html` shows the senior design résumé by default, with a button to switch to the AI training version. `resume.html?v=ai` opens the AI version directly. When you change a résumé, update the PDF in `files/` and the matching text in `resume.html` together, so they never disagree.

## Links for applications

These open the home page already filtered:
- `?view=senior` senior graphic design
- `?view=designops` design ops
- `?view=aiwork` AI-assisted work
- Any single skill: `?view=type`, `?view=publication`, `?view=motion`, `?view=events`, `?view=learning`

Sections link directly too, for example `work/evolution-ink/index.html#ad-system`.

## Folders

```
index.html                 Home: intro, numbers, skill filter, case studies
about.html                 About (has TODOs)
resume.html                Both résumés as web pages; ?v=ai opens the AI version
files/                     The two résumé PDFs for download
data/work.js               All the words
work/<case-study>/         One page per case study
work/evolution-ink/ads/    The published Animate ads, one folder per size
images/tiles/              Home page covers, <id>.jpg, 1200 × 900
images/projects/<id>/      Case study images
css/style.css              The whole look: colors, fonts, spacing, every component
js/                        tiles.js (home), project.js (case pages), ad-gallery.js, lightbox.js
SHOT-LIST.md               Every image still needed, by case study
```

## Notes

- The ads load CreateJS from Adobe's CDN, so they need internet to play.
- The old animated-ads page now forwards to the Evolution Ink case study.
