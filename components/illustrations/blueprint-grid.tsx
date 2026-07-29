export function BlueprintGridIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <defs>
        <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0 H0 V40" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="400" fill="url(#blueprint-grid)" />

      <circle cx="320" cy="80" r="30" stroke="#f5a623" strokeOpacity="0.4" strokeWidth="1.5" />
      <path d="M320 55 V105 M295 80 H345" stroke="#f5a623" strokeOpacity="0.4" strokeWidth="1" />

      <rect x="60" y="280" width="70" height="70" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
      <circle cx="95" cy="315" r="6" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}
