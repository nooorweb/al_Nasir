export default function SectionTitle({
  label = "",
  title,
  description = "",
  as: Heading = "h2",
  align = "left",
  className = "",
}) {
  const centered = align === "center";

  return (
    <div className={`section-title ${centered ? "text-center" : "text-left"} ${className}`}>
      {label && (
        <span className="mb-2.5 inline-block text-xs font-semibold tracking-wide text-primary">
          {label}
        </span>
      )}
      <Heading className="section-title-heading">{title}</Heading>
      {description && (
        <p className={`section-title-description ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
