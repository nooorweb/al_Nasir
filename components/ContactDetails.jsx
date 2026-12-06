import { ArrowUpRight, Mail } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { site } from "../data/site";

export default function ContactDetails({ className = "", withIcons = false }) {
  const { contact, ui } = site;
  const links = [
    {
      label: ui.phone,
      value: contact.phone,
      href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : "",
    },
    {
      label: ui.whatsapp,
      value: contact.whatsapp,
      href: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : "",
      icon: WhatsAppIcon,
      hint: "Fastest response for admissions & fee questions",
    },
    {
      label: ui.email,
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : "",
      icon: Mail,
      hint: "Official academy email address",
    },
    { label: ui.map, value: ui.map, href: contact.map },
    ...Object.entries(contact.socials).map(([label, href]) => ({
      label,
      href,
      value: label,
    })),
  ].filter((link) => link.href);

  if (!links.length && !contact.address) return null;

  if (!withIcons) {
    return (
      <div className={className} data-contact-details>
        {contact.address && <p className="mb-4 text-sm text-body">{contact.address}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                className="theme-card card-hover group flex items-start justify-between gap-4 p-5 text-left"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    {Icon && (
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                    )}
                    <span className="text-xs font-semibold uppercase tracking-wider text-mutedText">
                      {link.label}
                    </span>
                  </div>
                  <p className="mt-3 break-words font-heading text-lg font-bold text-navy group-hover:text-primary">
                    {link.value}
                  </p>
                  {link.hint && <p className="mt-1 text-xs text-body">{link.hint}</p>}
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 flex-shrink-0 text-mutedText transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={className} data-contact-details>
      {contact.address && <p>{contact.address}</p>}
      {links.length > 0 && (
        <ul className="space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={Icon ? `${link.label}: ${link.value}` : undefined}
                  className="inline-flex min-h-[44px] max-w-full items-center gap-2.5 rounded-lg py-1.5 underline-offset-4 hover:underline"
                >
                  {Icon && <Icon aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-accent" />}
                  <span className="min-w-0 break-words">
                    {Icon
                      ? link.value
                      : link.label === link.value
                        ? link.label
                        : `${link.label}: ${link.value}`}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
