import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "ember" | "stone" | "outline-dark" | "outline-light";

const variants: Record<Variant, string> = {
  ember:
    "glow-btn bg-ember-500 text-stone-950 hover:bg-ember-400 active:bg-ember-600 active:scale-[0.98]",
  stone:
    "glow-btn bg-stone-950 text-plaster-50 hover:bg-stone-900 active:bg-stone-800 active:scale-[0.98]",
  "outline-dark":
    "border border-stone-800/40 text-ink hover:border-stone-800 hover:bg-stone-950/[0.03] active:scale-[0.98]",
  "outline-light":
    "border border-plaster-50/40 text-plaster-50 hover:border-plaster-50 hover:bg-plaster-50/10 active:scale-[0.98]",
};

export default function Button({
  href,
  children,
  variant = "ember",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.95rem] font-medium transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
