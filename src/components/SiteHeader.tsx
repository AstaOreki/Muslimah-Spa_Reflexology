"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "./Button";
import { IconClose, IconHome, IconMenu } from "./icons";

const navItems = [
  { label: "Home", href: "/", icon: IconHome },
  { label: "Treatments", href: "/#treatments" },
  { label: "Packages", href: "/#packages" },
  { label: "Contact", href: "/#visit" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-plaster-50/10 bg-stone-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="-my-2.5 flex flex-col justify-center py-2.5 leading-none"
        >
          <span className="plaque text-[0.7rem] text-plaster-50">
            Your Spa Name
          </span>
          <span className="mt-1 text-[0.6rem] tracking-[0.18em] text-mist-dark uppercase">
            Reflexology &amp; Spa
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              aria-label={!Icon ? undefined : label}
              className="flex items-center gap-1.5 text-mist-dark transition-colors hover:text-plaster-50"
            >
              {Icon && <Icon className="h-4 w-4" />}
              <span className="plaque text-[0.68rem]">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href="/reserve"
            variant="ember"
            className="px-5 py-2.5 text-[0.85rem]"
          >
            Reserve
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glow-btn flex h-11 w-11 items-center justify-center rounded-full border border-plaster-50/15 text-plaster-50 transition-colors hover:border-plaster-50/40 md:hidden"
          >
            {open ? (
              <IconClose className="h-4.5 w-4.5" />
            ) : (
              <IconMenu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav className="overflow-hidden border-t border-plaster-50/10">
          <div className="flex flex-col px-6 py-2 sm:px-10">
            {navItems.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 py-3.5 text-mist-dark transition-colors hover:text-plaster-50"
              >
                {Icon && <Icon className="h-4 w-4" />}
                <span className="plaque text-[0.75rem]">{label}</span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
