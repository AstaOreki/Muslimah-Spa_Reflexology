import Link from "next/link";
import Button from "./Button";
import { IconHome } from "./icons";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-plaster-50/10 bg-stone-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/" className="-my-2.5 flex flex-col justify-center py-2.5 leading-none">
          <span className="plaque text-[0.7rem] text-plaster-50">
            Your Spa Name
          </span>
          <span className="mt-1 text-[0.6rem] tracking-[0.18em] text-mist-dark uppercase">
            Reflexology &amp; Spa
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            aria-label="Home"
            className="flex items-center gap-1.5 text-mist-dark transition-colors hover:text-plaster-50"
          >
            <IconHome className="h-4 w-4" />
            <span className="plaque text-[0.68rem]">Home</span>
          </Link>
          <Link
            href="/#treatments"
            className="plaque text-[0.68rem] text-mist-dark transition-colors hover:text-plaster-50"
          >
            Treatments
          </Link>
          <Link
            href="/#packages"
            className="plaque text-[0.68rem] text-mist-dark transition-colors hover:text-plaster-50"
          >
            Packages
          </Link>
          <Link
            href="/#visit"
            className="plaque text-[0.68rem] text-mist-dark transition-colors hover:text-plaster-50"
          >
            Contact
          </Link>
        </nav>
        <Button href="/reserve" variant="ember" className="px-5 py-2.5 text-[0.85rem]">
          Reserve
        </Button>
      </div>
    </header>
  );
}
