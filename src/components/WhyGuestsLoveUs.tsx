import Image from "next/image";
import Reveal from "./Reveal";
import {
  IconBath,
  IconClock,
  IconDroplet,
  IconHands,
  IconTeacup,
} from "./icons";
import spaAmbiencePhoto from "@/image/spa-ambience.png";

const reasons = [
  { icon: IconHands, label: "Certified professional therapists" },
  { icon: IconDroplet, label: "Premium essential oils" },
  { icon: IconBath, label: "Hygienic private treatment rooms" },
  { icon: IconClock, label: "Online booking available" },
  { icon: IconTeacup, label: "Complimentary herbal tea" },
];

export default function WhyGuestsLoveUs() {
  return (
    <section id="why" className="bg-plaster-100 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2.5rem]">
            <Image
              src={spaAmbiencePhoto}
              alt="A hot stone foot treatment set among fresh orchids"
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="object-cover"
              placeholder="blur"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 90% at 50% 50%, transparent 35%, rgba(22,17,13,0.28) 100%)",
              }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 rounded-full border border-plaster-50/25 bg-stone-950/55 px-10 py-10 text-center backdrop-blur-sm">
                <span className="plaque text-[0.65rem] text-mist-dark">
                  Est. Standard
                </span>
                <span className="font-display text-3xl text-plaster-50">
                  5-Star
                </span>
                <span className="plaque text-[0.6rem] text-mist-dark">
                  Guest Experience
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="max-w-md text-4xl font-normal text-ink sm:text-5xl">
              Why Guests Love Us
            </h2>
          </Reveal>

          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, label }, i) => (
              <Reveal key={label} delay={i * 70}>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plaster-50 text-ember-600 ring-1 ring-stone-800/10">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-[1.02rem] text-ink/90">{label}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
