# Experience page design and story

## Existing information architecture

The professional experience overview is the `#experience` section on the homepage. Four linked detail routes provide the deeper stories:

- `experience/macquarie-research.html`
- `experience/adiona.html`
- `experience/sap-tech-solutions.html`
- `experience/vihu-ai.html`

Each detail route uses the shared `Header`, `StoryProgress`, `DetailStoryVisual`, and footer from `src/App.jsx`. Its content is in `src/pages/experience/`; `DetailSection` provides the shared editorial section layout.

## Storytelling decisions

- The homepage timeline remains the concise index and keeps the visitor oriented.
- Each role’s detail opening names the role/program, organization, time period or context, and a concrete visual tied to the work.
- Subsequent sections explain focus, contributions, tools, professional learning, and evidence where that information is present.
- Research and internship pages use real supplied research, presentation, or dashboard media. Mentorship and SAP pages use simple diagrams rather than invented workplace photographs.
- The shared story navigation connects each chapter without replacing normal scrolling or anchors.
- The ending provides a relevant next step, typically a project or related experience, rather than a generic résumé-style list.

## Visual system

The detail hero shares the homepage’s charcoal surface, system font, oversized title, warm/yellow accent, and framed evidence visual. Content sections reuse the same 1120px container and editorial two-column composition as the homepage About section, then stack for mobile. Section markers use their actual heading text so the chapter system remains descriptive instead of repeating a generic “Story” label.

## Integrity and limits

No responsibilities, employers, outcomes, or metrics are added beyond the page content. Where a role’s evidence is limited, the design uses a simple explanatory diagram or existing project media and does not imply a client result that has not been verified.
