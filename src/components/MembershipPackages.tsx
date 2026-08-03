import Button from "./Button";
import Reveal from "./Reveal";

const tiers = [
  { name: "Silver", price: "RM99", detail: "2 Sessions", featured: false },
  { name: "Gold", price: "RM199", detail: "5 Sessions", featured: false },
  {
    name: "Platinum",
    price: "RM399",
    detail: "Unlimited Monthly",
    featured: true,
  },
];

export default function MembershipPackages() {
  return (
    <section id="packages" className="bg-plaster-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-normal text-ink sm:text-5xl">
              Membership Packages
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-3 sm:items-center">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 90}>
              <div
                className={`flex h-full flex-col items-center gap-5 rounded-3xl border px-8 py-10 text-center transition-shadow duration-300 ${
                  tier.featured
                    ? "border-ember-500/50 bg-stone-950 text-plaster-50 shadow-[0_24px_50px_-24px_rgba(34,26,20,0.55)] sm:scale-[1.06] sm:py-12"
                    : "border-plaster-line bg-plaster-50 text-ink hover:border-stone-800/25"
                }`}
              >
                {tier.featured && (
                  <span className="plaque rounded-full border border-ember-400/40 bg-ember-500/10 px-3.5 py-1 text-[0.6rem] text-ember-200">
                    Best Value
                  </span>
                )}
                <span
                  className={`plaque text-[0.72rem] ${
                    tier.featured ? "text-mist-dark" : "text-mist-light"
                  }`}
                >
                  {tier.name}
                </span>
                <span className="text-5xl font-normal">{tier.price}</span>
                <span
                  className={
                    tier.featured ? "text-mist-dark" : "text-mist-light"
                  }
                >
                  {tier.detail}
                </span>
                <Button
                  href={`/reserve?package=${tier.name.toLowerCase()}`}
                  variant={tier.featured ? "ember" : "outline-dark"}
                  className="mt-3 w-full"
                >
                  Choose {tier.name}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
