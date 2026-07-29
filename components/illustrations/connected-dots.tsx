export function ConnectedDotsIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 400"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1">
        <line x1="60" y1="80" x2="220" y2="150" />
        <line x1="220" y1="150" x2="180" y2="300" />
        <line x1="220" y1="150" x2="400" y2="90" />
        <line x1="400" y1="90" x2="560" y2="180" />
        <line x1="400" y1="90" x2="480" y2="280" />
        <line x1="560" y1="180" x2="740" y2="120" />
        <line x1="560" y1="180" x2="690" y2="320" />
        <line x1="180" y1="300" x2="360" y2="360" />
        <line x1="360" y1="360" x2="480" y2="280" />
      </g>

      <circle cx="60" cy="80" r="5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="220" cy="150" r="5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="180" cy="300" r="5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="560" cy="180" r="5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="740" cy="120" r="5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="690" cy="320" r="5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="360" cy="360" r="5" fill="currentColor" fillOpacity="0.5" />

      <circle cx="400" cy="90" r="7" fill="#f5a623" fillOpacity="0.85" />
      <circle cx="480" cy="280" r="7" fill="#f5a623" fillOpacity="0.85" />
    </svg>
  );
}
