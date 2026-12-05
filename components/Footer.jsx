import Link from "next/link";
import ContactDetails from "./ContactDetails";
import { site } from "../data/site";

export default function Footer() {
  const pages = site.navigation.flatMap((item) => item.children || [item]);

  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-section sm:px-6 lg:grid-cols-[1.2fr_1.3fr_0.7fr] lg:px-8">
        <div>
          <Link href="/" className="text-xl font-semibold text-white">{site.name}</Link>
          <p className="mt-5 max-w-md leading-relaxed text-white/85">{site.goal}</p>
        </div>
        <div>
          <h2 className="mb-5 text-base font-semibold text-white">{site.ui.footerPages}</h2>
          <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {pages.filter((page) => page.href).map((page) => <li key={page.href}><Link href={page.href} className="text-sm text-white/85">{page.label}</Link></li>)}
            {site.ui.applyHref && <li><Link href={site.ui.applyHref} className="text-sm text-white/85">{site.ui.apply}</Link></li>}
          </ul>
        </div>
        <div>
          <h2 className="mb-5 text-base font-semibold text-white">{site.ui.footerLocation}</h2>
          <p className="text-white/85">{site.location}</p>
          <ContactDetails className="mt-5 text-sm text-white/85" />
        </div>
      </div>
      <div className="border-t border-white/15 px-4 py-5 text-center text-xs leading-relaxed text-white/80">
        <p>&copy; {new Date().getFullYear()} {site.name}. {site.ui.copyright}</p>
      </div>
    </footer>
  );
}
