import Button from "./Button";
import Reveal from "./Reveal";

export default function ReserveCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-stone-950 py-24 text-plaster-50 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 100%, var(--ember-600) 0%, transparent 70%)",
          opacity: 0.35,
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-6 text-center sm:px-10">
        <Reveal>
          <h2 className="text-4xl font-normal sm:text-5xl">Ready to Relax?</h2>
          <p className="mx-auto mt-5 max-w-md text-[1.05rem] leading-relaxed text-mist-dark">
            Book your appointment today and experience complete wellness.
          </p>
          <div className="mt-10">
            <Button href="/reserve" variant="ember">
              Reserve Now
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
