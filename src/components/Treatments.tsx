import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { IconArrowRight, IconDroplet, IconFootprint, IconHands } from "./icons";
import massagePhoto from "@/image/treatment-massage.png";
import reflexologyPhoto from "@/image/treatment-reflexology.png";
import aromatherapyPhoto from "@/image/treatment-aromatherapy.png";

const treatments = [
  {
    name: "Traditional Massage",
    slug: "traditional-massage",
    detail: "60 / 90 / 120 Minutes",
    icon: IconHands,
    image: massagePhoto,
    featured: true,
  },
  {
    name: "Foot Reflexology",
    slug: "foot-reflexology",
    detail: "Pressure point therapy",
    icon: IconFootprint,
    image: reflexologyPhoto,
    featured: false,
  },
  {
    name: "Aromatherapy Spa",
    slug: "aromatherapy-spa",
    detail: "Essential oil relaxation",
    icon: IconDroplet,
    image: aromatherapyPhoto,
    featured: false,
  },
];

function TreatmentArt({
  image,
  alt,
  Icon,
  horizontal,
}: {
  image: (typeof treatments)[number]["image"];
  alt: string;
  Icon: typeof IconHands;
  horizontal: boolean;
}) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden ${
        horizontal ? "sm:aspect-auto sm:h-full" : ""
      }`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 640px) 50vw, 100vw"
        className="object-cover"
        placeholder="blur"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, rgba(22,17,13,0.25) 0%, transparent 35%)",
        }}
        aria-hidden="true"
      />
      <span className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-plaster-50/90 text-ember-600 backdrop-blur-sm">
        <Icon className="h-4.5 w-4.5" />
      </span>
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
      <TreatmentArt
        image={treatment.image}
        alt={treatment.name}
        Icon={treatment.icon}
        horizontal={horizontal}
      />
      <div className="flex flex-col items-start gap-3 p-7 sm:justify-center">
        <h3 className="text-xl font-normal text-ink">{treatment.name}</h3>
        <p className="text-[0.95rem] text-mist-light">{treatment.detail}</p>
        <Link
          href={`/reserve?treatment=${treatment.slug}`}
          className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-stone-800/25 px-5 py-2.5 text-[0.85rem] font-medium text-ink transition-all duration-200 hover:border-stone-800 hover:gap-2.5"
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
