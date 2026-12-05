import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { MessageCircle } from "lucide-react";
import { site } from "../data/site";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Head>
        <title>{site.name}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={site.goal} key="description" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>
      <a href="#main-content" className="sr-only z-50 rounded-full bg-white px-5 py-3 text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {site.ui.skipLink}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
      <Footer />
      {site.contact.whatsapp && <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} aria-label="Contact Al-Nasr on WhatsApp" className="fixed bottom-5 right-5 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-4 py-3 font-semibold text-white shadow-floating hover:bg-navy"><MessageCircle aria-hidden="true" className="h-5 w-5" /><span className="hidden sm:inline">WhatsApp</span></a>}
    </div>
  );
}
