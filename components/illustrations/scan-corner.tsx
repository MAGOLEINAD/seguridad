export function ScanCornerIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" fill="none" className={className} aria-hidden>
      <circle cx="300" cy="0" r="70" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="300" cy="0" r="140" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
      <circle cx="300" cy="0" r="210" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
      <circle cx="300" cy="0" r="280" stroke="#f5a623" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="3 7" />
      <circle cx="300" cy="0" r="6" fill="#f5a623" fillOpacity="0.7" />
    </svg>
  );
}
