import type { CSSProperties, ReactNode } from "react";

/**
 * Applies the "reveal" scroll-driven entrance (see globals.css). Content
 * stays fully visible by default in any browser or tool that doesn't
 * support CSS scroll-timelines — the animation is a pure enhancement.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const style: CSSProperties | undefined = delay
    ? { animationDelay: `${delay}ms` }
    : undefined;

  return (
    <div className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}
