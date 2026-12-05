import Link from "next/link";
import ContactDetails from "./ContactDetails";
import { site } from "../data/site";

export default function Footer() {
  const pages = site.navigation.flatMap((item) => item.children || [item]);
  const programs = site.navigation.find((item) => item.id === "programs");
  const upcoming = [site.pages.gallery.path, site.pages.stories.path, site.pages.ielts.path];

  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-section sm:px-6 lg:grid-cols-[1.2fr_1.3fr_0.7fr] lg:px-8">
        <div>
          <Link href="/" className="footer-brand"><span className="academy-mark" aria-hidden="true" />{site.shortName}</Link>
          <p className="mt-4 text-sm text-white/85">{site.descriptor}, {site.location}</p>
          <p className="mt-5 max-w-md leading-relaxed text-white/85">{site.goal}</p>
        </div>
        <div>
          <h2 className="mb-5 text-base font-semibold text-white">{site.ui.footerPages}</h2>
          <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {pages.filter((page) => page.href).map((page) => <li key={page.href}><Link href={page.href} className="inline-flex min-h-[44px] items-center gap-2 rounded-full py-1.5 text-sm text-white/85">
              {page.href === site.pages.courses.path ? programs.label : page.label}
              {upcoming.includes(page.href) && <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs text-white/65">{site.ui.soonTag}</span>}
            </Link></li>)}
            {site.ui.applyHref && <li><Link href={site.ui.applyHref} className="inline-flex min-h-[44px] items-center rounded-full py-1.5 text-sm text-white/85">{site.ui.apply}</Link></li>}
          </ul>
        </div>
        <div>
          <h2 className="mb-5 text-base font-semibold text-white">{site.ui.footerLocation}</h2>
          <p className="text-white/85">{site.location}</p>
          <ContactDetails withIcons className="mt-5 text-sm text-white/85" />
        </div>
      </div>
      <div className="border-t border-white/15 px-4 py-5 text-center text-xs leading-relaxed text-white/80">
        <p>&copy; {new Date().getFullYear()} {site.name}. {site.ui.copyright}</p>
      </div>
    </footer>
  );
}
