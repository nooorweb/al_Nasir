import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import Button from "./Button";
import { LaunchNoticeBadge } from "./AcademyStickers";
import { fees, formatFee } from "../data/fees";
import { site } from "../data/site";

export default function FeeStructure({ groups, showAnnouncement = false }) {
  const singleGroup = groups.length === 1;

  return (
    <>
      <div
        className={
          singleGroup
            ? "grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr]"
            : "grid gap-6 lg:auto-rows-fr lg:grid-cols-2"
        }
      >
        {groups.map((key) => {
          const group = fees.groups[key];
          const admission = group.rows.find((row) => row.frequency === "One-time");
          const monthly = key === "hostel" || key === "local";
          const rows = group.rows.filter((row) => row.frequency !== "One-time");

          return (
            <section
              key={key}
              id={group.id || `fee-card-${key}`}
              aria-labelledby={`fee-${key}`}
              data-fee-group={key}
              className="theme-card flex h-full scroll-mt-28 flex-col p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id={`fee-${key}`} className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{group.description}</p>
                </div>
                <span className="rounded-lg bg-surface px-2.5 py-1 font-mono text-xs font-semibold uppercase text-mutedText">
                  {key}
                </span>
              </div>

              {admission && (
                <dl className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-card-border bg-surface px-4 py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-mutedText">
                    {fees.labels.oneTimeAdmission}
                  </dt>
                  <dd className="font-heading text-xl font-bold tabular-nums text-navy">
                    {formatFee(admission.amount)}
                  </dd>
                </dl>
              )}

              {monthly && (
                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-mutedText">
                  {key === "local" ? fees.labels.localOptions : fees.labels.monthlyCharges}
                </h4>
              )}

              <dl className={key === "local" ? "mt-3 space-y-3" : "mt-4 divide-y divide-card-border"}>
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 ${
                      key === "local"
                        ? "rounded-xl border border-card-border bg-surface/75 px-4 py-3.5 transition-colors hover:border-primary/35 hover:bg-white"
                        : "py-4"
                    }`}
                  >
                    <dt className="text-sm font-semibold text-navy">
                      {row.label}
                      {row.detail && (
                        <span className="mt-0.5 block text-xs font-normal leading-relaxed text-body">
                          {row.detail}
                        </span>
                      )}
                      {key !== "hostel" && (
                        <span className="mt-0.5 block text-xs font-normal text-mutedText">
                          {row.frequency}
                        </span>
                      )}
                    </dt>
                    <dd className="text-right text-sm font-bold text-navy">
                      {row.amount === null ? (
                        <span className="inline-block whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-mutedText">
                          {row.announcement}
                        </span>
                      ) : (
                        <span className="whitespace-nowrap font-heading text-base tabular-nums text-navy">
                          {formatFee(row.amount)}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              {group.monthlyTotal !== undefined && (
                <div className="mt-auto pt-6">
                  <dl className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-totalBorder bg-surfaceTotal px-4 py-3.5">
                    <dt className="font-heading text-sm font-bold text-navy">{fees.totalLabel}</dt>
                    <dd className="whitespace-nowrap font-heading text-base font-extrabold tabular-nums text-navy">
                      {formatFee(group.monthlyTotal)} {fees.monthlyUnit}
                    </dd>
                  </dl>
                  <p className="mt-2.5 text-xs leading-relaxed text-mutedText">
                    {fees.labels.admissionFee} (
                    <span className="font-semibold tabular-nums text-navy">
                      {formatFee(admission.amount)}
                    </span>
                    ) {fees.labels.paidOnce}
                  </p>
                </div>
              )}
            </section>
          );
        })}

        {singleGroup && (
          <aside className="editorial-panel flex flex-col justify-between p-6 sm:p-8">
            <div>
              <h3 className="font-heading text-xl font-bold text-navy">
                Enquiry &amp; Admission Steps
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                No online payment is collected on this site. Review the charges on the left, then
                prepare your WhatsApp enquiry directly with the academy.
              </p>
              <ol className="mt-5 space-y-3 border-t border-border pt-5 text-sm text-navy">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-navy font-mono text-xs font-bold text-accent">
                    1
                  </span>
                  <span>Confirm your preferred study option and schedule.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-navy font-mono text-xs font-bold text-accent">
                    2
                  </span>
                  <span>Complete the short registration enquiry form.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-navy font-mono text-xs font-bold text-accent">
                    3
                  </span>
                  <span>Send your prepared message to {site.contact.whatsapp} for confirmation.</span>
                </li>
              </ol>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              {site.ui.applyHref && (
                <Button href={site.ui.applyHref} className="min-h-[48px] w-full">
                  <span>{site.ui.apply}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              )}
              <Button href={site.pages.fees.path} variant="secondary" className="min-h-[48px] w-full">
                {site.ui.viewFees}
              </Button>
            </div>
          </aside>
        )}
      </div>

      {showAnnouncement && (
        <aside className="mt-8 flex flex-col gap-5 rounded-2xl border border-dashed border-totalBorder bg-surfaceTotal/65 p-6 md:flex-row md:items-center md:justify-between sm:p-8">
          <div className="space-y-2.5">
            <LaunchNoticeBadge text="IELTS Preparation Update" />
            <p className="max-w-2xl text-base font-semibold leading-relaxed text-navy">
              {fees.ieltsAnnouncement}
            </p>
          </div>
          <div className="flex flex-shrink-0 flex-col gap-3 sm:flex-row">
            {site.ui.applyHref && (
              <Button href={site.ui.applyHref} className="min-h-[48px] w-full sm:w-auto">
                <span>{site.ui.apply}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            )}
            {site.contact.whatsapp && (
              <Button
                href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                variant="secondary"
                className="min-h-[48px] w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{site.ui.whatsapp}</span>
              </Button>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
