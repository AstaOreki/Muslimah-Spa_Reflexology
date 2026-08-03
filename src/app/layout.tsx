import type { Metadata } from "next";
import { Marcellus, Barlow } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const barlow = Barlow({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "[Your Spa Name] — Relax Your Body. Refresh Your Mind.",
  description:
    "Premium spa treatments, authentic reflexology, aromatherapy and wellness experiences in Kuala Lumpur, designed to restore balance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-plaster-50 text-ink">
        <div
          style={{ display: "none" }}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `<!--
THESIS: A spa landing page is not a hotel-brochure cliche of cream, sage
and stock candles -- it is a bathhouse you walk through: dusk entrance,
sunlit treatment courtyard, dusk close.
OWN-WORLD: warm charcoal-stone dusk (hero/reserve) alternating with
warm stone-plaster daylight (treatments/pricing/trust); one ember
accent carried at real weight; carved-signage type -- Marcellus
display, tracked Barlow wayfinding labels; authored line icons, no
emoji, no stock photography.
STORY: a guest arrives, is shown the journey (stations), is given
proof (treatments, trust, tiers), then is called back to reserve.
FIRST VIEWPORT: full-bleed dusk hero, wayfinding plaque top-left
("LUXURY WELLNESS"), carved display headline center-left, two pill
CTAs, authored steam/stone composition filling the right/lower field.
FORM: Bathhouse Wayfinding System, assigned direction (own list
rank 7 of 7), seed key 12ce15d2.
FINISH: unreviewed and undocumented is unfinished; this build ends
with the finish review, the verdict, and DESIGN.md.
-->`,
          }}
        />
        <span className="scroll-progress" aria-hidden="true" />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
