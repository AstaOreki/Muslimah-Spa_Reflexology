import Image, { type StaticImageData } from "next/image";

/**
 * Authored composition — a stacked stone cairn under rising steam and
 * ember light, built from gradients and blur rather than stock
 * photography. `fill` stretches it edge-to-edge as a hero backdrop
 * instead of a constrained card. An optional `photo` swaps the flat
 * gradient base layer for a real image, while every effect layered on
 * top (steam, embers, cairn, grain) stays exactly as authored.
 */
export default function HeroArt({
  fill = false,
  photo,
}: {
  fill?: boolean;
  photo?: StaticImageData;
}) {
  return (
    <div
      className={
        fill
          ? "absolute inset-0 h-full w-full overflow-hidden"
          : "relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] sm:aspect-[3/4]"
      }
      aria-hidden="true"
    >
      {photo ? (
        <Image
          src={photo}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: fill
              ? "radial-gradient(85% 70% at 82% 78%, var(--ember-600) 0%, var(--stone-900) 42%, var(--stone-950) 78%)"
              : "radial-gradient(120% 90% at 78% 88%, var(--ember-600) 0%, var(--stone-900) 46%, var(--stone-950) 100%)",
          }}
        />
      )}

      {/* steam wisps */}
      <div className="absolute inset-0 opacity-70 mix-blend-screen">
        <span className="steam-wisp left-[28%] h-[85%] w-14 [animation-delay:0s]" />
        <span className="steam-wisp left-[48%] h-[70%] w-10 [animation-delay:1.4s]" />
        <span className="steam-wisp left-[66%] h-[90%] w-16 [animation-delay:0.7s]" />
        {fill && (
          <>
            <span className="steam-wisp left-[80%] h-[75%] w-12 [animation-delay:2.1s]" />
            <span className="steam-wisp left-[92%] h-[60%] w-9 [animation-delay:3s]" />
          </>
        )}
      </div>

      {/* embers rising from the cairn */}
      <div className="absolute inset-0">
        {(fill
          ? [
              { left: "76%", delay: "0s", drift: "10px" },
              { left: "82%", delay: "1.6s", drift: "-14px" },
              { left: "88%", delay: "3.1s", drift: "8px" },
              { left: "72%", delay: "2.2s", drift: "-6px" },
            ]
          : [
              { left: "44%", delay: "0s", drift: "10px" },
              { left: "52%", delay: "1.8s", drift: "-12px" },
              { left: "58%", delay: "3.4s", drift: "6px" },
            ]
        ).map((p, i) => (
          <span
            key={i}
            className="ember-particle"
            style={{
              left: p.left,
              animationDelay: p.delay,
              ["--drift" as string]: p.drift,
            }}
          />
        ))}
      </div>

      {/* stone cairn */}
      <div
        className={
          fill
            ? "absolute right-[8%] bottom-0 flex flex-col items-center gap-[6px]"
            : "absolute bottom-[9%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-[6px]"
        }
      >
        <div className="h-6 w-24 rounded-full bg-gradient-to-b from-stone-600 to-stone-800 shadow-[0_10px_18px_rgba(0,0,0,0.35)]" />
        <div className="h-8 w-36 rounded-full bg-gradient-to-b from-stone-700 to-stone-900 shadow-[0_12px_20px_rgba(0,0,0,0.4)]" />
        <div className="h-10 w-48 rounded-full bg-gradient-to-b from-ember-600/70 via-stone-800 to-stone-950 shadow-[0_14px_26px_rgba(0,0,0,0.45)]" />
      </div>

      {/* grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.06]">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      {!fill && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-plaster-50/10"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
