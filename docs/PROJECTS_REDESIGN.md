# Projects page design and story

## Existing information architecture

The homepage `#projects` section is the project index. Four linked detail routes carry the case studies:

- `projects/studymatch.html`
- `projects/histopathology.html`
- `projects/pace-admin-dashboard.html`
- `projects/adiona-dashboard.html`

The overview uses alternating visual-and-copy showcases. Detail routes share the site shell and editorial chapter layout through `src/App.jsx` and `src/components/DetailSection.jsx`.

## Project storytelling

Each page keeps claims tied to the existing repository content:

- **StudyMatch:** student matching problem, matching/authentication/group features, application screenshots, stack, challenges, and live link.
- **Histopathology:** dataset and research methodology, architectures/metrics, research presentation, poster, and limitations/evaluation material where present.
- **PACE:** verified team/industry project context, product workflows, supplied project information, and technical choices.
- **Adiona dashboard:** routing analytics context, frontend contributions, video demonstration, technologies, and professional learning.

The design emphasizes the problem, contribution, implementation, and real evidence. It does not invent performance statistics, testimonials, or outcomes. A technology label is supporting metadata, not the headline proof of engineering ability.

## Visual and interaction decisions

- A dark editorial hero pairs the project statement with its authentic product/research image or a restrained explanatory diagram.
- Story sections use the homepage’s neutral/charcoal surfaces, type hierarchy, maximum width, yellow-centered identity, and clear dividing rhythm.
- Project screenshots, research posters, and videos remain in contextual sections and retain alt text/captions or native controls.
- The existing screenshot slider supports buttons, keyboard arrows, and horizontal touch scrolling.
- “More work” provides a clear next project path without turning the whole page into a generic card grid.
- Reduced motion and responsive stacking follow the shared site implementation.

## Limits

There is no standalone projects index route in the current route map; the homepage section is the index. The redesign therefore covers the homepage’s featured-project path and all four project detail routes without inventing a second directory page.
