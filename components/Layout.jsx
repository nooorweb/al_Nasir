import Head from "next/head";
import { useRouter } from "next/router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { MessageCircle } from "lucide-react";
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
      {showFloatingWhatsapp && (
        <a
          href={whatsappUrl}
          aria-label="Contact Al-Nasr on WhatsApp"
          title="Contact Al-Nasr on WhatsApp"
          className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-navy text-accent shadow-floating transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-white"
        >
          <MessageCircle aria-hidden="true" className="h-5 w-5" />
        </a>
      )}
    </div>
  );
}
