---
name: Amara Reflexology & Spa
description: A luxury spa landing page built as a bathhouse you walk through — dusk entrance, sunlit stone courtyard, dusk close.
colors:
  stone-950: "#16110d"
  stone-900: "#221a14"
  stone-800: "#34281f"
  stone-700: "#4a392c"
  stone-600: "#6b5442"
  ember-600: "#a8501f"
  ember-500: "#c1662e"
  ember-400: "#d9834b"
  ember-300: "#e8a878"
  ember-200: "#f2c9a3"
  plaster-50: "#eee8dc"
  plaster-100: "#e5ddcc"
  plaster-200: "#d7cbb2"
  plaster-line: "#cabb9c"
  ink: "#221a14"
  mist-dark: "#cabaa8"
  mist-light: "#6c5c49"
typography:
  display:
    fontFamily: "Marcellus, serif"
    fontSize: "clamp(2.75rem, 6vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow, sans-serif"
    fontSize: "0.65rem–0.75rem"
    fontWeight: 600
    letterSpacing: "0.22em"
rounded:
  sm: "9999px"
  md: "1.5rem"
  lg: "2.5rem"
spacing:
  section-y: "6rem–8rem"
  card-p: "1.75rem–2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ember-500}"
    textColor: "{colors.stone-950}"
    rounded: "{rounded.sm}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.ember-400}"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "14px 28px"
---

# Design System: Amara Reflexology & Spa

## Overview

**Creative North Star: "The Bathhouse Wayfinding System"**

The page is built as a walk through a premium onsen-style bathhouse rather than a hotel-brochure spa template. It opens at a dusk-lit stone entrance (hero), moves into a sunlit stone courtyard for the practical business of the page (treatments, trust, pricing), and returns to dusk to close (the reserve call-to-action and footer directory). The type and label system borrows from architectural signage — carved display lettering for headlines, tracked small-caps "plaques" for wayfinding labels — rather than a marketing eyebrow-and-kicker vocabulary.

This was an explicit rejection of the category default for spa/wellness landing pages: cream backgrounds, sage accents, an italic serif display face, and stock photography of stones and candles. Nothing on this page uses that palette; nothing uses stock photography (there is none — see Evidence on Hand in PRODUCT.md). All imagery is authored abstract composition (gradient + blur "steam and stone" art), clearly not attempting to pass as real photography, ready to be replaced with real photos later.

**Key Characteristics:**
- Warm charcoal-stone dusk sections alternate with warm stone-plaster daylight sections; this alternation is structural, not decorative.
- One ember/terracotta accent color, carried at real page-scale weight (full buttons, glows, borders), never a scattered decoration.
- Carved-signage type system: Marcellus display serif + Barlow tracked-caps labels.
- All icons are hand-authored line SVGs (1.5 stroke, round caps) — no emoji, no generic icon-library aesthetic.
- Motion is one authored device (a scroll-linked "stepped reveal," CSS-only, always-visible fallback) plus steam-rise ambient motion in the hero art.

## Colors

The palette is a Committed strategy: one saturated accent (ember) carried at real weight against two warm neutral grounds (dusk stone, daylight plaster) — never a cream base, never a scattered rainbow of icon-tile colors.

### Primary
- **Ember** (`#c1662e` / `ember-500`): the one accent. Primary buttons, hero headline's second line, plaque-tag borders/glow, CTA radial glow, featured-tier badge.

### Neutral
- **Stone Dusk** (`#16110d`–`#4a392c`, `stone-950`–`stone-700`): the "evening" ground — hero, header, reserve CTA band, footer. Also the stacked-stone art motif.
- **Plaster** (`#eee8dc`–`#d7cbb2`, `plaster-50`–`plaster-200`): the "daylight courtyard" ground — journey markers, treatments, trust, pricing sections. `plaster-100` is used for one section (Why Guests Love Us) purely to create rhythm between two plaster-50 neighbors.
- **Ink** (`#221a14`): body/heading text on plaster grounds.
- **Mist Dark** (`#cabaa8`) / **Mist Light** (`#6c5c49`): secondary text tinted from the stone hue (never plain gray) — dark-ground and light-ground variants respectively. Verified ≥4.5:1 contrast against their paired backgrounds.

### Named Rules
**The One Accent Rule.** Ember is the only saturated color on the page. Every other color is a stone/plaster neutral. If a new element wants to stand out, it earns ember or it earns scale/weight — never a second accent hue.

## Typography

**Display Font:** Marcellus (serif)
**Body Font:** Barlow (sans-serif)

**Character:** Marcellus reads as carved/monumental — chosen deliberately over the more common AI-default serif choices (Fraunces, Playfair, Cormorant, Lora) for its quieter, architectural quality, fitting the stone/signage world. Barlow carries both body copy and, at wide tracking + uppercase, the wayfinding-plaque label voice — one workhorse family doing two jobs cleanly.

### Hierarchy
- **Display** (400, `clamp(2.75rem, 6vw, 4.25rem)`, 1.05 line-height): section and hero headlines only. Tracking floor -0.01em (never below the -0.04em floor).
- **Body** (400, 1rem–1.05rem, 1.6 line-height): paragraph copy, measure kept under 60ch.
- **Label / Plaque** (600, 0.65rem–0.75rem, 0.22em tracking, uppercase, `.plaque` utility class): wayfinding labels, nav links, section eyebrows-that-aren't-eyebrows, footer directory labels.

### Named Rules
**The No Plain Kicker Rule.** No heading gets a stacked eyebrow line sitting directly above it. Where the brief called for one ("LUXURY WELLNESS"), it became a bordered signage plaque with an icon and a mounting bracket line into the headline — a different visual object, not a softened kicker.

## Layout

Single-column scrolling page, `max-w-6xl` content container, generous section padding (`py-24`–`py-32`, `py-20`–`py-28` in the hero). Mobile-first: hero and journey markers stack vertically under `lg`/`sm` breakpoints; the treatments grid promotes its first card to a horizontal (image-left, content-right) layout at `sm` and above, demoting to a plain stacked card below it — deliberate asymmetry, not a uniform 3-up grid. The membership tier grid elevates its featured (Platinum) card in scale and color at `sm`+; all three tiers are equal-width stacked cards on mobile. The footer directory is a `2-col → 5-col` grid; an odd trailing item spans both mobile columns so it centers instead of hanging off-center.

## Elevation & Depth

Hybrid: sections are flat at rest (no ambient shadows), and shadows appear only as a response to state — card hover, and the featured membership tier's permanent elevated shadow (its featured status is itself a "state").

### Shadow Vocabulary
- **Card hover** (`0 18px 40px -24px rgba(34,26,20,0.45)`): treatment cards on hover only.
- **Featured tier** (`0 24px 50px -24px rgba(34,26,20,0.55)`): the Platinum membership card, permanently — it is visually "raised" off the page.

### Named Rules
**The Flat-By-Default Rule.** Nothing casts a shadow at rest except the one permanently-featured pricing tier. Shadows are earned by interaction or by genuine hierarchy, never applied as default card styling.

## Shapes

Generous, soft rounding throughout — full pill radius (`9999px`) on every button, `1.5rem` on smaller panels, `2.5rem` on hero/feature art and large cards. No sharp corners anywhere; this softness is deliberate against the otherwise architectural/signage type language, keeping the world "stone worn smooth by water," not clinical.

## Components

### Buttons
- **Shape:** full pill (`9999px`).
- **Primary (`ember`):** ember-500 background, stone-950 text; hover lightens to ember-400, active darkens to ember-600 with a slight scale-down press (`0.98`).
- **Stone (`stone`):** stone-950 background, plaster-50 text — used for header/dark-context primary actions.
- **Outline (`outline-dark` / `outline-light`):** transparent, bordered, for secondary actions on light/dark grounds respectively.
- All variants share the same padding, radius, and transition timing — one button system, four color contexts.

### Cards
- **Treatment cards:** `2.5rem`-radius (via `rounded-3xl`), `plaster-line`-bordered, plaster-50 background; the abstract art panel sits flush at the top/left edge (no internal padding), content padded `1.75rem`. Shadow only on hover.
- **Membership cards:** same radius family, but the featured tier inverts to a stone-950/plaster-50 dark card with a permanent shadow and an ember-bordered "Best Value" plaque — the one card on the page allowed to look categorically different from its siblings.

### Navigation
Sticky header, stone-950/90 background with backdrop-blur (functional — keeps content legible as sections scroll underneath — not decorative glass). Plaque-style tracked-cap links; wordmark uses the same plaque label style plus a smaller uppercase subtitle.

### Wayfinding Rail (signature component)
Replaces the conventional "four equal icon-plus-heading cards" feature-row pattern. Four station markers (circular icon badges) sit along a thin horizontal connecting line, alternating a slight vertical offset in pairs to avoid a rigid, uniform grid — visually a route map, not a card grid.

### Icons
All hand-authored SVG, 24×24 viewBox, 1.5 stroke width, round caps/joins, `currentColor` stroke, no fills. No emoji, no third-party icon library. Kept intentionally simple/graphic to match the line-signage type system.

## Do's and Don'ts

### Do:
- **Do** carry the ember accent at real weight (full button fills, glows, borders) — never as a small icon-tint accent only.
- **Do** alternate dusk (stone-950) and daylight (plaster) grounds section-by-section; it is the page's structural rhythm, not a one-off hero treatment.
- **Do** author new icons as 1.5-stroke line SVGs matching the existing set before reaching for an icon library or emoji.
- **Do** vary card/section sizing deliberately (featured treatment card, featured pricing tier) rather than defaulting to uniform grids.

### Don't:
- **Don't** introduce a second accent hue. Ember is the only saturated color on the page.
- **Don't** add a stacked eyebrow-above-heading kicker anywhere; use the plaque-tag pattern instead if a small label is genuinely needed.
- **Don't** default to a hidden/opacity-0 element for any content that should be visible without JavaScript or scroll-timeline support — see the `.reveal` utility in `globals.css`, which is visible-by-default and animates only as a `@supports`-gated enhancement.
- **Don't** use cream/sage or an italic serif+cream-paper pairing — that combination is the category default this system was built to avoid.
