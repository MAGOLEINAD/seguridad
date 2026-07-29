export function PinClusterIllustration({ className }: { className?: string }) {
  const pin = (x: number, y: number, scale: number, accent = false) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0 0 C-14 0 -24 10 -24 24 C-24 42 0 64 0 64 C0 64 24 42 24 24 C24 10 14 0 0 0 Z"
        fill={accent ? "#f5a623" : "currentColor"}
        fillOpacity={accent ? 0.55 : 0.12}
      />
      <circle cx="0" cy="24" r="9" fill="white" fillOpacity={accent ? 0.9 : 0.6} />
    </g>
  );

  return (
    <svg viewBox="0 0 500 220" fill="none" className={className} aria-hidden>
      <path
        d="M20 180 Q140 120 250 160 T480 140"
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="1.5"
        strokeDasharray="3 8"
      />
      {pin(90, 40, 1, false)}
      {pin(230, 10, 1.3, true)}
      {pin(360, 60, 0.9, false)}
      {pin(440, 20, 1, false)}
    </svg>
  );
}
