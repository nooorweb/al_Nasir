import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "../data/site";

export default function PageBanner({ page }) {
  if (page.path === "/") {
    return (
      <section className="home-hero" aria-labelledby="page-title">
        <div className="editorial-wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><MapPin size={15} aria-hidden="true" />{page.label}</p>
            <h1 id="page-title">Speak English<br /><em>without fear.</em></h1>
            <p className="hero-intro">{page.intro}</p>
            <div className="hero-actions">
              <a className="btn-primary" href="#study-options">{site.ui.explorePrograms}<ArrowDown size={17} aria-hidden="true" /></a>
              <Link className="text-action" href={site.pages.fees.path}>{site.ui.heroFees}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="hero-plate">
            {/* Static responsive sources also work on hosts without an image optimizer. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-photo" src="/images/spoken-english-800.webp"
              srcSet="/images/spoken-english-480.webp 480w, /images/spoken-english-800.webp 800w, /images/spoken-english-1200.webp 1200w"
              sizes="(min-width: 1280px) 588px, (min-width: 800px) 46vw, (min-width: 640px) 580px, 90vw"
              width="1200" height="960" fetchPriority="high" alt="A silver microphone resting on two clothbound books, its golden cable curling across a blue tabletop." />
            <span className="voice-seal" aria-hidden="true" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-mast" aria-labelledby="page-title">
      <div className="editorial-wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">{site.ui.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
        <p className="eyebrow">{page.label}</p>
        <h1 id="page-title">{page.title}</h1>
        <p className="mast-summary">{page.description}</p>
      </div>
    </section>
  );
}
