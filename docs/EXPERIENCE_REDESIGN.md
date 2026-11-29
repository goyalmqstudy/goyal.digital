# Experience page design and story

## Information architecture

The homepage keeps a concise `#experience` timeline and links to the dedicated `/experience/` story. The landing page gives visitors a chronological narrative, while four existing detail routes provide deeper stories:

- `experience/macquarie-research.html`
- `experience/adiona.html`
- `experience/sap-tech-solutions.html`
- `experience/vihu-ai.html`

Each detail route uses the shared `Header`, `StoryProgress`, `DetailStoryVisual`, and footer from `src/App.jsx`. Its content is in `src/pages/experience/`; `DetailSection` provides the shared editorial section layout.

## Landing page story

- Open with the progression from guided AI learning to software internships and computer-vision research.
- Keep each experience explicit about role/program and dates, and make the chronology visible rather than flattening every role into identical cards.
- Use the Macquarie presentation photo and research poster as evidence. The Adiona workflow is an explicitly labeled illustration, not a purported screenshot; the original operational dashboard recording and poster were removed from production assets.
- Use short, source-backed descriptions and direct links to the existing detail pages; do not introduce new outcomes or metrics.
- Keep navigation and the story progress controls functional for the landing page and preserve all detail routes.

## Visual system

The landing page keeps the site-wide system font, charcoal/yellow hero, 1120px container, sticky story navigation, and reduced-motion behavior. Role sections vary between ivory, white, stone, and dark surfaces while sharing editorial headings and metadata. The index is responsive, and the mobile layout stacks content without clipping or concealing it.

## Integrity and limits

Role descriptions and dates are carried from the existing experience pages. The Adiona comparison flow is explanatory and labeled as an illustration; it does not imply a client outcome. Existing detail-page claims still require a separate content verification pass before production.
