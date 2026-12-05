import { Mail, MessageCircle } from "lucide-react";
import { site } from "../data/site";

export default function ContactDetails({ className = "", withIcons = false }) {
  const { contact, ui } = site;
  const links = [
    { label: ui.phone, value: contact.phone, href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : "" },
    { label: ui.whatsapp, value: contact.whatsapp, href: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : "", icon: MessageCircle },
    { label: ui.email, value: contact.email, href: contact.email ? `mailto:${contact.email}` : "", icon: Mail },
    { label: ui.map, value: ui.map, href: contact.map },
    ...Object.entries(contact.socials).map(([label, href]) => ({ label, href, value: label })),
  ].filter((link) => link.href);

  if (!links.length && !contact.address) return null;

  return (
    <div className={className} data-contact-details>
      {contact.address && <p>{contact.address}</p>}
      {links.length > 0 && <ul className="space-y-3">{links.map((link) => {
        const Icon = link.icon;
        return <li key={link.label}><a href={link.href} aria-label={withIcons && Icon ? `${link.label}: ${link.value}` : undefined} className={withIcons ? "inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-full py-1.5 underline-offset-4 hover:underline" : "underline-offset-4 hover:underline"}>
          {withIcons && Icon && <Icon aria-hidden="true" className="h-4 w-4 flex-shrink-0" />}
          <span className={withIcons ? "min-w-0 break-words" : undefined}>{withIcons && Icon ? link.value : link.label === link.value ? link.label : `${link.label}: ${link.value}`}</span>
        </a></li>;
      })}</ul>}
    </div>
  );
}
