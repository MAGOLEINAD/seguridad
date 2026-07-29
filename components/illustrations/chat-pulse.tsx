export function ChatPulseIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden>
      <circle cx="220" cy="180" r="110" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
      <circle cx="220" cy="180" r="160" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />

      <path
        d="M140 120 H300 A20 20 0 0 1 320 140 V220 A20 20 0 0 1 300 240 H190 L150 275 V240 H140 A20 20 0 0 1 120 220 V140 A20 20 0 0 1 140 120 Z"
        stroke="#f5a623"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      <circle cx="175" cy="180" r="7" fill="currentColor" fillOpacity="0.4" />
      <circle cx="220" cy="180" r="7" fill="currentColor" fillOpacity="0.4" />
      <circle cx="265" cy="180" r="7" fill="#f5a623" fillOpacity="0.8" />
    </svg>
  );
}
