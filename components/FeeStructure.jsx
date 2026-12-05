import { fees, formatFee } from "../data/fees";

export default function FeeStructure({ groups }) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      {groups.map((key) => {
        const group = fees.groups[key];
        return (
          <section key={key} id={group.id} aria-labelledby={`fee-${key}`} data-fee-group={key} className="theme-card scroll-mt-32 p-5 sm:p-8">
            <h3 id={`fee-${key}`} className="text-xl font-semibold text-navy">{group.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{group.description}</p>
            <dl className="mt-5 divide-y divide-border">
              {group.rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-4">
                  <dt className="text-sm font-medium text-navy">
                    {row.label}
                    {row.detail && <span className="mt-1 block text-xs font-normal leading-relaxed text-body">{row.detail}</span>}
                    <span className="mt-1 block text-xs font-normal text-body">{row.frequency}</span>
                  </dt>
                  <dd className="text-right text-sm font-semibold text-navy">{row.amount === null ? <span className="inline-block max-w-[110px] leading-relaxed">{row.announcement}</span> : <span className="whitespace-nowrap">{formatFee(row.amount)}</span>}</dd>
                </div>
              ))}
              {group.monthlyTotal !== undefined && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-4"><dt className="font-semibold text-navy">{fees.totalLabel}</dt><dd className="rounded-full bg-accent px-4 py-2 font-semibold text-navy">{formatFee(group.monthlyTotal)}</dd></div>}
            </dl>
          </section>
        );
      })}
    </div>
  );
}
