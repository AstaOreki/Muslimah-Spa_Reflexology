import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import GeometricPattern from "./GeometricPattern";
import { IconArrowRight } from "./icons";
import servicesPhoto from "@/image/services.png";
import memberPhoto from "@/image/member.png";
import spaAmbiencePhoto from "@/image/spa-ambience.png";
import reservePhoto from "@/image/reserve.png";

const tiles: {
  label: string;
  detail: string;
  href: string;
  photo: StaticImageData;
  span: string;
}[] = [
  {
    label: "Our Treatments",
    detail: "Choose your wellness journey",
    href: "/#treatments",
    photo: servicesPhoto,
    span: "sm:row-span-2",
  },
  {
    label: "Membership Packages",
    detail: "Silver, Gold & Platinum",
    href: "/#packages",
    photo: memberPhoto,
    span: "",
  },
  {
    label: "Why Guests Love Us",
    detail: "Certified, private, unhurried",
    href: "/#why",
    photo: spaAmbiencePhoto,
    span: "",
  },
  {
    label: "Reserve Your Visit",
    detail: "Book an appointment today",
    href: "/reserve",
    photo: reservePhoto,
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
            >
              <Image
                src={tile.photo}
                alt=""
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
                placeholder="blur"
              />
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
                    "linear-gradient(0deg, rgba(22,17,13,0.72) 0%, rgba(22,17,13,0.15) 55%, transparent 80%)",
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
