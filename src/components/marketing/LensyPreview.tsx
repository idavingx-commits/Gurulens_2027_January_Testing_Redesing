export function LensyPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "relative mx-auto size-40" : "relative mx-auto size-56 sm:size-72"}>
      <div className="lensy-orbit absolute inset-0 rounded-full border border-dashed border-brand-300/70" aria-hidden="true" />
      <div className="lensy-orbit absolute inset-4 rounded-full border border-brand-200" aria-hidden="true" style={{ animationDirection: "reverse", animationDuration: "12s" }} />
      <div className="lensy-bob absolute inset-8 flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#7ccdff,#0076d6_62%,#0a2b52)] shadow-[0_18px_40px_rgba(0,118,214,0.35)]">
        <svg viewBox="0 0 120 120" className="h-[70%] w-[70%]" aria-hidden="true">
          <circle cx="60" cy="60" r="34" fill="none" stroke="white" strokeWidth="8" />
          <circle cx="60" cy="60" r="14" fill="white" />
          <path d="M84 84 L104 104" stroke="white" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
      <span className="sr-only">Lensy, the GuruLens guide mark. Silent motion preview.</span>
    </div>
  );
}
