export function LensyPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "relative mx-auto size-40" : "relative mx-auto size-56 sm:size-72"}>
      <div className="absolute inset-6 rounded-[42%] bg-brand-100/80 blur-xl" aria-hidden="true" />
      <div className="lensy-bob relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
          <ellipse cx="100" cy="178" rx="46" ry="8" fill="#b6d8f5" />
          <path
            d="M100 28c34 0 58 28 58 62 0 38-24 66-58 66s-58-28-58-66c0-34 24-62 58-62Z"
            fill="#0076d6"
          />
          <path
            d="M100 40c26 0 44 22 44 50 0 30-18 52-44 52s-44-22-44-52c0-28 18-50 44-50Z"
            fill="#3ab1ff"
          />
          <ellipse cx="100" cy="96" rx="34" ry="28" fill="#f4fbff" />
          <g className="lensy-look">
            <g className="lensy-blink" style={{ transformOrigin: "84px 96px" }}>
              <ellipse cx="84" cy="96" rx="9" ry="11" fill="#0a2b52" />
              <circle cx="87" cy="92" r="3" fill="#ffffff" />
            </g>
            <g className="lensy-blink" style={{ transformOrigin: "116px 96px", animationDelay: "0.12s" }}>
              <circle cx="116" cy="96" r="12" fill="none" stroke="#0a2b52" strokeWidth="3.2" />
              <ellipse cx="116" cy="96" rx="6.5" ry="8" fill="#0a2b52" />
              <circle cx="118.5" cy="92.5" r="2.4" fill="#ffffff" />
            </g>
          </g>
          <path d="M90 116c4 5 16 5 20 0" fill="none" stroke="#0a2b52" strokeWidth="3" strokeLinecap="round" />
          <circle className="lensy-spark" cx="148" cy="58" r="5" fill="#7ccdff" />
          <circle className="lensy-spark" cx="52" cy="70" r="3.5" fill="#b6e1ff" style={{ animationDelay: "0.8s" }} />
          <path
            d="M138 132c10 4 18 14 16 24"
            fill="none"
            stroke="#005dab"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="146" y="150" width="22" height="16" rx="4" fill="#0a2b52" />
          <path d="M151 155h12M151 160h8" stroke="#7ccdff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <span className="sr-only">Lensy, the GuruLens guide character. Silent motion preview. Coming Soon.</span>
    </div>
  );
}
