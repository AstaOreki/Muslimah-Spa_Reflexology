import type { SVGProps } from "react";

/**
 * One authored line-icon set: 1.5 stroke, round caps/joins, 24x24, no fills.
 * Drawn for this world (stone, water, leaf, ember) rather than pulled from a
 * generic tech icon library or standing in with emoji.
 */
function Base(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

export function IconMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Base>
  );
}

export function IconClose(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Base>
  );
}

export function IconHome(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9a1 1 0 0 0 1 1h3v-5.5h4V20h3a1 1 0 0 0 1-1v-9" />
    </Base>
  );
}

export function IconLeaf(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M5 19c-1-6 1.5-11.5 7-14 4.5-2 8.5-1 9-0.5.5.5 1.5 4.5-.5 9-2.5 5.5-8 8-14 5.5Z" />
      <path d="M5.5 18.5 15 9" />
    </Base>
  );
}

export function IconHands(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4 13V6.5a1.5 1.5 0 0 1 3 0V12" />
      <path d="M7 12V5a1.5 1.5 0 0 1 3 0v7" />
      <path d="M10 12V6a1.5 1.5 0 0 1 3 0v8" />
      <path d="M13 13.5V8a1.5 1.5 0 0 1 3 0v6.5c0 3.5-2 6.5-6 6.5-3 0-4.8-1.3-6-3l-2.3-3.5c-.6-1 .3-2.2 1.4-1.8L4 13" />
    </Base>
  );
}

export function IconBath(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z" />
      <path d="M4 12V9.5A1.5 1.5 0 0 1 5.5 8H6" />
      <path d="M8 8V5.5A1.5 1.5 0 0 1 9.5 4c1 0 1.5.8 1.5 1.8" />
      <path d="M6 19.5V21M16 19.5V21" />
    </Base>
  );
}

export function IconStar(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M12 3.5 14.3 9l6 .6-4.5 4 1.3 5.9L12 16.6 6.9 19.5l1.3-5.9-4.5-4 6-.6Z" />
    </Base>
  );
}

export function IconFootprint(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M7.5 21c-2.2 0-3.8-1.5-3.8-4 0-2.2 1.4-3.2 1.4-5.6 0-2.3-1.4-3.6-1.4-6.1C3.7 3.2 5.6 2 7.8 2c2.9 0 4.4 2.4 4.4 5.6 0 3-1 4.2-1 7 0 2.5 1.1 3.5 1.1 4.9 0 1.6-1.9 2.5-4.8 2.5Z" />
      <circle cx="17.3" cy="6.4" r="1.4" />
      <circle cx="19.2" cy="9.7" r="1.2" />
      <circle cx="19.9" cy="13.4" r="1.05" />
      <circle cx="19.6" cy="17" r=".9" />
    </Base>
  );
}

export function IconClock(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.5V12l3 2" />
    </Base>
  );
}

export function IconPin(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M12 21s7-6.4 7-11.6A7 7 0 0 0 5 9.4C5 14.6 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.25" />
    </Base>
  );
}

export function IconChat(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4 12a8 8 0 1 1 3.3 6.4L4 20l1.2-3.6A7.9 7.9 0 0 1 4 12Z" />
      <path d="M8.5 11h7M8.5 14h4.5" />
    </Base>
  );
}

export function IconCamera(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <rect x="3.5" y="6.5" width="17" height="13" rx="3.5" />
      <circle cx="12" cy="13" r="3.4" />
      <path d="M8.5 6.5 9.7 4.5h4.6l1.2 2" />
    </Base>
  );
}

export function IconFacebook(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M13.6 20V12.8h2l.3-2.6h-2.3V8.6c0-.75.2-1.26 1.28-1.26H16V5c-.24-.03-1.06-.1-2-.1-2 0-3.4 1.22-3.4 3.46v1.84H8.6v2.6h2V20" />
    </Base>
  );
}

export function IconCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4.5 12.5 9 17l10.5-11" />
    </Base>
  );
}

export function IconArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4.5 12h15M13 6.5 19.5 12 13 17.5" />
    </Base>
  );
}

export function IconDroplet(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M12 3.5c3 4 6 8 6 11.3a6 6 0 1 1-12 0c0-3.3 3-7.3 6-11.3Z" />
      <path d="M9.6 15.6a2.6 2.6 0 0 0 2.6 2.6" />
    </Base>
  );
}

export function IconTeacup(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4 10h13v3.5A5.5 5.5 0 0 1 11.5 19H10A5.5 5.5 0 0 1 4.5 13.5V10Z" />
      <path d="M17 11.2h1.3a2.3 2.3 0 0 1 0 4.6H17" />
      <path d="M4 21h13" />
      <path d="M8 6.2c0-1 1.3-1.2 1.3-2.4M12 6.2c0-1 1.3-1.2 1.3-2.4" />
    </Base>
  );
}
