# Projects page design and story

## Information architecture

The homepage keeps its concise `#projects` showcase and links to the dedicated `/projects/` narrative. Four existing detail routes remain the in-depth case studies:

- `projects/studymatch.html`
- `projects/histopathology.html`
- `projects/pace-admin-dashboard.html`
- `projects/adiona-dashboard.html`

The overview uses alternating visual-and-copy showcases. Detail routes share the site shell and editorial chapter layout through `src/App.jsx` and `src/components/DetailSection.jsx`.

## Project storytelling

The overview uses four distinct narratives and only the evidence available in the repository:

- **StudyMatch:** student need, backend role, documented feature flow, stack, and existing live link.
- **Histopathology:** the research question and evaluation approach, with the research poster as the artifact. The overview avoids unsupported performance claims.
- **PACE:** the university-industry team context and documented requirements, backend-support, and documentation contributions; no sponsor identity or unverified delivery claim is added.
- **Adiona:** documented Vue.js dashboard work and a clearly labeled route-comparison workflow illustration.

The product/process diagrams are explicitly described as illustrations, not product screenshots. The original StudyMatch captures and Adiona dashboard recording contained user-like account, message, contact, and operational data, so those media files were removed from both source and production asset directories. The homepage and detail pages now use conceptual workflow diagrams instead; no live account or operational dashboard capture is included.

## Visual and interaction decisions

- The dark editorial hero uses a conceptual process diagram rather than pretending to show a product screen.
- Each project gets its own editorial section and evidence treatment, using the site’s shared typography, container, accent, chapter navigation, and responsive behavior.
- The research poster is real project evidence and opens at full size for legibility.
- Normal anchor navigation, the shared story progress controls, and direct case-study links remain available.
- Reduced motion follows the shared site implementation.

## Limits

Several detailed claims on the existing case-study pages have not been independently substantiated and are intentionally not repeated in the overview. The new project overview route is included in the static build and preserves all four detail routes.
