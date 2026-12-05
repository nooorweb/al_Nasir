import { MessageCircle } from "lucide-react";
import Button from "./Button";
import { fees, formatFee } from "../data/fees";
import { site } from "../data/site";

export default function FeeStructure({ groups, showAnnouncement = false }) {
  return (
    <>
    <div className={groups.length > 1 ? "grid gap-6 lg:auto-rows-fr lg:grid-cols-2" : "mx-auto max-w-3xl"}>
      {groups.map((key) => {
        const group = fees.groups[key];
        const admission = group.rows.find((row) => row.frequency === "One-time");
        const monthly = key === "hostel" || key === "local";
        const rows = monthly ? group.rows.filter((row) => row.frequency === "Per month") : group.rows;
        return (
          <section key={key} id={group.id} aria-labelledby={`fee-${key}`} data-fee-group={key} className="theme-card flex h-full flex-col p-5 sm:p-8">
            <h3 id={`fee-${key}`} className="text-xl font-semibold text-navy">{group.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{group.description}</p>
            {!monthly && <span className="mt-3 self-start rounded-md bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-primary">{fees.labels.noAdmissionFee}</span>}
            {admission && <dl className="mt-5 border-b border-border pb-5">
              <dt className="text-xs font-semibold tracking-wider text-mutedText">{fees.labels.oneTimeAdmission}</dt>
              <dd className="mt-2 text-xl font-semibold tabular-nums text-navy">{formatFee(admission.amount)}</dd>
            </dl>}
            {monthly && <h4 className="mt-5 text-xs font-semibold tracking-wider text-mutedText">{key === "local" ? fees.labels.monthlyTuition : fees.labels.monthlyCharges}</h4>}
            <dl className={key === "local" ? "mt-3 space-y-3" : "mt-3 divide-y divide-border"}>
              {rows.map((row) => (
                <div key={row.label} className={`grid grid-cols-[minmax(0,1fr)_auto] gap-3 ${key === "local" ? "rounded-lg border border-[#E2E8F0] bg-surface px-3.5 py-2.5" : "py-4"}`}>
                  <dt className="text-sm font-medium text-navy">
                    {row.label}
                    {row.detail && <span className="mt-1 block text-xs font-normal leading-relaxed text-body">{row.detail}</span>}
                    {!monthly && <span className="mt-1 block text-xs font-normal text-body">{row.frequency}</span>}
                  </dt>
                  <dd className="text-right text-sm font-semibold text-navy">{row.amount === null ? <span className="inline-block whitespace-nowrap rounded-md bg-surface px-2 py-1 text-xs font-medium text-mutedText">{row.announcement}</span> : <span className="whitespace-nowrap tabular-nums">{formatFee(row.amount)}</span>}</dd>
                </div>
              ))}
            </dl>
            {group.monthlyTotal !== undefined && <div className="mt-auto pt-5">
              <dl className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-totalBorder bg-surfaceTotal px-4 py-3">
                <dt className="text-sm font-semibold text-navy">{fees.totalLabel}</dt>
                <dd className="whitespace-nowrap text-sm font-bold tabular-nums text-navy">{formatFee(group.monthlyTotal)} {fees.monthlyUnit}</dd>
              </dl>
              <p className="mt-2 text-xs leading-relaxed text-mutedText">{fees.labels.admissionFee} (<span className="tabular-nums">{formatFee(admission.amount)}</span>) {fees.labels.paidOnce}</p>
            </div>}
          </section>
        );
      })}
    </div>
    {showAnnouncement && <aside className="mt-6 flex flex-col gap-5 rounded-card border border-card-border bg-white p-5 md:flex-row md:items-center md:justify-between sm:p-6">
      <p className="font-medium leading-relaxed text-navy">{fees.ieltsAnnouncement}</p>
      <div className="flex flex-shrink-0 flex-col gap-3 sm:flex-row">
        {site.ui.applyHref && <Button href={site.ui.applyHref} className="min-h-[44px] w-full sm:w-auto">{site.ui.apply}</Button>}
        {site.contact.whatsapp && <Button href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} variant="secondary" className="min-h-[44px] w-full sm:w-auto"><MessageCircle aria-hidden="true" className="h-4 w-4" />{site.ui.whatsapp}</Button>}
      </div>
    </aside>}
    </>
  );
}
