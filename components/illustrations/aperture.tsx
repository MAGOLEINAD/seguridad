export function ApertureIllustration({ className }: { className?: string }) {
  const blades = Array.from({ length: 8 });

  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden>
      <circle cx="200" cy="200" r="180" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
      <g>
        {blades.map((_, i) => {
          const angle = (360 / blades.length) * i;
          return (
            <path
              key={i}
              d="M200 200 L200 40 A160 160 0 0 1 262 56 Z"
              fill="currentColor"
              fillOpacity={i % 2 === 0 ? 0.06 : 0.03}
              stroke="currentColor"
              strokeOpacity="0.15"
              strokeWidth="1"
              transform={`rotate(${angle} 200 200)`}
            />
          );
        })}
      </g>
      <circle cx="200" cy="200" r="46" fill="none" stroke="#f5a623" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="10" fill="#f5a623" fillOpacity="0.8" />
    </svg>
  );
}
