import Link from "next/link";
import Button from "./Button";
import { IconCamera } from "./icons";

const swatches = [
  "radial-gradient(90% 90% at 25% 20%, var(--ember-400) 0%, var(--stone-800) 60%, var(--stone-950) 100%)",
  "radial-gradient(90% 90% at 75% 25%, var(--ember-300) 0%, var(--stone-700) 55%, var(--stone-900) 100%)",
  "radial-gradient(90% 90% at 30% 80%, var(--ember-500) 0%, var(--stone-800) 55%, var(--stone-950) 100%)",
  "radial-gradient(90% 90% at 80% 75%, var(--ember-400) 0%, var(--plaster-line) 0%, var(--stone-900) 100%)",
];

export default function InstagramNewsletter() {
  return (
    <section className="border-t border-plaster-line bg-plaster-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <div>
          <div className="mb-5 flex items-center gap-2 text-mist-light">
            <IconCamera className="h-4 w-4" />
            <span className="plaque text-[0.68rem]">Follow Along @yourspa</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {swatches.map((gradient, i) => (
              <Link
                key={i}
                href="https://instagram.com/yourspa"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View more on Instagram"
                className="aspect-square overflow-hidden rounded-xl transition-opacity hover:opacity-80"
                style={{ background: gradient }}
              />
            ))}
          </div>
        </div>

        <div className="border-t border-plaster-line pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16">
          <h2 className="text-2xl font-normal text-ink">Stay in the Know</h2>
          <p className="mt-2.5 max-w-sm text-[0.95rem] leading-relaxed text-mist-light">
            Sign up with your email to receive wellness tips, seasonal
            offers, and updates.
          </p>
          <form className="mt-6 flex max-w-sm flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Your email address"
              className="w-full rounded-full border border-stone-800/20 bg-plaster-50 px-5 py-3 text-[0.9rem] text-ink placeholder:text-mist-light focus:border-ember-500"
            />
            <Button href="#contact" variant="stone" className="shrink-0">
              Sign Up
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
