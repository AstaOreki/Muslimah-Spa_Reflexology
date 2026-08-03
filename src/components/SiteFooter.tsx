import Link from "next/link";
import { IconCamera, IconChat, IconFacebook } from "./icons";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/contact";

const visitInfo = [
  { label: "Location", value: "12 Jalan Ceylon, Kuala Lumpur" },
  { label: "WhatsApp", value: WHATSAPP_DISPLAY },
];

const social = [
  { icon: IconCamera, label: "Instagram", href: "https://instagram.com/yourspa" },
  { icon: IconFacebook, label: "Facebook", href: "https://facebook.com/yourspa" },
  { icon: IconChat, label: "WhatsApp", href: whatsappLink() },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/#treatments" },
  { label: "Packages", href: "/#packages" },
  { label: "Why Us", href: "/#why" },
  { label: "Reserve", href: "/reserve" },
];

export default function SiteFooter() {
  return (
    <footer id="visit" className="border-t border-plaster-50/10 bg-stone-950 text-plaster-50">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="plaque text-[0.75rem] text-plaster-50">
            Your Spa Name
          </span>
          <span className="text-[0.7rem] tracking-[0.18em] text-mist-dark uppercase">
            Reflexology &amp; Spa
          </span>
        </div>

        <div
          className="mx-auto my-10 flex w-40 items-center gap-3 text-gold-400/50"
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-current" />
          <span className="h-2.5 w-2.5 rotate-45 border border-current" />
          <span className="h-px flex-1 bg-current" />
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <span className="plaque text-[0.65rem] text-mist-dark">
            Opening Hours
          </span>
          <span className="text-[1.15rem] text-plaster-50">
            Mon – Sun, 10am – 9pm
          </span>
          <div className="mt-4 flex flex-col gap-1 text-[0.85rem] text-mist-dark sm:flex-row sm:gap-6">
            {visitInfo.map(({ label, value }) => (
              <span key={label}>
                <span className="text-plaster-50/70">{label}:</span> {value}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          {social.map(({ icon: Icon, label, href }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-plaster-50/15 text-ember-300 transition-colors hover:border-ember-400/50 hover:text-ember-200"
            >
              <Icon className="h-4.5 w-4.5" />
            </Link>
          ))}
        </div>

        <nav className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-plaster-50/10 py-6">
          {quickLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="plaque -my-3 py-3 text-[0.65rem] text-mist-dark transition-colors hover:text-plaster-50"
            >
              {label}
            </Link>
          ))}
        </nav>

        <p className="mt-8 text-center text-[0.8rem] text-mist-dark">
          © {new Date().getFullYear()}
          {" "}
          [Your Spa Name].
        </p>
      </div>
    </footer>
  );
}
