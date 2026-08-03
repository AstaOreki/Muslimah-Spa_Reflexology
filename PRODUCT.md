# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript), Tailwind CSS v4. Existing scaffold at project root.

## Users

Prospective spa guests browsing on mobile (reference flow is a mobile screen recording) and desktop, evaluating a luxury spa & reflexology business and deciding whether to book a treatment or membership package. Price-sensitive but seeking a premium/relaxing impression — pricing shown in RM (Malaysian Ringgit), implying a Malaysia-based local audience. The repository name ("Muslimah-Spa_Reflexology") and an explicit design request confirm the primary audience is Muslimah (Muslim women) — the visual language should read as modest and culturally appropriate (no imagery implying exposed skin/bodies) without the copy making unconfirmed claims (e.g., "women-only" or "halal-certified") that were never supplied as fact.

## Product Purpose

A single-page marketing/landing site for a luxury spa & reflexology business. Its job is to communicate the treatment offering, build trust, and drive two actions: booking an individual treatment ("Book Now") and purchasing/inquiring about a membership package ("Reserve Now" / "Book Appointment").

## Positioning

Positions the business as a premium, hygienic, professionally-staffed wellness destination (certified therapists, premium essential oils, private treatment rooms) rather than a budget/mass-market massage parlor — differentiated via membership packages (Silver/Gold/Platinum) offering session bundles or unlimited monthly access, plus concierge-style touches (complimentary herbal tea, online booking).

## Operating Context

Two-page site: the homepage (single scrolling landing page) and `/reserve`, a dedicated booking form page. Every booking-intent CTA across the homepage (Book Appointment, each treatment's Book Now, Choose Silver/Gold/Platinum, Reserve Now, the header's Reserve button, the mosaic's Reserve Your Visit tile) links to `/reserve`, optionally with `?treatment=` or `?package=` query params that pre-select the matching form field. Non-booking CTAs (View Packages, nav Treatments/Packages/Contact, footer quick links) use absolute-path anchors (`/#treatments` etc.) so they resolve correctly from either page. Contact/social links (Location, WhatsApp, Opening Hours, Instagram, Facebook) live in the footer, present on both pages. A bento-grid navigation mosaic (linking to Treatments/Packages/Why Us/Reserve) and an Instagram-strip + email-newsletter row were added as structural/navigational aids, referencing spabelles.com's layout conventions — neither adds new factual claims beyond what the original sections already state.

## Capabilities and Constraints

- Business name: undecided. Left as the literal placeholder "[Your Spa Name]" throughout the site (wordmark, page title, footer, social handles) rather than an invented brand name — user explicitly asked not to commit to a name yet. Find/replace "[Your Spa Name]" once a real name is chosen.
- Imagery: real stock photography now used for the three treatment cards and the "Why Guests Love Us" panel (`src/image/treatment-*.png`, `spa-ambience.png`) — user-supplied. This is a deliberate, explicit override of the modesty-by-construction default (Principle 6): the user was shown that the traditional-massage photo has notable bare-skin exposure (bare back/shoulders) and asked to use it anyway, after being offered the option to skip it or use the other three (which are feet/hands/product-focused and read as more modest). All remaining imagery (hero, mosaic tiles, journey markers) stays authored abstract art — the photography swap is scoped to Treatments and Why Guests Love Us only, not a wholesale reversal of the visual system.
- Contact details (location, WhatsApp number, opening hours, Instagram/Facebook handles): placeholders only, structured to be easily swapped for real data later. Centralized in `src/lib/contact.ts` (WhatsApp number/display + a `whatsappLink()` helper) rather than duplicated per component, since the number is now used for real functionality (footer link, WhatsApp icon, and the reserve form's submission mechanism), not just display text.
- No real pricing/session data beyond what the reference shows (Silver RM99/2 Sessions, Gold RM199/5 Sessions, Platinum RM399/Unlimited Monthly); treatments shown: Traditional Massage (60/90/120 minutes), Foot Reflexology (pressure point therapy), Aromatherapy Spa (essential oil relaxation).
- No booking/payment backend or database — genuinely out of scope for a client-only Next.js build with no server confirmed. The `/reserve` form is real and functional, but "booking" means: collect the guest's details client-side, then hand off to WhatsApp (`wa.me` deep link with a pre-filled message) for a human to confirm — the same honest, no-backend-required pattern already used for every other CTA on the site, just made concrete as an actual form instead of a scroll-to-footer affordance.
- Newsletter signup (spabelles-style): email input + "Sign Up" button is a UI affordance only, same no-backend category as booking — no actual email capture wired up.

## Brand Commitments

None confirmed yet (placeholder business). Invented name and voice may be revisited once a real client/brand is supplied.

## Evidence on Hand

Reference material: six mobile screenshots of a lo-fi/grayscale wireframe landing page ("Luxury Spa & Reflexology Landi...") showing section structure and copy: Hero (eyebrow "LUXURY WELLNESS", headline "Relax Your Body. Refresh Your Mind.", subcopy, "Book Appointment"/"View Packages" CTAs, hero image placeholder), feature icon row (Natural Oils, Professional Therapists, Private Rooms, 5-Star Experience), "Our Treatments" / "Choose Your Wellness Journey" with three treatment cards, "Why Guests Love Us" checklist (5 items), "Membership Packages" with three pricing tiers, dark "Ready to Relax?" CTA band with "Reserve Now", footer with Location/WhatsApp/Opening Hours/Instagram/Facebook. No real photography, testimonials, case studies, or press exist — none should be fabricated as if real.

Second reference (structural only): spabelles.com, a NYC nail/beauty spa site, used for its full-bleed photographic hero, asymmetric bento-grid category tiles, Instagram-strip + newsletter row, and centered footer with prominent hours. Its script/serif branding and color palette were not carried over; only the compositional/structural patterns were adapted.

Four user-supplied stock photos (professional spa photography): a traditional back massage, a foot reflexology treatment, an aromatherapy/oils setup, and a hot-stone foot treatment among orchids. Placed in `src/image/`, wired into the three Treatments cards (one each) and the Why Guests Love Us panel (the hot-stone photo). The massage photo shows bare-skin exposure; see Capabilities and Constraints for the explicit user decision to use it despite the modesty default.

A fifth user-supplied photo (`src/image/main.png`): a hijab-wearing woman in a spa robe, relaxed in a lounge chair with a garden view, holding tea — fully modest (face/hands only), genuinely on-brand for this audience rather than a scoped exception. Used as the hero's background photo, replacing the abstract gradient base layer only; every other hero effect (steam wisps, rising embers, stone cairn, grain, the hammam-star pattern, the gold shimmer, the legibility scrim) was kept exactly as authored, layered on top of the photo instead of the gradient.

Three more user-supplied photos, all modest (no skin exposure beyond face/hands/feet, consistent with the rest): `src/image/services.png` (a hijab-wearing therapist performing a foot treatment), `member.png` (five hijab-wearing guests socializing in a lounge — reads as a membership/community moment), and `reserve.png` (a reception-desk tablet literally showing a "RESERVE YOUR VISIT" booking screen, with tea and orchids). Wired into the Mosaic Navigation tiles: Our Treatments → `services`, Membership Packages → `member`, Reserve Your Visit → `reserve`. The Why Guests Love Us tile reuses `spa-ambience.png` (already used in that section's own panel) since no distinct photo was supplied for it. A fourth file, `src/image/treatment.png`, was supplied but saved as 0 bytes (empty/corrupted) — not used; flagged to the user to re-save if it was meant to be a distinct image.

## Product Principles

1. Structure and content fidelity to the reference wireframe (section order, copy, pricing) is preserved; visual treatment is fully reimagined into a premium, warm, editorial spa aesthetic (not literal grayscale/black-and-white wireframe styling).
2. Every price, package, and treatment claim must trace to the reference — no invented numbers or fabricated guest testimonials/reviews.
3. Placeholder imagery and contact info must read as intentional premium design, not broken/unfinished UI, and must be trivially identifiable/swappable for real assets later.
4. Mobile-first (the reference is a phone flow) with a fully considered desktop expansion, not just a stretched mobile layout.
5. Two primary conversions (book a single treatment, reserve a membership) stay equally prominent; the design should not bury one in favor of the other.
6. Modesty by construction, not by copy, as the *default*: imagery stays abstract/authored (no bodies, no skin) so the site reads as culturally appropriate for a Muslimah audience without the copy needing to assert claims (women-only staff, halal certification, etc.) that were never confirmed as fact. This default was explicitly overridden by the user for the Treatments/Why-Guests-Love-Us photography (see Capabilities and Constraints) — a deliberate, informed exception, not a reversal of the principle for future work. Any *new* imagery added later should default back to abstract/authored unless the user again explicitly opts into real photography with skin/body exposure.
7. Every "booking" affordance is honest about having no backend: rather than a form that silently does nothing on submit, `/reserve` hands off to a real, working channel (WhatsApp) with the guest's details pre-filled, so the control's promise ("book an appointment") and its actual behavior ("open WhatsApp to confirm with a human") match.
8. Motion is material, not decoration: every effect added (rising embers, cursor glow, scroll progress, gold shimmer) extends an idea already established in DESIGN.md (steam/embers from the cairn, light catching engraved gold) rather than introducing an unrelated flourish, and every one degrades to fully-visible/inert rather than broken when unsupported or reduced-motion is requested.

## Accessibility & Inclusion

No specific standard mandated by the user. Build to solid baseline practice: semantic landmarks, sufficient color contrast, visible focus states, alt text on decorative/placeholder imagery marked appropriately, and touch targets sized for mobile tap use given the mobile-first source material. Touch targets were explicitly audited (real `getBoundingClientRect` measurements at 320–414px viewport widths, not assumed from CSS) after the user asked for a mobile-compatibility pass — the header wordmark, treatment "Book Now" links, and footer quick-nav links were all under 40px and enlarged via padding without changing visual spacing. Verified no horizontal overflow on either page across that same width range.

A further gap found in that same pass: the header's nav row (Home/Treatments/Packages/Contact) was `md:flex`-only, so mobile visitors had no way to reach it besides scrolling or the wordmark — a real navigation dead end, not just a polish item. Fixed with a hamburger menu (44×44px button, `aria-expanded`/`aria-controls`/`aria-label` wired up) that reveals the same four links as a full-width panel under the header; confirmed all resulting tap targets are 44px+ and that the menu closes on link click on both pages.
