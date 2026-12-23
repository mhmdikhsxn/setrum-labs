export function StageBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="gradEmberA" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ea580c" stopOpacity="0.44" />
          <stop offset="65%" stopColor="#9a3412" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#06070a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gradEmberB" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c2410c" stopOpacity="0.38" />
          <stop offset="70%" stopColor="#431407" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#06070a" stopOpacity="0" />
        </radialGradient>
        <pattern id="gridMinor" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.032)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1440" height="760" fill="url(#gridMinor)" />
      <ellipse className="animate-orb-a" cx="240" cy="240" rx="460" ry="280" fill="url(#gradEmberA)" />
      <ellipse className="animate-orb-b" cx="1180" cy="560" rx="500" ry="300" fill="url(#gradEmberB)" />
      <path
        className="animate-scan-line"
        d="M-80 540 C 320 420, 620 640, 1020 470 C 1220 385, 1340 430, 1520 360"
        fill="none"
        stroke="rgba(253,186,116,0.22)"
        strokeWidth="1.5"
      />
    </svg>
  );
}