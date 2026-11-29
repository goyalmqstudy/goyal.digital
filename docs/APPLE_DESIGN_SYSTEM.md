# Apple reference principles adapted for goyal.digital

This is a practical translation of the seven Apple Developer resources and the supplied screenshots. It preserves Lakshya’s existing yellow-centered brand and uses Apple as a design reference, not as a source to copy.

## Research takeaways

| Reference | Relevant guidance | Portfolio application |
|---|---|---|
| [Apple Fonts](https://developer.apple.com/fonts/) | San Francisco is the system typeface for Apple platforms; its optical sizing and system integration are platform-specific. | Use the native system UI stack (`-apple-system`, `BlinkMacSystemFont`, `system-ui`). Do not bundle SF Pro binaries: the public fonts page offers downloads but does not grant this portfolio a web-embedding license. |
| [Getting started](https://developer.apple.com/design/human-interface-guidelines/getting-started) | Experiences should feel at home on their platform. | Use browser conventions, responsive HTML, and the portfolio’s own brand rather than imitating native controls. |
| [Foundations](https://developer.apple.com/design/human-interface-guidelines/foundations) | Color, layout, motion, typography, images, and accessibility form a coherent system. | Reuse the homepage’s type scale, spacing, neutral surfaces, yellow accent, visible focus, and reduced-motion behavior across every detail route. |
| [Patterns](https://developer.apple.com/design/human-interface-guidelines/patterns) | Discovery, content grouping, feedback, and predictable navigation support common tasks. | Use the same story chapter navigation on home and detail routes; use specific headings, direct links, and project/experience groupings. |
| [Components](https://developer.apple.com/design/human-interface-guidelines/components) | Components should be familiar, consistent, and serve a purpose. | Reuse the existing site header, buttons, visual frames, section structures, carousel controls, and footer rather than adding unrelated UI. |
| [Inputs](https://developer.apple.com/design/human-interface-guidelines/inputs) | Interactions should support the input method and provide clear feedback. | Keep keyboard-operable native links/buttons, visible focus, touch-friendly menu and carousel controls, and reduced-motion support. |
| [Technologies](https://developer.apple.com/design/human-interface-guidelines/technologies) | Technology guidance is context-specific. | Apply only browser-relevant ideas: semantic markup, responsive images, native video controls, and browser APIs already used by the site. No native Apple APIs are introduced. |

## Design tokens

Values below reflect the site styles in `style.css` and `detail-pages.css`.

### Typography

- **Font family:** `-apple-system, BlinkMacSystemFont, system-ui, sans-serif`; no remote font request or binary download.
- **Display:** fluid `clamp()` sizing, heavy system weight, close line-height, and tight negative tracking. The homepage hero uses 52–76px; detail hero titles scale for longer names.
- **Section headings:** typically 42–62px with approximately 1.03 line-height and tight tracking.
- **Body:** 14–21px, generally 1.5–1.7 line-height; long content is constrained for reading.
- **Labels:** 11–13px, strong weight, modest tracking, uppercase only for metadata/category labels.
- **Responsive sizing:** fluid type values with explicit tablet/mobile layout breakpoints; content is allowed to wrap instead of being clipped.

### Color

| Purpose | Token/current value |
|---|---|
| Primary text | `#171717` |
| Dark surface | `#171717` / `#242424` |
| Main light surface | `#fafaf9` |
| Secondary warm surface | `#eae5db` / `#f3efe5` |
| Neutral surface | `#f2f2f0` / `#ffffff` |
| Brand accent | `#facc15` |
| Secondary text | `#737373` |
| Light border | `#e5e5e5` |
| Dark border | `rgba(255,255,255,.16)` |

Yellow is an identity accent, not an all-purpose text color. On light surfaces, muted gold/brown accents are used where necessary for readable contrast; on dark surfaces, the brighter yellow is used.

### Layout and components

- Maximum content width: 1120px; standard horizontal gutters: 24px.
- Page header: sticky, 72px desktop; sticky story bar: 56px desktop.
- Section spacing is fluid and generous, while galleries and detail content use a shared content width.
- Detail sections follow the homepage’s editorial grid: section label/title and lead on one side, supporting copy/evidence on the other; layouts stack on narrow viewports.
- Visuals are project-specific: real product screenshots, research material, internship photography, video, or a restrained diagram when no photograph is appropriate.
- Shared interactive components retain native links/buttons and clear hover/focus states.

### Motion

- Scroll reveals use `IntersectionObserver`; scroll-linked style updates are scheduled with `requestAnimationFrame`.
- Movement is subtle and is not required to reveal content.
- Existing medium/slow durations are 450ms/750ms with a decelerating cubic-bezier curve.
- The site respects `prefers-reduced-motion`; when reduced motion is requested, scroll-story transforms are not enabled.
- Avoid adding pinned or continuously scrubbing animations to informational case studies unless they materially improve comprehension.

## Screenshot pattern index

The supplied screenshots are analysed individually in [APPLE_SCREENSHOT_ANALYSIS.md](./APPLE_SCREENSHOT_ANALYSIS.md). In summary, their useful patterns are: strong editorial hierarchy, real product imagery, focused feature groups, modular comparison data, and purposeful light/dark transitions. Exact Apple copy, product photography, branding, and proprietary layouts are not reused.
