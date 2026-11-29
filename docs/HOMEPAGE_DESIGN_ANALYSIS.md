# Homepage design analysis

## Scope and source of truth

The homepage is implemented in `src/pages/index.jsx`; the shared shell, route selection, story navigation, and detail-page hero visuals are in `src/App.jsx`. Global visual tokens and layout rules live in `style.css`, detail-page patterns in `detail-pages.css`, and browser interactions in `src/interactions.js` and `src/scrollStories.js`.

The site is a small React/Vite static site with nine pre-rendered routes. It uses no animation library. The CSS and JavaScript patterns below are based on the checked-in implementation, not assumptions from the Apple references.

## What makes the homepage coherent

- **A strong opening:** an oversized, tightly tracked headline, one concise introduction, focused discipline labels, and two obvious next actions. A visual product frame balances the copy without overwhelming it.
- **Repeated editorial rhythm:** section markers, large headings, short explanatory copy, then a purpose-built content pattern. The About section uses a two-column layout; Expertise uses a ruled three-column list; Experience uses a timeline; Projects use alternating visual/text showcases; Education uses a compact chronology.
- **A limited, contextual palette:** charcoal and warm neutral surfaces form the base. Yellow is reserved for emphasis and interaction. Accent contrast is tuned by surface rather than applied identically everywhere.
- **Consistent geometry:** shared 1120px maximum content width, 24px mobile gutters (48px total), consistent headline tracking, and a restrained set of borders and corner radii.
- **Shared navigation:** `Header` and `StoryProgress` are mounted for every route. The chapter strip, progress indicator, keyboard-operable controls, and responsive menu reinforce a single site-wide navigation model.
- **Motion with a fallback:** `setupInteractions` uses `IntersectionObserver`, passive scroll listeners, and requestAnimationFrame scheduling for reveals and navigation state. `setupScrollStories` applies small translate/opacity/scale changes only when reduced motion is not requested. Reduced-motion users receive the static layout.
- **Progressive enhancement:** the project uses semantic links and controls, focus styling, skip navigation, alt text, native video controls, and pre-rendered route markup. Interactions enhance rather than replace ordinary page navigation.

## Layout and typography inventory

| Element | Implementation |
|---|---|
| Main content width | `--max-width: 1120px` |
| Standard gutters | `.container`: width is capped at 1120px with 24px minimum side gutters |
| Main navigation | Sticky header, 72px desktop height |
| Story navigation | Sticky 56px desktop strip; reduced to 52px on small screens |
| Display headings | `clamp()`-based sizes, tight line-height and negative tracking |
| Body copy | System sans-serif stack, generally 16–21px with 1.5–1.7 line-height |
| Font stack | `-apple-system, BlinkMacSystemFont, system-ui, sans-serif` |
| Motion timing | 450ms medium and 750ms slow tokens; cubic-bezier easing |

The platform stack resolves to Apple’s system typeface on Apple platforms and an appropriate native system UI font elsewhere. The project does not ship Apple font binaries.

## Interaction and responsive behavior

The header changes visual theme in response to the active homepage scene. On mobile, navigation becomes a button-controlled menu with Escape handling and menu-close behavior for link activation. The story bar updates active section and reading progress; its buttons navigate to neighboring sections. Scroll reveals are observer-driven and small rather than continuous, and interactive content can avoid transformation while focused.

The homepage stacks major two-column areas below the tablet breakpoint and simplifies interaction on mobile. Project visuals remain paired with their copy; reversed layouts change order on larger screens without changing the reading sequence at narrow widths.

## Design principles carried into the detail routes

The detail routes reuse the homepage shell, system font stack, display typography, charcoal/yellow identity, story navigation, reveal behavior, focus treatment, and restrained motion. They add project-specific evidence (screenshots, research posters, photographs, or a real dashboard video) but retain the same editorial grid and surface palette.

## Limits

This analysis describes the repository’s current source. It is not a claim that every transition or browser/platform combination has been measured on physical devices. Visual checks were performed in the integrated browser at representative viewport sizes; the test report records the specific checks run.
