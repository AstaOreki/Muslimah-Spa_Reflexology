/**
 * Authored hammam star-tile linework — two overlapping squares (one rotated
 * 45°) tessellate into the eight-point star grid classic to hammam and
 * zellige tilework. Used as a material (engraved gold line on stone),
 * never as a background texture unrelated to the world.
 */
export default function GeometricPattern({
  className = "",
  id = "hammam-star",
  size = 44,
  strokeWidth = 0.75,
}: {
  className?: string;
  id?: string;
  size?: number;
  strokeWidth?: number;
}) {
  const c = size / 2;
  const d = size * 0.4; // diamond radius
  const s = size * 0.283; // square half-side (~ matches diamond circumradius)

  return (
    <svg
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={id}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points={`${c},${c - d} ${c + d},${c} ${c},${c + d} ${c - d},${c}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <rect
            x={c - s}
            y={c - s}
            width={s * 2}
            height={s * 2}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
