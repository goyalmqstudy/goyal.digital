# Experience page design and story

## Information architecture

The homepage contains the `#experience` timeline; the old `/experience/` overview redirects there. Four detail routes provide deeper stories:

- `experience/macquarie-research.html`
- `experience/adiona.html`
- `experience/sap-tech-solutions.html`
- `experience/vihu-ai.html`

Each detail route uses the shared `Header`, `StoryProgress`, `DetailStoryVisual`, and footer from `src/App.jsx`. Its content is in `src/pages/experience/`; `DetailSection` provides the shared editorial section layout.

## Integrity and limits

Role descriptions and dates are carried from the existing experience pages. The Adiona detail page includes a dashboard demonstration. Existing detail-page claims still require a separate content verification pass before production.
