---
name: Reflexology & Spa Landing Page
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
  gold-400: "#c9a54a"
  gold-300: "#dbc07c"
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

# Design System: Reflexology & Spa Landing Page

## Overview

**Creative North Star: "The Hammam Wayfinding System"**

The page is built as a walk through a premium hammam (Islamic bathhouse) rather than a hotel-brochure spa template. It opens at a dusk-lit stone entrance (hero), moves into a sunlit stone courtyard for the practical business of the page (treatments, trust, pricing), and returns to dusk to close (the reserve call-to-action and footer directory). The type and label system borrows from architectural signage — carved display lettering for headlines, tracked small-caps "plaques" for wayfinding labels — rather than a marketing eyebrow-and-kicker vocabulary. The world was refined from an earlier onsen (Japanese bathhouse) framing to the hammam tradition specifically because the site serves a Muslimah audience: hammam culture supplies an authentic, non-appropriative source for the geometric star-tile (zellige) linework now used as the page's signature material, engraved in gold on stone.

This was an explicit rejection of the category default for spa/wellness landing pages: cream backgrounds, sage accents, an italic serif display face, and stock photography of stones and candles. Nothing on this page uses that palette. Real photography now appears in three places — the hero background, the Treatments cards, and the Why Guests Love Us panel — but stays true to the modesty principle in spirit even where it isn't abstract: the hero photo is a fully modest hijab-wearing guest (face/hands only), and the Treatments/Why-Guests photos are an explicit, scoped exception the user opted into (see PRODUCT.md). Everything else — the journey markers, mosaic tiles, membership cards, reserve CTA — stays authored abstract composition (gradient + blur "steam and stone" art, plus the hammam-star pattern), the default for any future section unless the user again explicitly chooses real photography.

**Key Characteristics:**
- Warm charcoal-stone dusk sections alternate with warm stone-plaster daylight sections; this alternation is structural, not decorative.
- One ember/terracotta accent color, carried at real page-scale weight (full buttons, glows, borders), never a scattered decoration. Gold exists alongside it strictly as an engraving material (see Colors → Named Rules), not a second accent.
- Carved-signage type system: Marcellus display serif + Barlow tracked-caps labels.
- All icons are hand-authored line SVGs (1.5 stroke, round caps) — no emoji, no generic icon-library aesthetic.
- Motion is a small, coherent family, every member extending an idea the world already established — never an unrelated flourish. See Motion System below.
- A hand-authored eight-point star tessellation (`GeometricPattern`), classic to hammam and zellige tilework, appears as a low-opacity gold engraving wherever the world wants a material flourish (hero backdrop, mosaic tiles, footer divider) — never as an unrelated decorative texture.
- The site is two pages — the homepage and `/reserve`, a real booking form — sharing one header/footer/type/color system so navigating between them never feels like leaving the world.

## Motion System

Five authored moments, each tied to a material or narrative idea already in this system, all opt-out via `prefers-reduced-motion` and all degrading to a fully-visible/inert default rather than breaking:

- **Stepped reveal** (`.reveal`): CSS scroll-timeline entrance as sections pass, "as if passing a station." Always visible by default; the animation is a `@supports`-gated enhancement, never the only path to visibility.
- **Steam wisps** (`.steam-wisp`): rising blurred vapor behind the hero's stone cairn — the bathhouse breathing.
- **Rising embers** (`.ember-particle`): small glowing points drifting up from the same cairn, the literal embers the "ember" accent is named for made physical.
- **Cursor glow** (`.glow-btn`, driven by `CursorGlow.tsx`): a soft highlight that follows the pointer across a primary button, like catching warm light. One global pointermove listener (mounted once in the root layout) updates local `--mx`/`--my` on whichever `.glow-btn` is hovered; inert without JS or under reduced motion.
- **Scroll progress** (`.scroll-progress`): a thin ember line at the very top of the viewport tracking read progress via a pure CSS `scroll()` timeline. Unsupported browsers simply never render a visible bar — a graceful absence, not a broken one, since it carries no content.
- **Gold shimmer** (`.pattern-shimmer`): a moving highlight band swept across a `GeometricPattern` sibling, as if light is catching the engraved gold inlay. A plain sibling element (not an SVG pseudo-element) so it composites reliably over the pattern's own independent low opacity.

### Named Rules
**The Extend, Don't Add Rule.** A new motion effect must trace to an idea already in DESIGN.md (steam, embers, engraved gold catching light, the stepped journey) or it doesn't belong — this page does not accumulate generic "special effects" for their own sake.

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
**The One Accent Rule.** Ember is the only saturated *fill* color on the page. Every other color is a stone/plaster neutral. If a new element wants to stand out, it earns ember or it earns scale/weight — never a second accent hue.

**The Gold-Is-a-Material Rule.** Gold (`gold-400` / `gold-300`) exists only as thin engraved linework — the hammam-star pattern, the footer divider glyph — always at low opacity (0.07–0.5), never as a fill, a button, or body text color. It reads as an inlay in the stone, not a competing brand color.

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

**Known gap:** small UI text (labels, captions, sub-detail lines) uses a hand-tuned range roughly between `0.6rem` and `1.15rem` rather than a strict discrete ramp — each value was chosen per-context (button padding fit, plaque legibility, card hierarchy) rather than snapped to fixed steps. New work should reuse an existing value from a sibling component before introducing a new one; a future pass to consolidate this into a real token scale is legitimate but out of scope for a landing-page build of this size.

## Layout

Single-column scrolling page, `max-w-6xl` content container, generous section padding (`py-24`–`py-32`, `py-20`–`py-28` in the hero). Mobile-first: the hero is full-bleed (art fills the section, text overlays on a directional scrim) at every breakpoint, promoting from a tighter `min-h-[88vh]` to `92vh` at `sm`+. The mosaic navigation section is an asymmetric bento grid (one tall tile, two stacked, one full-width banner) at `sm`+, collapsing to plain equal-height stacked tiles on mobile — an intentional asymmetry, not a uniform grid, echoing the spa-industry bento-tile convention without literal photography. The treatments grid promotes its first card to a horizontal (image-left, content-right) layout at `sm` and above, demoting to a plain stacked card below it. The membership tier grid elevates its featured (Platinum) card in scale and color at `sm`+; all three tiers are equal-width stacked cards on mobile. The footer centers a single info column (wordmark → divider glyph → hours → location/WhatsApp → circular social icons → quick-link nav → copyright) rather than a multi-column directory grid.

**Cross-page navigation convention.** Because the site is two pages, every in-page anchor link is written as an absolute path (`/#treatments`, `/#packages`, `/#why`, `/#visit`) rather than a bare hash (`#treatments`) — a bare hash only resolves against the *current* page's ids, so it silently breaks when clicked from `/reserve`. `/reserve` itself is a plain absolute path. Booking-intent CTAs go to `/reserve`, optionally with `?treatment=<slug>` or `?package=<tier>` to prefill the form.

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
- **Treatment cards:** `2.5rem`-radius (via `rounded-3xl`), `plaster-line`-bordered, plaster-50 background; the media panel sits flush at the top/left edge (no internal padding), content padded `1.75rem`. Shadow only on hover. Media is now real photography (`next/image`, `object-cover`, blur placeholder) with a small circular icon badge (bottom-left, `plaster-50/90` + backdrop-blur) preserving the icon-language thread the abstract-art version carried — the icon is load-bearing for the design system's identity, the photo underneath it is swappable. The featured (horizontal) card's media panel takes `sm:h-full` to match its CSS-grid row; the two stacked cards keep a fixed `aspect-[4/3]` at every breakpoint instead, since they have no grid context to inherit a height from — applying `h-full` there collapses the panel to zero height (all its children are `absolute`/`fill`, so it has no intrinsic content to size by). Any future all-`absolute`-children media panel outside a grid needs the same fixed-aspect treatment, not `h-full`.
- **Membership cards:** same radius family, but the featured tier inverts to a stone-950/plaster-50 dark card with a permanent shadow and an ember-bordered "Best Value" plaque — the one card on the page allowed to look categorically different from its siblings.

### Navigation
Sticky header, stone-950/90 background with backdrop-blur (functional — keeps content legible as sections scroll underneath — not decorative glass). Plaque-style tracked-cap links; wordmark uses the same plaque label style plus a smaller uppercase subtitle. Wordmark links to `/`; an explicit Home link (small house icon + "Home" label) leads the nav row, since the site is now two pages and a text-only logo-as-home convention isn't enough on its own. Same header renders on both pages — no page-specific variant.

**Mobile menu.** Below `md`, the inline nav row is replaced by a circular hamburger button (44×44px, `.glow-btn`, icon swaps `IconMenu`/`IconClose`) next to the persistent Reserve button. Tapping it reveals the same four nav items as a full-width panel directly under the header, stone-950 background continuing the header's own surface (not a separate sheet/overlay/modal — it's the header extending). Animated with a CSS grid-template-rows trick (`grid-rows-[0fr]` → `[1fr]`, content wrapped in `overflow-hidden`) rather than JS height measurement — smooth without a layout-thrashing height calculation. Every link closes the menu on click (`onClick={() => setOpen(false)}`), including the wordmark. Not gated behind `prefers-reduced-motion`: this is a short, functional state transition (opening a menu), not an ambient/decorative effect like the ember particles or shimmer, so the same reduced-motion exemption used for hover/press transitions elsewhere applies here too.

### Wayfinding Rail (signature component)
Replaces the conventional "four equal icon-plus-heading cards" feature-row pattern. Four station markers (circular icon badges) sit along a thin horizontal connecting line, alternating a slight vertical offset in pairs to avoid a rigid, uniform grid — visually a route map, not a card grid.

### Icons
All hand-authored SVG, 24×24 viewBox, 1.5 stroke width, round caps/joins, `currentColor` stroke, no fills. No emoji, no third-party icon library. Kept intentionally simple/graphic to match the line-signage type system.

### Hammam Star Pattern (signature component)
`GeometricPattern` tiles an eight-point star from two overlapping squares (one rotated 45°) — the classic hammam/zellige tessellation construction. Rendered in `gold-400`/`gold-300` at low opacity (0.07 on dusk grounds, 0.09 on mosaic tiles). Requires enough area to show at least one full tile repeat (≥ ~150px) — using it as a thin one-line-tall strip crops the tessellation into unrecognizable fragments; use the simple line–diamond–line ornament glyph (see footer) for thin dividers instead.

### Mosaic Navigation (signature component)
Bento-grid of four tiles (Our Treatments, Membership Packages, Why Guests Love Us, Reserve Your Visit), linking to the corresponding in-page section or `/reserve`. Functions as both a visual centerpiece (spabelles-style category tiles) and a real site map — every tile label and sub-label is a direct quote or close paraphrase of that section's own copy, never a new claim. Each tile is now real photography (`next/image`, `fill`, `object-cover`) rather than an abstract gradient, with the hammam-star pattern, its gold shimmer, and a bottom-anchored dark scrim (strengthened to `0.72`/`0.15` opacity, up from the gradient-only version's `0.65`/`0.1`, since real photos carry more visual noise than a flat gradient and need a firmer scrim for text contrast) layered on top in the same order established by the hero. The "Why Guests Love Us" tile reuses the `spa-ambience` photo already used in that section's own panel, since no distinct fifth photo was supplied for it.

### Instagram + Newsletter Row
Two-column section: four square gradient swatches standing in for an Instagram grid (linking out to the placeholder handle) beside an email-capture form. The form is styled and functions as a real control (required email input, submit button) but — like every booking CTA on this page — has no backend; submitting is a UI affordance, not a working subscription.

### Reserve Form (signature component, `/reserve`)
A real, working form — not a UI affordance like the newsletter row. Two-column field grid on `sm`+ (name, phone, treatment, package, date, time, full-width notes), same field language as everywhere else (`rounded-2xl`, `stone-800/20` border, `ember-500` focus). Treatment and package `<select>`s can be pre-filled from the URL (`?treatment=`/`?package=`) so every booking CTA site-wide lands here with context intact. On submit, builds a plain-text summary of the entered details and opens it as a `wa.me` deep link (`whatsappLink()` in `src/lib/contact.ts`) in a new tab — the guest confirms the booking with a human on WhatsApp rather than the form pretending to save to a database that doesn't exist. The helper line under the submit button states this plainly before and after submission.

## Do's and Don'ts

### Do:
- **Do** carry the ember accent at real weight (full button fills, glows, borders) — never as a small icon-tint accent only.
- **Do** alternate dusk (stone-950) and daylight (plaster) grounds section-by-section; it is the page's structural rhythm, not a one-off hero treatment.
- **Do** author new icons as 1.5-stroke line SVGs matching the existing set before reaching for an icon library or emoji.
- **Do** vary card/section sizing deliberately (featured treatment card, featured pricing tier) rather than defaulting to uniform grids.
- **Do** write in-page anchor links as absolute paths (`/#treatments`, not `#treatments`) — the site is two pages now, and a bare hash breaks when clicked from `/reserve`.
- **Do** trace any new motion effect to an idea already in the Motion System section before adding it (see The Extend, Don't Add Rule).
- **Do** static-import real photos from `src/image/` (`next/image` + `placeholder="blur"`) rather than dropping them in `public/` — automatic optimization, sizing, and blur placeholder generation come for free. Pair every photo with its treatment's line-icon badge so the icon system stays the throughline even where photography replaces abstract art.
- **Do** give every tap target at least 40px in its smaller dimension, verified against the real rendered box (`getBoundingClientRect`), not assumed from padding values. Any short text-only link (wordmark, footer quick-links) needs the negative-margin-plus-padding trick (`-my-3 py-3` or similar) so the enlarged hit area doesn't visually change spacing between neighbors — audited and fixed for the wordmark, footer nav, and treatment "Book Now" links; check new small links the same way.

### Don't:
- **Don't** introduce a second accent *fill* hue. Ember is the only saturated fill color on the page; gold is a low-opacity linework material only (see the Gold-Is-a-Material Rule).
- **Don't** add a stacked eyebrow-above-heading kicker anywhere; use the plaque-tag pattern instead if a small label is genuinely needed.
- **Don't** default to a hidden/opacity-0 element for any content that should be visible without JavaScript or scroll-timeline support — see the `.reveal` utility in `globals.css`, which is visible-by-default and animates only as a `@supports`-gated enhancement.
- **Don't** use cream/sage or an italic serif+cream-paper pairing — that combination is the category default this system was built to avoid.
- **Don't** default to real or stock photography of people, skin, or bodies for *new* work — the no-photography, authored-abstract-art convention is the deliberate modesty default for this audience. Treatments and Why Guests Love Us are a scoped, explicit exception the user opted into after being shown the skin-exposure tradeoff (see PRODUCT.md Principle 6); don't extend that exception to other sections without the same explicit check-in.
- **Don't** tile `GeometricPattern` into an area too thin to show a full repeat (see Hammam Star Pattern above) — it will render as broken fragments instead of a star motif.
