export default function ContentSections({ sections = [] }) {
  return sections.map((section) => (
    <section key={section.heading} className="mt-10 max-w-3xl">
      <h2 className="text-2xl font-bold text-navy">{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-body">{paragraph}</p>)}
      {section.items && <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-body">{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
    </section>
  ));
}
