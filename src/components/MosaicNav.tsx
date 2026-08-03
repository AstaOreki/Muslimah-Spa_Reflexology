import Link from "next/link";
import GeometricPattern from "./GeometricPattern";
import { IconArrowRight } from "./icons";

const tiles = [
  {
    label: "Our Treatments",
    detail: "Choose your wellness journey",
    href: "/#treatments",
    gradient:
      "radial-gradient(90% 80% at 20% 15%, var(--ember-500) 0%, var(--stone-800) 55%, var(--stone-950) 100%)",
    span: "sm:row-span-2",
  },
  {
    label: "Membership Packages",
    detail: "Silver, Gold & Platinum",
    href: "/#packages",
    gradient:
      "radial-gradient(90% 80% at 85% 20%, var(--ember-400) 0%, var(--stone-800) 55%, var(--stone-950) 100%)",
    span: "",
  },
  {
    label: "Why Guests Love Us",
    detail: "Certified, private, unhurried",
    href: "/#why",
    gradient:
      "radial-gradient(90% 80% at 80% 85%, var(--ember-500) 0%, var(--stone-800) 55%, var(--stone-950) 100%)",
    span: "",
  },
  {
    label: "Reserve Your Visit",
    detail: "Book an appointment today",
    href: "/reserve",
    gradient:
      "radial-gradient(120% 100% at 50% 20%, var(--ember-400) 0%, var(--stone-800) 60%, var(--stone-950) 100%)",
    span: "sm:col-span-2",
  },
];

export default function MosaicNav() {
  return (
    <section className="bg-plaster-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-4 sm:auto-rows-[220px] sm:grid-cols-2">
          {tiles.map((tile, i) => (
            <Link
              key={tile.label}
              href={tile.href}
              className={`group relative flex min-h-[180px] flex-col justify-end overflow-hidden rounded-3xl p-7 text-plaster-50 transition-transform duration-300 hover:-translate-y-1 ${tile.span}`}
              style={{ background: tile.gradient }}
            >
              <GeometricPattern
                className="absolute inset-0 h-full w-full text-gold-300 opacity-[0.09]"
                size={40}
              />
              <span
                className="pattern-shimmer absolute inset-0"
                style={{ animationDelay: `${i * 1.4}s` }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(22,17,13,0.65) 0%, rgba(22,17,13,0.1) 55%, transparent 80%)",
                }}
                aria-hidden="true"
              />
              <div className="relative">
                <h3 className="text-2xl font-normal">{tile.label}</h3>
                <p className="mt-1.5 text-[0.9rem] text-mist-dark">
                  {tile.detail}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-ember-300 transition-all duration-200 group-hover:gap-2.5">
                  Explore
                  <IconArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
