export function ImmersionSeal({ className = "h-28 w-28" }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full bg-navy-deep text-accent shadow-editorial ring-4 ring-surface ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow motion-reduce:animate-none">
        <defs>
          <path
            id="alnasr-seal-ring"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(254,201,97,0.28)" strokeWidth="1" />
        <text
          fill="#FEC961"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.4"
          fontFamily="var(--font-lexend), sans-serif"
        >
          <textPath href="#alnasr-seal-ring" startOffset="0%">
            24-HOUR ENGLISH ZONE • CHAKDARA •
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 36 36" fill="none" className="absolute h-8 w-8 text-accent">
        <path
          d="M7 12c4.5 0 8.5 1.5 11 4.2C20.5 13.5 24.5 12 29 12v14.5c-4.5 0-8.5 1.5-11 4-2.5-2.5-6.5-4-11-4V12Z"
          fill="currentColor"
        />
        <path d="M18 16.2V30" stroke="#0C1833" strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="7.5" r="2.2" fill="currentColor" />
      </svg>
    </div>
  );
}

export function ChakdaraStamp({ label = "Chakdara · Physical & Online", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-navy shadow-sm ${className}`}
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4 text-primary">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.75" />
        <path d="M10 5.5v4.5l3 2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
      <span>{label}</span>
    </span>
  );
}

export function LaunchNoticeBadge({ text = "Launching very soon, InshaAllah", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-totalBorder bg-surfaceTotal px-3.5 py-1.5 text-xs font-semibold text-navy ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-accent-deep" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
