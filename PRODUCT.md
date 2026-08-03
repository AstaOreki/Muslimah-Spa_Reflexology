# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript), Tailwind CSS v4. Existing scaffold at project root.

## Users

Prospective spa guests browsing on mobile (reference flow is a mobile screen recording) and desktop, evaluating a luxury spa & reflexology business and deciding whether to book a treatment or membership package. Price-sensitive but seeking a premium/relaxing impression — pricing shown in RM (Malaysian Ringgit), implying a Malaysia-based local audience.

## Product Purpose

A single-page marketing/landing site for a luxury spa & reflexology business. Its job is to communicate the treatment offering, build trust, and drive two actions: booking an individual treatment ("Book Now") and purchasing/inquiring about a membership package ("Reserve Now" / "Book Appointment").

## Positioning

Positions the business as a premium, hygienic, professionally-staffed wellness destination (certified therapists, premium essential oils, private treatment rooms) rather than a budget/mass-market massage parlor — differentiated via membership packages (Silver/Gold/Platinum) offering session bundles or unlimited monthly access, plus concierge-style touches (complimentary herbal tea, online booking).

## Operating Context

Single scrolling landing page, no multi-page nav in the reference. Booking is represented by CTA buttons only (no functional booking backend in this build — CTAs are UI affordances, not wired to a real booking system, since none was specified). Contact/social links (Location, WhatsApp, Opening Hours, Instagram, Facebook) live in the footer.

## Capabilities and Constraints

- Business name: placeholder (not a real client) — using an invented name, easily swappable later. Chosen: "Amara Reflexology & Spa".
- Imagery: no real photography available. Build with premium placeholder visuals (warm gradients/textures/abstract compositions), not stock photos, easy to swap for real photos later.
- Contact details (location, WhatsApp number, opening hours, Instagram/Facebook handles): placeholders only, structured to be easily swapped for real data later.
- No real pricing/session data beyond what the reference shows (Silver RM99/2 Sessions, Gold RM199/5 Sessions, Platinum RM399/Unlimited Monthly); treatments shown: Traditional Massage (60/90/120 minutes), Foot Reflexology (pressure point therapy), Aromatherapy Spa (essential oil relaxation).
- No booking/payment integration — out of scope for this build.

## Brand Commitments

None confirmed yet (placeholder business). Invented name and voice may be revisited once a real client/brand is supplied.

## Evidence on Hand

Reference material: six mobile screenshots of a lo-fi/grayscale wireframe landing page ("Luxury Spa & Reflexology Landi...") showing section structure and copy: Hero (eyebrow "LUXURY WELLNESS", headline "Relax Your Body. Refresh Your Mind.", subcopy, "Book Appointment"/"View Packages" CTAs, hero image placeholder), feature icon row (Natural Oils, Professional Therapists, Private Rooms, 5-Star Experience), "Our Treatments" / "Choose Your Wellness Journey" with three treatment cards, "Why Guests Love Us" checklist (5 items), "Membership Packages" with three pricing tiers, dark "Ready to Relax?" CTA band with "Reserve Now", footer with Location/WhatsApp/Opening Hours/Instagram/Facebook. No real photography, testimonials, case studies, or press exist — none should be fabricated as if real.

## Product Principles

1. Structure and content fidelity to the reference wireframe (section order, copy, pricing) is preserved; visual treatment is fully reimagined into a premium, warm, editorial spa aesthetic (not literal grayscale/black-and-white wireframe styling).
2. Every price, package, and treatment claim must trace to the reference — no invented numbers or fabricated guest testimonials/reviews.
3. Placeholder imagery and contact info must read as intentional premium design, not broken/unfinished UI, and must be trivially identifiable/swappable for real assets later.
4. Mobile-first (the reference is a phone flow) with a fully considered desktop expansion, not just a stretched mobile layout.
5. Two primary conversions (book a single treatment, reserve a membership) stay equally prominent; the design should not bury one in favor of the other.

## Accessibility & Inclusion

No specific standard mandated by the user. Build to solid baseline practice: semantic landmarks, sufficient color contrast, visible focus states, alt text on decorative/placeholder imagery marked appropriately, and touch targets sized for mobile tap use given the mobile-first source material.
