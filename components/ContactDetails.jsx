import { site } from "../data/site";

export default function ContactDetails({ className = "" }) {
  const { contact, ui } = site;
  const links = [
    { label: ui.phone, value: contact.phone, href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : "" },
    { label: ui.whatsapp, value: contact.whatsapp, href: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : "" },
    { label: ui.email, value: contact.email, href: contact.email ? `mailto:${contact.email}` : "" },
    { label: ui.map, value: ui.map, href: contact.map },
    ...Object.entries(contact.socials).map(([label, href]) => ({ label, href, value: label })),
  ].filter((link) => link.href);

  if (!links.length && !contact.address) return null;

  return (
    <div className={className} data-contact-details>
      {contact.address && <p>{contact.address}</p>}
      {links.length > 0 && <ul className="space-y-3">{links.map((link) => <li key={link.label}><a href={link.href} className="underline-offset-4 hover:underline">{link.label === link.value ? link.label : `${link.label}: ${link.value}`}</a></li>)}</ul>}
    </div>
  );
}
