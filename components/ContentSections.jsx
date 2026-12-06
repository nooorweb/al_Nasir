import { CheckCircle2 } from "lucide-react";

export default function ContentSections({ sections = [] }) {
  return sections.map((section) => {
    const items = section.items || [];
    const useTwoColumn = items.length === 5 || items.length === 7 || items.length === 4;

    return (
      <section key={section.heading} className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">{section.heading}</h2>
        {section.paragraphs?.map((paragraph) => (
          <p key={paragraph} className="mt-3.5 max-w-3xl text-base leading-relaxed text-body">
            {paragraph}
          </p>
        ))}
        {items.length > 0 && (
          <ul
            className={`mt-5 grid gap-3 ${
              useTwoColumn ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {items.map((item, idx) => {
              const spanFullLast =
                useTwoColumn && items.length % 2 === 1 && idx === items.length - 1;
              return (
                <li
                  key={item}
                  className={`flex items-start gap-3 rounded-xl border border-card-border bg-white p-4 text-sm font-medium leading-relaxed text-navy shadow-sm ${
                    spanFullLast ? "sm:col-span-2" : ""
                  }`}
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                  />
                  <span>{item}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    );
  });
}
