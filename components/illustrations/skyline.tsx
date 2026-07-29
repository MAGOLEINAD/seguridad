export function SkylineIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 300"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <g stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5">
        <rect x="40" y="140" width="70" height="160" />
        <rect x="130" y="90" width="60" height="210" />
        <rect x="210" y="170" width="50" height="130" />
        <rect x="280" y="60" width="80" height="240" />
        <rect x="380" y="130" width="55" height="170" />
        <rect x="455" y="100" width="65" height="200" />
        <rect x="540" y="180" width="45" height="120" />
        <rect x="605" y="70" width="75" height="230" />
        <rect x="700" y="150" width="60" height="150" />
      </g>

      <g fill="#f5a623" fillOpacity="0.55">
        <rect x="58" y="165" width="8" height="8" />
        <rect x="150" y="120" width="8" height="8" />
        <rect x="300" y="95" width="8" height="8" />
        <rect x="475" y="135" width="8" height="8" />
        <rect x="625" y="105" width="8" height="8" />
      </g>

      <line x1="0" y1="300" x2="800" y2="300" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
    </svg>
  );
}
