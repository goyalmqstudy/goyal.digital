# Apple reference research and portfolio design system

This is the actionable design translation of the seven supplied Apple Developer resources. The HIG URLs are topic indexes, so relevant linked articles were also inspected. The system keeps Lakshya’s existing yellow-centered identity and treats Apple’s work as reference, not as an asset or UI kit to copy.

## Research findings and application

| Supplied reference | What the source says | Application to this website |
|---|---|---|
| [Apple Fonts](https://developer.apple.com/fonts/) | San Francisco is described as Apple’s system typeface and is designed to work with Apple platform text rendering and optical sizing. The page distributes font downloads for design and platform use. | Keep the platform UI stack (`-apple-system`, `BlinkMacSystemFont`, `system-ui`). The inspected resources did not provide a web-embedding grant; do not host SF font files. Do not promise SF Pro on non-Apple platforms. |
| [Getting started](https://developer.apple.com/design/human-interface-guidelines/getting-started) | This is an entry point to guidance for designing apps and games that feel at home on Apple platforms; it links to platform-specific design guidance. | Translate the principle of contextual fit into standards-based web behavior. Do not copy iOS/macOS controls into a website. |
| [Foundations](https://developer.apple.com/design/human-interface-guidelines/foundations) | The index groups accessibility, branding, color, images, layout, materials, motion, typography, and writing. The linked articles treat them as a coordinated experience. | Preserve the portfolio’s charcoal/warm-neutral/yellow identity and align hierarchy, layout, imagery, motion, and accessibility across landing and detail pages. |
| [Patterns](https://developer.apple.com/design/human-interface-guidelines/patterns) | The index covers user tasks including feedback, loading, collaboration, video, and content discovery. It is not a prescriptive portfolio page template. | Make the professional story easy to scan, give navigation clear destinations, and show feedback/state for controls. Use only patterns that serve portfolio visitors. |
| [Components](https://developer.apple.com/design/human-interface-guidelines/components) | The index groups content, layout/organization, menus/actions, navigation/search, presentation, input, and status. Familiar components should be used consistently. | Reuse site-native components and HTML links/buttons. Avoid adding controls just because an Apple app has them. |
| [Inputs](https://developer.apple.com/design/human-interface-guidelines/inputs) | The index covers keyboards, pointing devices, gestures, and platform-specific input. Its focus guidance emphasizes understandable focus and predictable keyboard movement. | Keep links and buttons keyboard operable, preserve clear focus, and make touch and pointer use equivalent for core navigation. |
| [Technologies](https://developer.apple.com/design/human-interface-guidelines/technologies) | This is a catalog of Apple platform features and technologies, including AirPlay, Apple Pay, VoiceOver, and Machine Learning. Most entries are native-app-specific. | Do not introduce Apple-only APIs. Use standards-based browser features, semantic HTML, responsive media, and accessible interactions. |

### Relevant linked guidance checked

- [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles): purpose, agency, familiarity, flexibility, simplicity, craft, and delight. In particular, clarity and delight should serve usefulness rather than become decoration.
- [Typography](https://developer.apple.com/design/human-interface-guidelines/typography): maintain legibility and hierarchy, minimize typefaces, avoid light weights for small text, and adapt text to changing sizes. The article explains system SF/NY optical sizing; those are Apple platform system-font features, not webfont permission.
- [Color](https://developer.apple.com/design/human-interface-guidelines/color): use color consistently and do not rely on color alone to convey state or meaning. Preserve the existing yellow as an accent; pair color-coded chapters with labels and structure.
- [Layout](https://developer.apple.com/design/human-interface-guidelines/layout): order content by importance and reading order, align and group related items, use progressive disclosure where needed, and adapt layouts as dimensions and text sizes change.
- [Motion](https://developer.apple.com/design/human-interface-guidelines/motion): use motion purposefully, keep it brief and precise, and do not make motion the only way to understand or use content.
- [Writing](https://developer.apple.com/design/human-interface-guidelines/writing): choose concise, clear, action-oriented language and make link labels descriptive.
- [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility): make information perceivable through more than one cue, support readable text, and test contrast; the article cites WCAG AA ratios as guidance.
- [Images](https://developer.apple.com/design/human-interface-guidelines/images): select appropriate resolution/format and test media in actual contexts; the article’s scale-factor guidance applies to native Apple image assets, not as a direct web delivery spec.
- [Focus and selection](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection) and [Pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices): focus should remain understandable; maintain consistent interaction across pointing and keyboard methods and provide comfortable hit areas.

## Practical portfolio rules

1. Keep the homepage’s system font stack and typographic character; do not ship Apple font binaries.
2. Keep the user’s yellow/charcoal/warm-neutral brand; do not borrow Apple’s product colors, text, photography, logos, or product UI.
3. Use editorial pacing, whitespace, clear chapter hierarchy, meaningful media, and varied section compositions to explain real work—not to imitate a particular Apple page.
4. Put the most useful story evidence first. Prefer specific project/role facts and explicit contributions over generic superlatives.
5. Use authentic project media already present in the repository. If no evidence image exists, use typography or a clearly labeled conceptual diagram rather than a screenshot-like fake UI.
6. Keep browser-native navigation, descriptive links, visible focus, responsive content order, and reduced-motion behavior.
7. Treat all motion as optional enhancement. Content, controls, and section order must remain understandable without it.
8. Test text and layouts at narrow widths and enlarged browser zoom; keep color from carrying meaning alone.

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
- Visuals are project-specific: approved product screenshots, research material, internship photography, video, or a restrained diagram when real media is unsuitable or contains user/operational data.
- Shared interactive components retain native links/buttons and clear hover/focus states.

### Motion

- Scroll reveals use `IntersectionObserver`; scroll-linked style updates are scheduled with `requestAnimationFrame`.
- Movement is subtle and is not required to reveal content.
- Existing medium/slow durations are 450ms/750ms with a decelerating cubic-bezier curve.
- The site respects `prefers-reduced-motion`; when reduced motion is requested, scroll-story transforms are not enabled.
- Avoid adding pinned or continuously scrubbing animations to informational case studies unless they materially improve comprehension.

## Screenshot pattern index

The supplied screenshots are analysed individually in [APPLE_SCREENSHOT_ANALYSIS.md](./APPLE_SCREENSHOT_ANALYSIS.md). In summary, their useful patterns are: strong editorial hierarchy, real product imagery, focused feature groups, modular comparison data, and purposeful light/dark transitions. Exact Apple copy, product photography, branding, and proprietary layouts are not reused.

## Page architecture and narrative contracts

The current site has a homepage with `#experience` and `#projects` summary sections, plus individual role/project detail routes. The redesign adds dedicated Experience and Projects landing pages while retaining those summaries and all existing detail routes. They must answer different visitor questions and must not be clones of one generic template.

### Experience landing page

1. **Opening statement:** explain the professional arc with concise, factual language.
2. **Chronology:** put roles and programs in an understandable order, with date, title, organization, and context clearly attached.
3. **Role stories:** highlight each role’s verified work and evidence (research poster/presentation, actual dashboard media, or a clearly labeled conceptual diagram when no artifact exists).
4. **Capability progression:** connect frontend, backend, research/AI, and collaboration only where the existing role/project evidence supports the connection.
5. **Next step:** lead to relevant project case studies and contact.

The page can use a restrained timeline for chronology, then vary role-story compositions based on the artifact. Screenshot references 08/12/14/18 support headline-led pacing and feature grouping; none justify a fake workplace scene or an invented outcome.

### Projects landing page

1. **Opening statement:** make clear what kinds of useful software the work demonstrates.
2. **Featured case study:** lead with the strongest project supported by real repository media.
3. **Case-study chapters:** explain the problem/context, Lakshya’s specific contribution, implementation choices, and evidence. Include outcomes only when a source in the repository confirms them.
4. **Further work:** give other projects differentiated but coherent sections; use a compact catalogue only for secondary work.
5. **Next step:** direct visitors to live demos, detail pages, related experience, or contact where those links exist.

Screenshot references 08/09/13/20 inform paced feature narratives and evidence pairing; 02/19/24 inform only the smaller secondary-work area. Screenshot 21 informs scannable metadata, not a commerce-style configurator.

## Shared component roles

These are component responsibilities, not a mandate to build a large abstraction layer:

- **Site shell:** existing header, chapter navigation, skip link, footer, and progress treatment.
- **Story introduction:** eyebrow/category, heading, short lead, and a purposeful primary link.
- **Chapter heading:** numbered/category label, clear heading, optional lead.
- **Role story:** organization/role/date metadata, verified narrative, contribution/evidence, and related work.
- **Project feature:** project purpose, role/contribution, technology as secondary metadata, authentic media, and available links.
- **Evidence media:** responsive real image/video, meaningful alt text or caption, intrinsic dimensions, and lazy-loading below the initial viewport.
- **Related work and CTA:** direct next action, not an unrelated card collection.

Reuse shared typography, spacing, navigation, and interaction primitives. Let the narrative and evidence determine each page’s composition.

## Implementation values carried forward

| Token or rule | Current benchmark / decision |
|---|---|
| Font stack | `-apple-system, BlinkMacSystemFont, system-ui, sans-serif`; no remotely loaded font |
| Content maximum | 1120px |
| Horizontal gutters | 24px each side above 760px; 18px each side at and below 760px |
| Section vertical padding | 96px desktop; 72px mobile |
| Header and story strip | 72px/56px desktop; 64px/52px mobile |
| Main breakpoints | 1024px for hero column composition; 761px for desktop sticky scenes |
| Motion | Reuse current 450ms/750ms tokens and easing; no continuous parallax or new pinning by default |
| Color | Preserve `#171717`, `#fafaf9`, `#facc15`, warm neutrals, and contextual text/border colors |
| Mobile ordering | Text/media order must remain deliberate and readable; no offscreen content hidden as a layout fix |

These values are a continuity baseline, not a requirement to duplicate every homepage section. Adjust a page-specific value only when a tested composition needs it and document why.
