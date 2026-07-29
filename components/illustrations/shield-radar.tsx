export function ShieldRadarIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 520"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="260" cy="260" r="230" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="260" cy="260" r="170" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
      <circle
        cx="260"
        cy="260"
        r="110"
        stroke="#f5a623"
        strokeOpacity="0.25"
        strokeWidth="1"
        strokeDasharray="4 8"
      />

      <circle cx="260" cy="30" r="3" fill="#f5a623" fillOpacity="0.6" />
      <circle cx="490" cy="260" r="3" fill="white" fillOpacity="0.4" />
      <circle cx="90" cy="130" r="3" fill="white" fillOpacity="0.4" />
      <circle cx="430" cy="410" r="3" fill="#f5a623" fillOpacity="0.5" />

      <g transform="translate(180 150)">
        <path
          d="M80 0 L160 28 V96 C160 152 124 196 80 216 C36 196 0 152 0 96 V28 Z"
          stroke="white"
          strokeOpacity="0.16"
          strokeWidth="2"
        />
        <path
          d="M80 24 L136 44 V96 C136 138 110 172 80 188 C50 172 24 138 24 96 V44 Z"
          stroke="#f5a623"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M52 96 L72 116 L112 72"
          stroke="#f5a623"
          strokeOpacity="0.7"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
