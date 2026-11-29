# Apple iPhone 18 Pro page: scroll-system reverse engineering

**Research date:** 29 November 2026 | **Reference page:** <https://www.apple.com/au/iphone-18-pro/>
**Scope:** Publicly delivered HTML, CSS, JavaScript, and browser behavior only. This report does not imply access to Apple's private source code. The code samples are independent illustrative reconstructions, not copied Apple code.

## 1. Executive summary

The inspected page is a long product story, not one monolithic scroll animation. It combines ordinary document flow, viewport-triggered media, sticky text/media stages, discrete horizontal galleries, and a custom scroll-timeline engine. The clearest scroll-scrub implementation is the Pro camera story: public markup declares load and progress keyframes for a video, and the delivered bundle contains a `VideoScrub` component which maps its normalized progress to `HTMLVideoElement.currentTime`. The battery story also declares a scroll-progress keyframe configuration.

The browser confirmed sticky behavior in the camera story: at a 1440 × 900 viewport, the `.sticky-container` reached `top: 0`, stayed there over sampled scroll positions, and moved out as its containing story ended. It also confirmed that the overall page has responsive alternate sections and a static-media fallback. At 390 × 844, the page entered Apple's `no-enhanced` and `no-inline-media` state; the scrub video is hidden by the delivered CSS in that state, leaving the fallback imagery. The browser could not successfully load all Apple media in this session, so actual decoded video-frame progression was **not** independently verified.

**Ten effect patterns** are inventoried below. Four are directly observed in DOM/runtime or public source; four are strongly supported by both source and page structure but could not be fully exercised in this browser; two are not identified as Apple effects and are explicitly presented only as implementation alternatives.

The portfolio application in this repository uses the transferable, lower-risk patterns across all nine routes: reversible viewport-progress reveals and restrained image/visual scaling. It deliberately does **not** add pinned detail-page stories or scroll-scrub video. Detail pages remain normal-flow and keyboard-operable. No Apple media, source code, or runtime dependency was added.

## 2. Research methodology

### Tools and configurations

- Opened the live Australian product page in the integrated Chromium-based browser.
- Inspected accessibility snapshots, live DOM, selected computed styles, element rectangles, HTML attributes, and the delivered public asset URLs.
- Captured the public overview bundle and stylesheet through same-origin browser requests. The bundle was 691,988 characters at inspection time. The adjacent source-map request returned HTTP 403, so source maps were not available.
- Scrolled from the top to near the end and back, sampling at roughly 80% of viewport height.
- Repeated the full scroll sweep at 1440 × 900 and 390 × 844. Neither emulated viewport showed page-level horizontal overflow. The desktop sweep recorded 42 forward and 42 reverse positions; the mobile sweep recorded 40 in each direction.
- Spot-checked 768 × 1024 (no horizontal overflow; one sticky container present) and emulated reduced motion. At that viewport the reduced-motion media query matched and zero main sections reported an active CSS animation.
- Measured computed sticky position and element rectangles around the camera story; inspected animation configuration data attributes and the code paths named in the public minified bundle.

### Limitations

- These are emulated browser viewports, not physical iPhones or Safari. The browser's root classes included `no-safari`, `no-touch`; its media and WebGL capability behavior may differ from Apple's supported devices.
- A desktop reload entered the `enhanced` state, while the 390px mobile run entered `no-enhanced`/`no-inline-media`. Some media requests were aborted or returned errors; HTML video tags were present but often had no active source or metadata at the sample instant.
- Thus, source-declared scrub timing is verifiable; exact playback frames, production frame rate, perceived easing, and native-device performance are not.
- CSS and JavaScript are minified production assets. A source map was unavailable. Conclusions about private authoring structure or server-side code are out of scope.
- Viewports measured: full sweeps at 1440 × 900 and 390 × 844; a 768 × 1024 layout/reduced-motion spot check.

## 3. Complete scroll-effects inventory

Confidence labels apply to the **behavior**, not to Apple's internal implementation details beyond the public evidence.

| # | Pattern | Location | Mechanism / evidence | Confidence |
|---|---|---|---|---|
| 1 | Sticky story panel | Pro camera system, and other `TextOverMedia` sections | `.scroll-container.actually-sticky`; sticky container reaches viewport top, remains there, then releases at its containing section boundary. Public CSS enables sticky treatment in the enhanced state. | **Confirmed** |
| 2 | Scroll-scrubbed media | Pro camera system | `#pro-camera-video-scrub` declares load/progress keyframes. Bundle `VideoScrub` uses a scroll group and sets video time from normalized progress. Actual rendered frame progression could not be observed due media loading. | **Strong inference** |
| 3 | Scroll-positioned video loading | Pro camera and battery stories | `data-video-load-kf` and `data-video-progress-kf` define start/end anchors. Bundle loads the video on a discrete keyframe and creates progress keyframes. | **Confirmed** for configuration; **strong inference** for user-visible result |
| 4 | Start/end-frame fallback | Product-story media on unsupported/unavailable enhancement paths | `.video-scrub-fallback-container`; CSS hides `.video-scrub-container` under `html.no-enhanced`; measured mobile root state is `no-enhanced`. | **Confirmed** |
| 5 | Horizontal galleries and selected-item controls | Highlights, camera/video, family feature cards, compare/product content | Accessible previous/next buttons and gallery regions are present; repeated `data-anim-scroll-group` hooks appear in DOM and bundle provides gallery controllers. | **Confirmed** |
| 6 | Product viewer / 3D enhancement path | Design section | Product viewer region, buttons, and a public bundle module referencing a WebGL canvas are present. No `<canvas>` node appeared in the inspected DOM, and no 3D scroll sequence was demonstrated. | **Strong inference** for enhancement intent; 3D scroll effect **not confirmed** |
| 7 | Viewport-triggered inline clips | Hero, highlights, performance and other media | Video elements use `preload="none"` plus Apple `data-inline-media` / animation plugin hooks; source bundle includes loading, visibility, play, and unload components. | **Strong inference**; actual playback varied with media availability |
| 8 | Scroll-responsive opacity/copy transition | Camera `TextOverMedia` and related stories | DOM has copy/media layers and sticky stage; CSS includes transition rules and the custom engine supports scroll keyframes. Exact copy interpolation was not measured at all breakpoints. | **Strong inference** |
| 9 | CSS scroll-driven animation timeline | Any section | No use of native `animation-timeline`/`view-timeline` was established in the inspected page. Do not attribute the custom progress behavior to CSS scroll timelines. | **Not identified** |
| 10 | Canvas image-sequence rendering | Product viewer or camera | No canvas element was present in the measured DOM; a bundle module can create a WebGL canvas for the product viewer. No canvas-based scroll sequence was observed. | **Not observed**; reconstruction below is a recommended alternative, not Apple's implementation |

## 4. Section-by-section analysis

The order below follows the live page's `main section` order. Heights and document positions are browser measurements and vary slightly as assets/layout settle. The alternate `staggered-start`/`staggered-end` sections with zero height are responsive variants in the same document, not evidence that content was missing.

| # | Section / identifier | Desktop observation (approx.) | Scroll-relevant behavior |
|---|---|---:|---|
| 1 | Media hero | y=96, h=804 | Hero lockup, large media stage and video element `#media-hero-video`; source is lazy/inline-media configured. Not proven to be scrubbed by scroll. |
| 2 | Highlights `#highlights` | y=952, h=1080 | Dark card gallery with Camera, Battery, Colours, A20 Pro and Siri content; gallery navigation and media cards. |
| 3 | A major upgrade (`section-aio`) | y≈2032, h≈1407 | Comparison/story panel and repeated feature content. |
| 4 | Android switch alternate (`section-aio-alt`) | zero-height alternate in desktop sample | Mutually exclusive responsive markup; not a separate visible animation in the measured desktop layout. |
| 5 | Design `#design` | y≈3439, h≈1361 | Product viewer area, feature buttons and visual state; page bundle has a WebGL viewer module, but no canvas render was verified. |
| 6 | Pro camera `#cameras` | y≈4800, h≈4680–4722 | Primary sticky story. `data-anim-scroll-group="Pro Camera"`; `.sticky-container` pins while the story scrolls. A video scrub element declares a load interval and normalized progress interval anchored to `.section-pro-camera .scroll-container`. |
| 7 | Pro video `#pro-video` | y≈9480, h≈2091 | Media-led story and accessible gallery. Contains inline clips and paired start/end frames for certain clips. |
| 8 | Battery `#battery` | y≈11571, h≈2135 | Story media; video element `#battery-life` declares progress from `"a0t - 100vh"` to `"a0b - 50a0h - 50vh"`, progress `[0.01, 1]`, anchored to `.section-battery .hardware-container`, disabled when `no-enhanced`. |
| 9 | Performance `#performance` | y≈13706, h≈2785 | Video/large imagery and feature content; section uses overflow clipping. No independent precise scrub interval was established. |
| 10 | Upgrade comparison `#upgrader` | y≈16490, h≈1526 | Selection-driven comparison content; repeated product/feature items. |
| 11–14 | Switching / Android / iOS variants | responsive zero-height variants in desktop sample | Alternate layout/content branches; not counted as independent visible desktop scroll scenes. |
| 15 | Family intro `#shared-features` | y≈18016, h≈1314 | Intro panel and image. |
| 16 | Siri AI | y≈19330, h≈1166 | Horizontal feature cards with accessible gallery controls. |
| 17 | iOS and Apple Intelligence | y≈20497, h≈1171 | Feature gallery/cards. |
| 18 | Connectivity | y≈21668, h≈1081 | Feature gallery/cards and support links. |
| 19 | Accessories `#accessories` | y≈22749, h≈1051 | Media-led content, no separate pinned stage verified. |
| 20 | Buying incentives | y≈23800, h≈956 | Card/gallery content; a separate responsive alternate is also in markup. |
| 21 | Compare / keep exploring | y≈24756, h≈2423 | Long comparison and product-selection area; sticky all-access-pass elements may appear according to their own state. |
| 22 | Environment | y≈27178, h≈506 | Standard content flow. |
| 23 | Values | y≈27684, h≈588 | Standard content flow. |
| 24 | iPhone index and footer | begins around y≈28272 | Navigation/footer content; no unique scroll-scrub scene identified. |

### Measured sticky behavior

On desktop, the camera story's `.sticky-container` had computed `position: sticky` and `top: 0px`. At scrollY ≈ 4400 its viewport top was about 400px; at 4800–5600 it was 0px; at 6000 it had begun leaving (about −121px); later it continued offscreen. This is the expected sticky constraint: pinned within the taller containing story, then released at its end. These values are samples, not a contractual pixel-perfect start/end.

The same desktop DOM contained other sticky elements (`.all-access-pass.aap-media-card-gallery` and `#aap-contrast`); their presence depends on activation state. The camera `.sticky-container` was the one whose top progression was directly sampled.

### Scroll reversal

The entire document was traversed forward and backward at both viewports. Sticky geometry followed the reverse scroll direction naturally. The `VideoScrub` source connects group progress back to media time; however, media loading prevented reliable direct measurement of frame reversal in this session. The source strongly implies that moving progress backward assigns an earlier `currentTime`.

## 5. DOM architecture

Relevant observed structures and hooks:

```text
main#main
├── section.section-media-hero
│   └── inline-media component
│       └── video#media-hero-video (data-inline-media; preload=none)
├── section#highlights.section-highlights
│   └── gallery/card items (video/image media)
├── section#design.section-product-viewer
│   └── product-viewer / accessible controls / visual fallback
├── section#cameras.section-pro-camera[data-anim-scroll-group="Pro Camera"]
│   ├── .subsection.subsection-system
│   │   └── [data-component-list~="TextOverMedia"]
│   │       └── .scroll-container.actually-sticky
│   │           └── .sticky-container
│   └── .video-scrub-container
│       ├── .video-scrub-fallback-container
│       └── video#pro-camera-video-scrub
├── section#pro-video
├── section#battery
│   └── video#battery-life[data-video-progress-kf]
└── family / accessories / comparison / environment sections
```

The source HTML contains section-level `data-anim-scroll-group` hooks, card-gallery components and data attributes consumed by the JavaScript. The key scrub video has:

- `data-video-load-kf`: load keyframe, anchored to `.section-pro-camera`.
- `data-video-progress-kf`: start at `a0t - 100vh`, end at `a0b - 100vh`, mapped to `[0.01, 1]`, anchored to `.section-pro-camera .scroll-container`.
- `data-video-breakpoint-substitution-map`: responsive video size selection.
- `playsinline`, `muted`, `aria-hidden="true"` for the decorative clip.

The video has no conventional `src` initially; the JavaScript chooses a breakpoint- and browser-specific asset only when its load keyframe is reached. This avoids eagerly downloading every large clip.

Measured media counts varied slightly with DOM state. At desktop inspection, there were 13 video elements, 0 canvas elements, approximately 192 `<picture>` elements and 194 `<img>` elements. These are counts at one runtime snapshot, not permanent content totals.

## 6. CSS reverse engineering

### Directly inspected computed styles / rules

- Camera `.sticky-container`: computed `position: sticky`, `top: 0px`, height around 901px on desktop.
- Camera parent `.scroll-container.actually-sticky`: public CSS in the enhanced state assigns a height from custom properties and makes its child sticky at the local navigation offset: `position: sticky; top: var(--r-localnav-height)`.
- `.section-product-story .hardware-container .video-scrub-container`: public CSS sets a positioned, full-size media stage.
- `html.no-enhanced .section-product-story .hardware-container .video-scrub-container`: public CSS hides the enhanced scrub player; fallback imagery is separately present.
- Media cards use clipping (`overflow: clip`/`hidden`) to mask the media stage. The camera story container itself also clips overflow.
- The battery/performance stories use section-specific layout and custom properties, with media positions controlled by the product stylesheet.
- Global page root classes changed with the responsive/capability state: desktop showed `enhanced`, `inline-media`; 390px showed `small-breakpoint`, `no-enhanced`, `no-inline-media`.

### CSS capabilities and what not to assume

The delivered stylesheet contains sticky rules, responsive media queries, transition/animation declarations and reduced-motion overrides. The inspected page's scroll keyframes are configured in JavaScript data attributes and consumed by a custom timeline engine. This is **not evidence** that Apple uses native CSS `animation-timeline`, `scroll-timeline`, or `view-timeline` for these specific stories. Those browser APIs are useful alternatives but must not be retroactively attributed to Apple.

No persistent `will-change` was established for every animated element. Apple's use of compositing, clipping and video decoding is browser-managed; avoid claiming all layers are GPU-promoted without rendering-layer inspection.

Reduced motion: the stylesheet includes `@media(prefers-reduced-motion)` overrides for certain decorative animations. At 768px, emulating reduced motion made the media query match and zero main sections reported an active CSS animation. The document retained its initial `no-reduced-motion` root class after emulation; therefore that class alone is not reliable proof of runtime preference changes. The mobile fallback is additionally capability-based (`no-enhanced`), which is distinct from a reduced-motion preference.

## 7. JavaScript reverse engineering

### Public files inspected

- `https://www.apple.com/v/iphone-18-pro/e/built/scripts/overview/head.built.js`
- `https://www.apple.com/v/iphone-18-pro/e/built/scripts/overview/main.built.js`
- `https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css`

The 691,988-character `main.built.js` bundle is minified and has no readable module source map available to this browser (the `.map` request returned 403). It contains a custom animation/timeline system with scroll groups, keyframes, a RAF emitter and a `VideoScrub` component. It also contains `IntersectionObserver`, `ResizeObserver` and a product-viewer WebGL module. Their presence in a shared bundle does not mean every one drives every scroll effect.

### Video scrub behavior confirmed from public bundle structure

The `VideoScrub` component:

1. Reads the video base path, viewport substitution map and load/progress keyframe JSON from data attributes.
2. Creates an animation scroll group for its media container.
3. Adds a discrete load keyframe; entering it requests the video stream.
4. Adds one or more progress keyframes to the group.
5. Converts normalized progress `p` into media time approximately as `floorToTwoDecimals(duration × p)`.
6. Selects a source based on browser and viewport: the inspected bundle selects WebM for non-Safari and MP4/MOV for Safari, with breakpoint/DPR variants.
7. Registers cleanup/unload and error handling paths.

This is a paraphrase of public behavior, not copied Apple implementation text. Because the media was not reliably available, only the configured pathway—not the actual decoded frame at each scroll position—was verified.

### Other runtime evidence

- The bundle includes RAF scheduling and scroll-group update code. It reads timeline/position data and batches DOM work; the scroll configuration is not a naïve animation that runs only once on entry.
- `IntersectionObserver` appears in viewport-related modules; it is consistent with deferred media and visibility management.
- `ResizeObserver` appears in responsive controls/components.
- The product viewer code references a `.product-viewer-canvas` and WebGL. The inspected runtime did not expose a `<canvas>` element, so no canvas animation was classified as observed.
- A source-map fetch was denied, and Apple's server-side source is not accessible. Do not infer more from minified identifiers than the corroborating DOM/runtime evidence supports.

## 8. Scroll mathematics

Let:

- `s` = current vertical scroll offset,
- `s0` = scroll offset at which the animation starts,
- `s1` = scroll offset at which it ends,
- `p` = normalized progress.

Normalize and clamp:

```text
p = clamp((s - s0) / (s1 - s0), 0, 1)
```

For anchor-based starts, if an element's document-space top is `a0t`, its bottom is `a0b`, and viewport height is `vh`, a keyframe like `a0t - 100vh` means the trigger is positioned relative to that anchor, not simply “the section became visible.” The inspected camera config uses start `a0t - 100vh`, end `a0b - 100vh`, progress `[0.01, 1]`; the battery config uses a different bottom expression and a `.hardware-container` anchor.

Interpolate any property from `A` to `B`:

```text
value = A + (B - A) * p
```

For more natural acceleration, smoothstep is:

```text
e = p * p * (3 - 2 * p)
value = A + (B - A) * e
```

Smoothstep is an illustrative reconstruction; the exact easing applied to every Apple keyframe was not established. To map an input normalized range `[p0, p1]` into output `[v0, v1]`, first compute `q = clamp((p - p0)/(p1 - p0), 0, 1)`, then interpolate with `q`.

For a sequence of `N` frames, a simple frame index is `round(p * (N - 1))`. A video uses continuous time instead: `t = duration * p`, optionally quantized to avoid redundant seeks. A `p` decrease on reverse scroll naturally decreases the frame/time.

### Measured camera pin interval

At 1440 × 900, camera sticky top samples were approximately 400px at `scrollY=4400`, 0px at 4800–5600, and negative by 6000. This agrees with a sticky stage entering at the viewport top, remaining constrained by the section, then releasing. The exact CSS custom-property values for every breakpoint were not fully extracted.

## 9. Detailed code reconstructions

All examples below are **original illustrative code**. They demonstrate reproducible interaction patterns; they are not Apple's source. Use them selectively: the current portfolio deliberately keeps detail pages in normal flow.

### 9.1 Sticky scroll section

```html
<section class="story" aria-labelledby="story-title">
  <div class="story__stage">
    <h2 id="story-title">A visual story</h2>
    <img src="/images/story.webp" alt="Product detail">
  </div>
  <div class="story__steps">
    <p>First supporting point.</p>
    <p>Second supporting point.</p>
    <p>Final supporting point.</p>
  </div>
</section>
```

```css
.story {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.7fr);
  gap: 4vw;
}
.story__stage {
  position: sticky;
  top: var(--header-height, 1rem);
  align-self: start;
  height: min(80vh, 48rem);
  height: min(80svh, 48rem);
}
.story__stage img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
@media (max-width: 48rem), (prefers-reduced-motion: reduce) {
  .story { display: block; }
  .story__stage { position: static; min-height: 0; }
}
```

The containing section must be taller than the sticky stage or it will release immediately. Sticky ancestors must not introduce unintended scroll containers via `overflow`; check computed `overflow` all the way up the ancestor chain. Apple uses an explicit taller scroll container and sticky child in its enhanced story path.

### 9.2 Pinned visual storytelling with reversible scroll progress

This version keeps a stage pinned while discrete copy steps pass it. The controller maps the containing section's document interval to a reversible progress value.

```html
<section class="pinned-story" data-story>
  <div class="pinned-story__stage" aria-hidden="true">
    <img data-story-image src="/images/scene-one.webp" alt="">
  </div>
  <div class="pinned-story__steps">
    <article data-step data-image="/images/scene-one.webp"><h2>One</h2></article>
    <article data-step data-image="/images/scene-two.webp"><h2>Two</h2></article>
    <article data-step data-image="/images/scene-three.webp"><h2>Three</h2></article>
  </div>
</section>
```

```css
.pinned-story {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(18rem, 0.8fr);
  gap: 4vw;
}
.pinned-story__stage {
  grid-column: 1;
  grid-row: 1;
  position: sticky;
  top: var(--header-height);
  height: calc(100svh - var(--header-height));
  display: grid;
  place-items: center;
}
.pinned-story__stage img { max-width: 100%; max-height: 100%; object-fit: contain; }
.pinned-story__steps { grid-column: 2; grid-row: 1; }
.pinned-story [data-step] { min-height: 80svh; display: grid; align-content: center; }
@media (max-width: 48rem), (prefers-reduced-motion: reduce) {
  .pinned-story { display: block; }
  .pinned-story__stage { position: static; height: auto; }
  .pinned-story [data-step] { min-height: 0; padding-block: 2rem; }
}
```

Apple confirms the pattern in product stories. It is not automatically suitable for a portfolio: pinned stages can cover content and complicate reading. Do not add it to every page merely for visual similarity.

### 9.3 Scroll-controlled image scaling

```css
.story-image {
  transform: scale(var(--image-scale, 1));
  transform-origin: center;
}
```

```js
function setImageProgress(image, progress) {
  const p = Math.max(0, Math.min(1, progress));
  const eased = p * p * (3 - 2 * p);
  const scale = 1.06 + (1 - 1.06) * eased;
  image.style.setProperty('--image-scale', String(scale));
}
```

Use an overflow-clipping frame only when the design calls for cropping; otherwise scaling down/up can expose edges. A compositor-friendly `scale` or `transform` is preferable to changing layout dimensions during scroll.

### 9.4 Text fade and translation

```css
.story-copy {
  opacity: var(--copy-opacity, 1);
  transform: translateY(var(--copy-y, 0px));
}
```

```js
function setCopyProgress(element, progress) {
  const p = Math.max(0, Math.min(1, progress));
  const eased = p * p * (3 - 2 * p);
  element.style.setProperty('--copy-opacity', String(0.65 + 0.35 * eased));
  element.style.setProperty('--copy-y', `${(1 - eased) * 24}px`);
}
```

Always leave readable content in the DOM and visible if JavaScript does not run. Avoid long delays that hold text at low opacity and avoid animating focused controls.

### 9.5 Scroll-scrubbed image sequence

```js
function frameForProgress(progress, frameCount) {
  const p = Math.max(0, Math.min(1, progress));
  return Math.round(p * (frameCount - 1));
}
```

If using a sequence, preload a small nearby window rather than decoding every full-resolution frame. Keep an accessible static poster/fallback and provide a reduced-motion path. The page's camera video is a video-scrub path, not a verified image-sequence implementation.

### 9.6 Canvas frame rendering (alternative, not observed on page)

```js
function drawFrame(ctx, image, canvas, dpr = devicePixelRatio || 1) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const scale = Math.min(width / image.width, height / image.height);
  const x = (width - image.width * scale) / 2;
  const y = (height - image.height * scale) / 2;
  ctx.drawImage(image, x, y, image.width * scale, image.height * scale);
}
```

This provides explicit frame control but has memory, decode, and accessibility costs. It is a reconstruction option only; the inspected DOM had no canvas.

### 9.7 Scroll-linked video

```js
function makeVideoScrubber({ video, section, startOffset = 1, endOffset = 0 }) {
  let frame = 0;
  let destroyed = false;

  const clamp = value => Math.max(0, Math.min(1, value));
  const update = () => {
    frame = 0;
    if (destroyed || !Number.isFinite(video.duration)) return;
    const rect = section.getBoundingClientRect();
    const start = rect.top + scrollY - innerHeight * startOffset;
    const end = rect.bottom + scrollY - innerHeight * endOffset;
    const progress = clamp((scrollY - start) / Math.max(1, end - start));
    const time = Math.floor(video.duration * progress * 100) / 100;
    if (Math.abs(video.currentTime - time) > 0.04) video.currentTime = time;
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  video.addEventListener('loadedmetadata', schedule);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  schedule();
  return () => {
    destroyed = true;
    if (frame) cancelAnimationFrame(frame);
    video.removeEventListener('loadedmetadata', schedule);
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
  };
}
```

For production, load the source near the story, handle `seeked`/decode timing carefully, test Safari/mobile behavior, and ensure the poster remains meaningful. The exact anchor expressions must be calibrated to actual section geometry. The sample intentionally does not auto-play sound.

### 9.8 Responsive animation controller

```js
function installResponsiveStory(root) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  let frame = 0;
  const elements = [...root.querySelectorAll('[data-story-item]')];

  function cleanup() {
    observer?.disconnect();
    observer = undefined;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    elements.forEach(el => {
      el.style.removeProperty('--progress');
      el.classList.remove('is-active');
    });
  }
  function configure() {
    cleanup();
    if (motion.matches || innerWidth < 760) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) =>
        target.classList.toggle('is-active', isIntersecting));
    }, { rootMargin: '100px 0px' });
    elements.forEach(el => observer.observe(el));
  }
  motion.addEventListener('change', configure);
  addEventListener('resize', configure);
  configure();
  return () => {
    motion.removeEventListener('change', configure);
    removeEventListener('resize', configure);
    cleanup();
  };
}
```

Feature detection, cleanup, and a static mobile/reduced-motion path are essential. Apple's responsive page uses alternate section variants and capability classes, not simply one identical desktop scene scaled down.

### 9.9 Reversible scroll animation

```js
function progressBetween(scroll, start, end) {
  const span = Math.max(1, end - start);
  return Math.max(0, Math.min(1, (scroll - start) / span));
}

function lerp(from, to, p) {
  return from + (to - from) * p;
}

function render(element, scroll, start, end) {
  const p = progressBetween(scroll, start, end);
  const eased = p * p * (3 - 2 * p);
  element.style.opacity = String(lerp(0.7, 1, eased));
  element.style.translate = `0 ${lerp(28, 0, eased)}px`;
}
```

There is no direction-specific branch: the same current scroll position always maps to the same progress and style. Scrolling backward therefore reverses the animation.

### 9.10 Efficient requestAnimationFrame loop

```js
function installScrollRenderer(render) {
  let frame = 0;
  let disposed = false;
  const schedule = () => {
    if (!frame) {
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!disposed) render();
      });
    }
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  schedule();
  return () => {
    disposed = true;
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
    if (frame) cancelAnimationFrame(frame);
  };
}
```

Measure geometry first, then write CSS properties in a separate phase or one RAF callback. Avoid interleaving layout reads and writes for each element. Use `IntersectionObserver` to bound the active set.

## 10. Desktop vs mobile

| Observation | 1440 × 900 | 390 × 844 |
|---|---|---|
| Root capability classes | `desktop enhanced inline-media` | `small-breakpoint no-enhanced no-inline-media` |
| Document height at measured sweep | ≈31,193px | ≈28,265px |
| Visible `main section` entries | 19 (with zero-height alternate variants in markup) | 19 (same broad content, alternate layouts) |
| Horizontal document overflow | No | No |
| Camera sticky stage | 901px stage; pinned at viewport top during story interval | Approx. 401px stage observed; no enhanced video stage |
| Scroll-scrub video | Configuration and component path available; loaded frame progression not reliably measurable | CSS hides enhanced scrub stage; fallback remains |
| Galleries | Accessible previous/next controls observed | Responsive gallery/card layout; exact touch physics not tested on a device |

Apple serves responsive variants and media breakpoints. The bundle's video loader maps viewport breakpoint names to asset variants and considers device pixel ratio. The page is intentionally not just desktop CSS shrunk to phone width.

## 11. Performance engineering

### Directly evidenced

- `preload="none"` and delayed `data-*` media URLs avoid eager network transfer.
- A discrete load keyframe requests a video only when the scroll story approaches its playback interval.
- A scroll group batches progress updates through a RAF-oriented timeline engine.
- Media source selection accounts for browser/viewport; `VideoScrub` source logic chooses format and breakpoint variants.
- A CSS static-frame fallback is provided when enhanced media is unavailable.
- Clipping and sticky compositing boundaries are used in the story layout.
- IntersectionObserver and ResizeObserver appear in the shared delivered bundle.

### Engineering implications / recommendations, not claims about exact internals

- Decode only the active image/video and a small lookahead set; full-resolution frame sequences can consume hundreds of megabytes.
- RAF-throttle scroll work; read all geometry before writing styles. Use `transform`, `opacity`, and `scale` where possible.
- Do not add `will-change` to every element; it can increase memory and layer count.
- Keep media dimensions/reserved aspect ratios stable to reduce layout shift.
- Consider native CSS scroll timelines for simple transforms when cross-browser support is adequate, but use feature detection and a tested JS fallback.
- Test thermal/battery behavior on real phones; continuous video seeking is materially more expensive than a small opacity/transform transition.
- Avoid seeking every scroll event if the target time barely changed; quantize or coalesce requests.

## 12. Accessibility

- The galleries expose accessible names and previous/next buttons (e.g. “Next item, Camera System gallery”).
- A decorative scrub video is muted, plays inline, and marked `aria-hidden`; surrounding headings and copy provide the content. Keep equivalent meaningful text/fallback content.
- Page controls for product/color selection are exposed as buttons in the accessibility tree.
- A `prefers-reduced-motion` CSS branch exists. The exact extent of scroll-scrub disabling could not be exhaustively verified, so it should not be assumed every video animation is disabled under reduced motion.
- For independently built effects, honor reduced motion by disabling pinning/scrubbing and exposing static meaningful imagery. Keep focus targets stable; pause or remove transforms while an interactive element is focused.
- Native document flow, visible controls, and a semantic static alternative are more robust than inaccessible canvas-only content.

## 13. Evidence and references

### Apple page and delivered assets

- Product page: <https://www.apple.com/au/iphone-18-pro/>
- Overview JavaScript bundle: <https://www.apple.com/v/iphone-18-pro/e/built/scripts/overview/main.built.js>
- Overview CSS bundle: <https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css>
- Head JavaScript bundle: <https://www.apple.com/v/iphone-18-pro/e/built/scripts/overview/head.built.js>
- Observed DOM selectors/configuration: `#cameras`, `.section-pro-camera`, `[data-anim-scroll-group="Pro Camera"]`, `.scroll-container.actually-sticky`, `.sticky-container`, `#pro-camera-video-scrub`, `#battery-life`, `.video-scrub-container`, `.video-scrub-fallback-container`.
- Key measured camera config: progress start `a0t - 100vh`, end `a0b - 100vh`, output `[0.01, 1]`, anchor `.section-pro-camera .scroll-container`.
- Key measured sticky values: at 1440 × 900, sampled `.sticky-container` top≈400px at scrollY 4400, 0px at 4800–5600, negative after 6000.
- Source map request: `main.built.js.map` returned 403 in this environment.

### General platform references

- MDN: <https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline>
- MDN scroll-driven animations guide: <https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations>
- MDN Intersection Observer: <https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API>
- MDN `requestAnimationFrame`: <https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame>
- MDN `HTMLMediaElement.currentTime`: <https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/currentTime>
- MDN reduced motion: <https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion>

## 14. Unknowns and limitations

1. The source map and Apple's original unminified source were unavailable; the report relies on public production assets and runtime evidence.
2. Browser media requests were aborted/failed at times. The Pro camera `currentTime` could not be measured across scroll samples, so scrubbing is strongly established by markup and bundle behavior, not by a verified visual frame sequence.
3. No canvas existed in the sampled DOM. The product bundle includes a WebGL viewer path, but no scroll-driven canvas effect is confirmed.
4. The exact easing curve for Apple's internal keyframe interpolation, all animation start/end positions, and full animation durations were not recovered. Only the data-attribute keyframe expressions and sampled sticky positions are reported as measurements.
5. Desktop and 390px mobile were fully swept; 768px was spot-checked only. 320px, 430px, physical iOS Safari, VoiceOver, and reduced-motion behavior across every media scene remain to be tested.
6. Network-side optimizations, CDN behavior, private server logic and proprietary authoring files are not visible from this inspection.

## 15. Final technical conclusions

The page coordinates content with a custom scroll group/timeline system, not a single CSS-only effect. The strongest verified pattern is a sticky media stage whose containing section supplies scroll distance. Camera and battery video elements declare anchor-relative keyframes; the public `VideoScrub` controller turns their normalized progress into media time and loads suitable media only when needed. Galleries and feature selectors provide discrete, accessible navigation alongside the continuous scroll story. Responsive/capability classes switch to static media on the tested mobile fallback.

For this portfolio, the safe reusable concepts are deterministic scroll progress, RAF batching, reversible interpolation, subtle visual scaling, deferred observer activation, reduced-motion handling, and a static fallback. The implementation uses these patterns across the shared React shell so all nine `.html` routes receive the same behavior. It does not imitate Apple's product assets, WebGL viewer, or full-screen pinned stories; detail pages continue to scroll normally and the existing content/navigation remains intact.
