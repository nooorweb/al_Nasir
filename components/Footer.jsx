import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import SocialLinks from "./SocialIcons";
import BrandMark from "./BrandMark";
import Button from "./Button";
import ContactDetails from "./ContactDetails";
import { site } from "../data/site";

export default function Footer() {
  const pages = site.navigation.flatMap((item) => item.children || [item]);
  const programs = site.navigation.find((item) => item.id === "programs");
  const upcoming = [site.pages.stories.path];
  const mapQuery = encodeURIComponent(`${site.location}, Pakistan`);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <footer className="site-footer bg-navy-architectural">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* Top editorial invitation strip */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
              {site.goal}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
              Physical classes in Chakdara, 24-hour hostel study, and online courses across Pakistan and abroad.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {site.ui.applyHref && (
              <Button href={site.ui.applyHref} variant="accent" className="min-h-[48px] px-6">
                <span>{site.ui.apply}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            )}
            {site.contact.whatsapp && (
              <a
                href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                className="btn-base min-h-[48px] border border-white/25 bg-white/5 text-white hover:border-white hover:bg-white hover:text-navy"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{site.ui.askWhatsApp}</span>
              </a>
            )}
          </div>
        </div>

        {/* Main directory */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr_1.2fr]">
          <div>
            <Link href="/" className="inline-flex items-center text-white">
              <BrandMark className="h-36 w-56 flex-shrink-0 rounded-2xl bg-white p-2.5 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.65)]" />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80">
              {site.vision}
            </p>
          </div>

          <div>
            <h2 className="mb-4 font-heading text-base font-bold text-white">
              {site.ui.footerPages}
            </h2>
            <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
              {pages
                .filter((page) => page.href)
                .map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg py-1.5 text-sm text-white/85 hover:text-accent"
                    >
                      <span>{page.href === site.pages.courses.path ? programs.label : page.label}</span>
                      {upcoming.includes(page.href) && (
                        <span className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-xs text-white/75">
                          {site.ui.soonTag}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              {site.ui.applyHref && (
                <li>
                  <Link
                    href={site.ui.applyHref}
                    className="inline-flex min-h-[44px] items-center rounded-lg py-1.5 text-sm font-medium text-accent hover:text-white"
                  >
                    {site.ui.apply}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-heading text-base font-bold text-white">
              {site.ui.footerLocation}
            </h2>
            <div className="flex items-center gap-2 text-accent">
              <MapPin aria-hidden="true" className="h-4 w-4 flex-shrink-0" />
              <p className="text-sm font-semibold">{site.location}, Pakistan</p>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-surface shadow-floating">
              <iframe
                src={site.contact.mapEmbed}
                title={`Google Maps overview of ${site.location}, Pakistan`}
                width="400"
                height="240"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-60 w-full border-0"
              />
            </div>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-lg text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <span>Open Google Maps</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <p className="mt-1 text-xs leading-relaxed text-white/75">
              Chakdara area map. Contact us for the academy&apos;s exact pin before visiting.
            </p>
            <ContactDetails withIcons includeSocials={false} className="mt-4 border-t border-white/15 pt-3 text-sm text-white/85" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4">
          <h2 className="font-heading text-base font-bold text-white">Follow Al-Nasr</h2>
          <SocialLinks className="justify-center" />
          <p className="text-center text-xs leading-relaxed text-white/75">
            &copy; {new Date().getFullYear()} {site.name}. {site.ui.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
