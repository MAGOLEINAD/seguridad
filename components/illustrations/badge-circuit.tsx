export function BadgeCircuitIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" fill="none" className={className} aria-hidden>
      <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5">
        <path d="M250 90 V20" />
        <path d="M250 410 V480" />
        <path d="M90 250 H20" />
        <path d="M410 250 H480" />
        <path d="M140 140 L90 90" />
        <path d="M360 140 L410 90" />
        <path d="M140 360 L90 410" />
        <path d="M360 360 L410 410" />
      </g>
      <circle cx="250" cy="20" r="4" fill="currentColor" fillOpacity="0.3" />
      <circle cx="480" cy="250" r="4" fill="currentColor" fillOpacity="0.3" />
      <circle cx="90" cy="90" r="4" fill="#f5a623" fillOpacity="0.6" />
      <circle cx="410" cy="410" r="4" fill="#f5a623" fillOpacity="0.6" />

      <circle cx="250" cy="250" r="120" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
      <path
        d="M250 150 L320 178 V244 C320 292 291 328 250 344 C209 328 180 292 180 244 V178 Z"
        stroke="#f5a623"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      <path
        d="M222 246 L242 266 L282 220"
        stroke="#f5a623"
        strokeOpacity="0.85"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
