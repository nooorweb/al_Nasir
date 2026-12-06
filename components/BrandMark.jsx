export default function BrandMark({ variant = "dark", className = "h-11 w-11" }) {
  const isLight = variant === "light";
  const tileBg = isLight ? "#FEC961" : "#132347";
  const bookFill = isLight ? "#132347" : "#FEC961";
  const spineStroke = isLight ? "#FEC961" : "#132347";
  const arcStroke = isLight ? "#132347" : "#FAF9F5";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="14" fill={tileBg} />
      <path
        d="M17 16.5C24.5 11.5 39.5 11.5 47 16.5"
        stroke={arcStroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <circle cx="32" cy="14" r="3.2" fill={bookFill} />
      <path
        d="M14 23c7.5 0 14.5 2.4 18 6.8C35.5 25.4 42.5 23 50 23v23.5c-7.5 0-14.5 2.4-18 6.5-3.5-4.1-10.5-6.5-18-6.5V23Z"
        fill={bookFill}
      />
      <path
        d="M32 29.8V52"
        stroke={spineStroke}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M20 31.5c3.5.3 6.5 1.1 8.5 2.4M44 31.5c-3.5.3-6.5 1.1-8.5 2.4"
        stroke={spineStroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}
