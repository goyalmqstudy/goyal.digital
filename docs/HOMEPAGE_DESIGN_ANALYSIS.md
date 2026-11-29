# Homepage design analysis

## Scope and source of truth

The homepage markup and copy are in `src/pages/index.jsx`. Shared shell, header, chapter navigation, and detail-page presentation are in `src/App.jsx`; global tokens and layout are in `style.css`; interaction logic is in `src/interactions.js` and `src/scrollStories.js`. `site/index.html` is the Vite entry; `vite.config.js` defines nine current static routes. The homepage contains seven chapters: Hero, About, Expertise, Experience, Projects, Education, and Contact.

This analysis describes the current checked-in source and was cross-checked in the local Vite browser at 320, 375, 768, 1024, 1440, and 1920 CSS pixels. It does not imply physical-device testing.

## Design language

### Composition and page rhythm

- The hero pairs a concise personal introduction and two calls to action with a real StudyMatch dashboard image and caption.
- Sections use small numbered labels, oversized editorial headings, supporting copy, then a layout specific to their content: two-column About, three-column Expertise, ruled Experience timeline, alternating Project showcases, Education chronology, and a Contact close.
- Desktop sections use a 1120px maximum container and mostly 48px total side gutters. At widths through 760px the container uses 36px total gutters.
- The color progression provides chapter contrast: charcoal hero, warm beige About, charcoal Expertise, yellow Experience, pale warm Projects, muted beige Education, and charcoal Contact. Yellow is the brand accent; its exact shade and supporting text colors vary by surface.
- Borders and rules structure content more often than elevated cards. Rounded corners are concentrated in the hero showcase, selected layered sections, and project visuals.

### Typography

The font stack is `-apple-system, BlinkMacSystemFont, system-ui, sans-serif`; no webfont is bundled. The desktop hero heading uses `clamp(52px, 5.5vw, 76px)`, `line-height: 1`, `font-weight: 650`, and `letter-spacing: -.065em`. Section headings use `clamp(42px, 5.5vw, 62px)`, near-1 line height, and tight negative tracking. Body copy uses muted colors and generally generous 1.5–1.7 line height. Mobile overrides the hero heading to `clamp(46px, 12vw, 66px)` and section headings to `clamp(38px, 12vw, 52px)`.

### Layout and responsive rules

| Area | Current implementation |
|---|---|
| Main content | `--max-width: 1120px`; centered `.container` |
| Desktop navigation | Sticky header, approximately 72px high |
| Chapter navigation | Sticky beneath header; 56px desktop, 52px at 760px and below |
| Hero | Two columns from 1024px; one column through 1023px |
| Stacking scenes | Sticky at 761px and above; normal flow at 760px and below |
| About | Two columns on wider screens; one column on mobile |
| Expertise | Three columns on wider screens; one column on mobile |
| Experience | Three-column ruled rows; dates and details reflow to two columns on mobile |
| Projects | Alternating visual/copy columns on wide screens; visual then copy on mobile |
| Education | Three-column rows; single-column rows on mobile |

`main { overflow-x: clip }` prevents horizontal paint spill at the main boundary. It should not be used as evidence that content is correctly laid out; each content component still needs width and wrapping checks.

## Scroll, navigation, and interaction architecture

There is no animation library. The header and chapter navigation are sticky. On desktop, each `.scene--stacking` section is also sticky; `ResizeObserver` recalculates its `--scene-sticky-top` from the combined header/chapter height and viewport/scene heights. This permits tall chapters to pin when their lower edge enters the viewport. At widths of 760px and below, scene stacking is disabled.

`setupInteractions` uses passive scroll/resize listeners scheduled through `requestAnimationFrame` to update header theme, active section links, scroll state, and sticky offsets. It uses `ResizeObserver` for scene dimensions and `IntersectionObserver` for one-time reveal entrances. `StoryProgress` separately uses a passive scroll listener plus `requestAnimationFrame` to update the active chapter and page progress. Its previous/next controls navigate through section IDs.

`setupScrollStories` observes selected content and, while it is near the viewport, maps its entry progress to a smoothstep-eased translation (up to 28px), opacity (0.7–1), and scale (0.97–1). It writes values in an animation-frame loop and resets them when the element leaves the observed area. The effect requires `IntersectionObserver`, individual CSS `translate` and `scale` support, and `prefers-reduced-motion: no-preference`. CSS reveal animations are also disabled for reduced-motion preference; smooth scrolling becomes automatic.

At mobile widths, the menu button opens a stacked navigation panel. Escape closes it and returns focus to the button. The browser check confirmed opening, closing, and focus return at 390px. A fresh reduced-motion emulation confirmed automatic scroll behavior and no active scroll-story transform.

## Current content and media observations

- The header’s “Experience” and “Projects” links currently point to homepage anchors (`#experience` and `#projects`); the site has individual detail routes but no dedicated listing routes for those categories.
- The homepage summaries describe roles and projects in one sentence each. They do not yet tell a substantial progression or case-study story; richer narrative belongs on the dedicated pages requested for this redesign.
- The original hero used a StudyMatch dashboard capture; review found user-like account and message data within the StudyMatch and Adiona media. Those captures were removed from production assets and the hero now uses a clearly labeled product-flow illustration.
- The repository also contains research and presentation evidence. Use project media selectively and keep diagrams clearly labeled where captures contain user or operational data.

## Runtime checks completed for this phase

- Local homepage loaded at 320, 375, 768, 1024, 1440, and 1920px. At each width, document width equaled viewport width; no horizontal overflow was detected, and the hero image loaded.
- Computed desktop styles at 1440px matched the source: 76px hero heading, two-column hero, approximately 73px header and 57px chapter strip. At 768px the hero was one column and stacking scenes were sticky; at 375px they returned to normal flow.
- Chapter navigation moved from chapter 1 to chapter 2 and updated the URL to `#about`; the active title updated after the smooth scroll settled.
- Mobile menu Escape behavior returned focus to the opener.
- Reduced-motion emulation disabled smooth scrolling and removed the scroll-story active class.
- No browser page errors or failed requests were captured during these homepage checks.

## Redesign implications

Keep the homepage’s type, color identity, content width, section labels, navigation, and restrained motion as the benchmark. The missing work is not another homepage redesign: it is two category landing pages with distinct information architecture and substantive evidence-based storytelling, linked from the existing home sections. Use authentic media only when it is appropriate to publish; otherwise use clearly labeled illustrations and do not invent screenshots, outcomes, or metrics.

## Limits

Measurements were collected in an integrated desktop browser at responsive viewport sizes. They are not measurements from physical iOS/Android devices, assistive-technology testing, or a formal WCAG audit. Detailed production build and live-site checks belong to later quality-assurance phases.
