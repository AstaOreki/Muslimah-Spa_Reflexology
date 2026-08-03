import Reveal from "./Reveal";
import { IconLeaf, IconHands, IconBath, IconStar } from "./icons";

const stations = [
  { icon: IconLeaf, label: "Natural Oils", offset: false },
  { icon: IconHands, label: "Professional Therapists", offset: true },
  { icon: IconBath, label: "Private Rooms", offset: false },
  { icon: IconStar, label: "5-Star Experience", offset: true },
];

export default function JourneyMarkers() {
  return (
    <section className="border-b border-plaster-line bg-plaster-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <div className="relative grid grid-cols-2 gap-y-12 sm:flex sm:items-start sm:justify-between">
            <span
              aria-hidden="true"
              className="absolute top-6 right-6 left-6 hidden h-px bg-plaster-200 sm:block"
            />
            {stations.map(({ icon: Icon, label, offset }) => (
              <div
                key={label}
                className={`relative flex flex-col items-center text-center sm:w-40 ${
                  offset ? "sm:mt-8" : ""
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ember-500/30 bg-plaster-50 text-ember-600 shadow-[0_6px_16px_-8px_rgba(34,26,20,0.4)]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="plaque mt-4 text-[0.68rem] text-ink/80">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
