import Head from "next/head";
import { useRouter } from "next/router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppIcon from "./WhatsAppIcon";
import { site } from "../data/site";

export default function Layout({ children }) {
  const { pathname } = useRouter();
  const whatsappUrl = site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`
    : "";
  const showFloatingWhatsapp = Boolean(whatsappUrl) && pathname !== site.pages.admission.path;

  return (
    <div className="flex min-h-screen flex-col bg-surface text-body">
      <Head>
        <title>{site.name}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={site.goal} key="description" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-floating focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {site.ui.skipLink}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="under-development-heading"
        className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-md"
      >
        <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-navy p-8 text-center text-white shadow-editorial sm:p-12">
          <span className="inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-navy">
            Notice
          </span>
          <h1
            id="under-development-heading"
            className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Website Under Development
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            This website is currently under development and is temporarily unavailable.
            Please check back soon.
          </p>
        </div>
      </div>
      {showFloatingWhatsapp && (
        <a
          href={whatsappUrl}
          aria-label="Contact Al-Nasr on WhatsApp"
          title="Contact Al-Nasr on WhatsApp"
          className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-navy text-accent shadow-floating transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-white"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
      )}
    </div>
  );
}
