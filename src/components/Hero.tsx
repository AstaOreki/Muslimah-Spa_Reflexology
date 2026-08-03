import Button from "./Button";
import HeroArt from "./HeroArt";
import { IconLeaf } from "./icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-stone-950 text-plaster-50"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-32">
        <div className="max-w-xl">
          {/* wayfinding plaque, not a stacked kicker — a mounted signage tag
              with its own bracket line down into the headline */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-ember-400/40 bg-ember-500/10 px-4 py-1.5">
            <IconLeaf className="h-3.5 w-3.5 text-ember-300" />
            <span className="plaque text-[0.65rem] text-ember-200">
              Luxury Wellness
            </span>
          </div>
          <span
            aria-hidden="true"
            className="mb-6 block h-8 w-px bg-gradient-to-b from-ember-400/50 to-transparent"
          />

          <h1 className="text-[2.75rem] leading-[1.05] font-normal sm:text-6xl lg:text-[4.25rem]">
            <span className="block text-plaster-50">Relax Your Body.</span>
            <span className="block text-ember-300">Refresh Your Mind.</span>
          </h1>

          <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-mist-dark">
            Premium spa treatments, authentic reflexology, aromatherapy and
            wellness experiences designed to restore balance.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#contact" variant="ember">
              Book Appointment
            </Button>
            <Button href="#packages" variant="outline-light">
              View Packages
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
