// Castapos brand mark — an open "C" (the initial) drawn as a circular-economy
// loop, with an integrated glowing lime node at the tip (rent → return → reuse).
interface MarkProps {
  size?: number
}

export function Mark({ size = 28 }: MarkProps) {
  return (
    <svg className="o-mark-svg" width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {/* soft halo */}
      <circle cx="16" cy="16" r="12" style={{ fill: 'var(--acc)' }} opacity="0.12" />
      {/* the "C" loop — opens to the right */}
      <path
        d="M22.31 25.01 A11 11 0 1 1 22.31 6.99"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* node at the tip: bright core inside a dark seat */}
      <circle cx="22.31" cy="6.99" r="3.2" style={{ fill: 'var(--bg)' }} />
      <circle cx="22.31" cy="6.99" r="2" style={{ fill: 'var(--acc)' }} />
    </svg>
  )
}
