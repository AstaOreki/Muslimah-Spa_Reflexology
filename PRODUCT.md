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

Single scrolling landing page, no multi-page nav in the reference. Booking is represented by CTA buttons only (no functional booking backend in this build — CTAs are UI affordances, not wired to a real booking system, since none was specified). Contact/social links (Location, WhatsApp, Opening Hours, Instagram, Facebook) live in the footer. A bento-grid navigation mosaic (linking to Treatments/Packages/Why Us/Contact) and an Instagram-strip + email-newsletter row were added as structural/navigational aids, referencing spabelles.com's layout conventions — neither adds new factual claims beyond what the original sections already state.

## Capabilities and Constraints

- Business name: undecided. Left as the literal placeholder "[Your Spa Name]" throughout the site (wordmark, page title, footer, social handles) rather than an invented brand name — user explicitly asked not to commit to a name yet. Find/replace "[Your Spa Name]" once a real name is chosen.
- Imagery: no real photography available. Build with premium placeholder visuals (warm gradients/textures/abstract compositions), not stock photos, easy to swap for real photos later. Deliberately excludes any imagery style implying exposed skin or bodies (spabelles.com's reference photography does this; it was used only for layout/structure, not adopted for imagery content).
- Contact details (location, WhatsApp number, opening hours, Instagram/Facebook handles): placeholders only, structured to be easily swapped for real data later.
- No real pricing/session data beyond what the reference shows (Silver RM99/2 Sessions, Gold RM199/5 Sessions, Platinum RM399/Unlimited Monthly); treatments shown: Traditional Massage (60/90/120 minutes), Foot Reflexology (pressure point therapy), Aromatherapy Spa (essential oil relaxation).
- No booking/payment integration — out of scope for this build.
- Newsletter signup (added, spabelles-style): email input + "Sign Up" button is a UI affordance only, same category as the booking CTAs — no backend, no actual email capture wired up.

## Brand Commitments

None confirmed yet (placeholder business). Invented name and voice may be revisited once a real client/brand is supplied.

## Evidence on Hand

Reference material: six mobile screenshots of a lo-fi/grayscale wireframe landing page ("Luxury Spa & Reflexology Landi...") showing section structure and copy: Hero (eyebrow "LUXURY WELLNESS", headline "Relax Your Body. Refresh Your Mind.", subcopy, "Book Appointment"/"View Packages" CTAs, hero image placeholder), feature icon row (Natural Oils, Professional Therapists, Private Rooms, 5-Star Experience), "Our Treatments" / "Choose Your Wellness Journey" with three treatment cards, "Why Guests Love Us" checklist (5 items), "Membership Packages" with three pricing tiers, dark "Ready to Relax?" CTA band with "Reserve Now", footer with Location/WhatsApp/Opening Hours/Instagram/Facebook. No real photography, testimonials, case studies, or press exist — none should be fabricated as if real.

Second reference (structural only): spabelles.com, a NYC nail/beauty spa site, used for its full-bleed photographic hero, asymmetric bento-grid category tiles, Instagram-strip + newsletter row, and centered footer with prominent hours. Its script/serif branding, color palette, and — critically — its photography (close-up beauty shots, exposed skin/body imagery) were not carried over; only the compositional/structural patterns were adapted, rebuilt in this project's own authored-abstract-art, no-photography visual language.

## Product Principles

1. Structure and content fidelity to the reference wireframe (section order, copy, pricing) is preserved; visual treatment is fully reimagined into a premium, warm, editorial spa aesthetic (not literal grayscale/black-and-white wireframe styling).
2. Every price, package, and treatment claim must trace to the reference — no invented numbers or fabricated guest testimonials/reviews.
3. Placeholder imagery and contact info must read as intentional premium design, not broken/unfinished UI, and must be trivially identifiable/swappable for real assets later.
4. Mobile-first (the reference is a phone flow) with a fully considered desktop expansion, not just a stretched mobile layout.
5. Two primary conversions (book a single treatment, reserve a membership) stay equally prominent; the design should not bury one in favor of the other.
6. Modesty by construction, not by copy: imagery stays abstract/authored (no bodies, no skin, no photography implying either) so the site reads as culturally appropriate for a Muslimah audience without the copy needing to assert claims (women-only staff, halal certification, etc.) that were never confirmed as fact.

## Accessibility & Inclusion

No specific standard mandated by the user. Build to solid baseline practice: semantic landmarks, sufficient color contrast, visible focus states, alt text on decorative/placeholder imagery marked appropriately, and touch targets sized for mobile tap use given the mobile-first source material.
