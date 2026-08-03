import Link from "next/link";
import Reveal from "./Reveal";
import { IconArrowRight, IconDroplet, IconFootprint, IconHands } from "./icons";

const treatments = [
  {
    name: "Traditional Massage",
    slug: "traditional-massage",
    detail: "60 / 90 / 120 Minutes",
    icon: IconHands,
    gradient:
      "radial-gradient(120% 100% at 15% 20%, var(--ember-300) 0%, var(--stone-700) 55%, var(--stone-900) 100%)",
    featured: true,
  },
  {
    name: "Foot Reflexology",
    slug: "foot-reflexology",
    detail: "Pressure point therapy",
    icon: IconFootprint,
    gradient:
      "radial-gradient(120% 100% at 80% 15%, var(--ember-400) 0%, var(--stone-800) 55%, var(--stone-950) 100%)",
    featured: false,
  },
  {
    name: "Aromatherapy Spa",
    slug: "aromatherapy-spa",
    detail: "Essential oil relaxation",
    icon: IconDroplet,
    gradient:
      "radial-gradient(120% 100% at 20% 85%, var(--ember-300) 0%, var(--stone-700) 50%, var(--stone-900) 100%)",
    featured: false,
  },
];

function TreatmentArt({
  gradient,
  Icon,
}: {
  gradient: string;
  Icon: typeof IconHands;
}) {
  return (
    <div
      className="relative flex aspect-[4/3] items-center justify-center overflow-hidden sm:aspect-auto sm:h-full"
      style={{ background: gradient }}
      aria-hidden="true"
    >
      <Icon className="h-10 w-10 text-plaster-50/85" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.05]">
        <filter id="treatment-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" />
        </filter>
        <rect width="100%" height="100%" filter="url(#treatment-grain)" />
      </svg>
    </div>
  );
}

function TreatmentCard({
  treatment,
  horizontal = false,
}: {
  treatment: (typeof treatments)[number];
  horizontal?: boolean;
}) {
  return (
    <article
      className={`group overflow-hidden rounded-3xl border border-plaster-line bg-plaster-50 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(34,26,20,0.45)] ${
        horizontal ? "sm:grid sm:grid-cols-2" : ""
      }`}
    >
      <TreatmentArt gradient={treatment.gradient} Icon={treatment.icon} />
      <div className="flex flex-col items-start gap-3 p-7 sm:justify-center">
        <h3 className="text-xl font-normal text-ink">{treatment.name}</h3>
        <p className="text-[0.95rem] text-mist-light">{treatment.detail}</p>
        <Link
          href={`/reserve?treatment=${treatment.slug}`}
          className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-stone-800/25 px-5 py-2 text-[0.85rem] font-medium text-ink transition-all duration-200 hover:border-stone-800 hover:gap-2.5"
        >
          Book Now
          <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default function Treatments() {
  const [featured, ...rest] = treatments;

  return (
    <section id="treatments" className="bg-plaster-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <div className="mb-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-4xl font-normal text-ink sm:text-5xl">
              Our Treatments
            </h2>
            <p className="plaque text-[0.7rem] text-mist-light">
              Choose Your Wellness Journey
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal>
            <TreatmentCard treatment={featured} horizontal />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {rest.map((treatment, i) => (
              <Reveal key={treatment.name} delay={i * 90}>
                <TreatmentCard treatment={treatment} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
