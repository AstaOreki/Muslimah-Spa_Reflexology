import Reveal from "./Reveal";
import {
  IconBath,
  IconClock,
  IconDroplet,
  IconHands,
  IconTeacup,
} from "./icons";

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
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(110% 90% at 25% 20%, var(--ember-300) 0%, var(--plaster-200) 45%, var(--plaster-line) 100%)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 rounded-full border border-stone-800/15 bg-plaster-50/80 px-10 py-10 text-center backdrop-blur-sm">
                <span className="plaque text-[0.65rem] text-mist-light">
                  Est. Standard
                </span>
                <span className="font-display text-3xl text-ink">5-Star</span>
                <span className="plaque text-[0.6rem] text-mist-light">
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
