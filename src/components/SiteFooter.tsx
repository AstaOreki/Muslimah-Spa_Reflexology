import Link from "next/link";
import {
  IconCamera,
  IconChat,
  IconClock,
  IconFacebook,
  IconPin,
} from "./icons";

const directory = [
  {
    icon: IconPin,
    label: "Location",
    value: "12 Jalan Ceylon, Kuala Lumpur",
    href: "https://maps.google.com/?q=Jalan+Ceylon+Kuala+Lumpur",
  },
  {
    icon: IconChat,
    label: "WhatsApp",
    value: "+60 12-345 6789",
    href: "https://wa.me/60123456789",
  },
  {
    icon: IconClock,
    label: "Opening Hours",
    value: "Mon – Sun, 10am – 9pm",
    href: undefined,
  },
  {
    icon: IconCamera,
    label: "Instagram",
    value: "@amara.spa",
    href: "https://instagram.com/amara.spa",
  },
  {
    icon: IconFacebook,
    label: "Facebook",
    value: "Amara Reflexology & Spa",
    href: "https://facebook.com/amara.spa",
  },
];

export default function SiteFooter() {
  return (
    <footer id="visit" className="border-t border-plaster-50/10 bg-stone-950 text-plaster-50">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="mb-12 flex flex-col items-center gap-1 text-center">
          <span className="plaque text-[0.75rem] text-plaster-50">Amara</span>
          <span className="text-[0.7rem] tracking-[0.18em] text-mist-dark uppercase">
            Reflexology &amp; Spa
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-plaster-50/10 py-10 sm:grid-cols-5 sm:gap-8">
          {directory.map(({ icon: Icon, label, value, href }, i) => {
            const isLastOdd =
              directory.length % 2 !== 0 && i === directory.length - 1;
            const content = (
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-plaster-50/15 text-ember-300">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="plaque text-[0.6rem] text-mist-dark">
                  {label}
                </span>
                <span className="text-[0.85rem] text-plaster-50/90">
                  {value}
                </span>
              </div>
            );

            return (
              <div
                key={label}
                className={`flex justify-center ${
                  isLastOdd ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                {href ? (
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl p-2 transition-opacity hover:opacity-75"
                  >
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-[0.8rem] text-mist-dark">
          © {new Date().getFullYear()}
          {" "}
          Amara Reflexology &amp; Spa.
        </p>
      </div>
    </footer>
  );
}
