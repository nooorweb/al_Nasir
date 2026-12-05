import Link from "next/link";
import Button from "./Button";
import { site } from "../data/site";

export default function PageBanner({ page }) {
  return (
    <section className="bg-hero-gradient px-4 py-8 text-white sm:px-6 md:py-14 lg:px-8" aria-labelledby="page-title">
      <div className="mx-auto max-w-7xl">
        <span className="mb-5 inline-flex rounded-md bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-navy">{page.label}</span>
        <h1 id="page-title" className="max-w-5xl text-[28px] font-bold leading-[1.2] text-white md:text-[44px] md:leading-[1.15]">{page.title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">{page.description}</p>
        {page.path === site.pages.home.path && <div className="mt-6 flex flex-col gap-3 md:flex-row">
          {site.ui.applyHref && <Button href={site.ui.applyHref} variant="accent" className="min-h-[44px] w-full md:w-auto">{site.ui.apply}</Button>}
          <Link href={site.pages.fees.path} className="btn-base min-h-[44px] w-full border-2 border-white text-white hover:bg-white hover:text-navy md:w-auto">{site.ui.heroFees}</Link>
        </div>}
        {page.path !== "/" && <nav aria-label={site.ui.home} className="mt-7 text-sm text-white/80"><Link href="/" className="rounded-sm underline-offset-4 hover:text-accent hover:underline">{site.ui.home}</Link><span aria-hidden="true" className="mx-3">/</span><span aria-current="page">{page.title}</span></nav>}
      </div>
    </section>
  );
}
