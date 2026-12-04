import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AdmissionButton from "./AdmissionButton";


export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Global English Language & Computer Academy Bannu</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Empowering Minds, Shaping Futures - Professional computer courses and English language training in Bannu" />
        <link rel="icon" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon_io/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/favicon_io/apple-touch-icon.png" />
        <link rel="manifest" href="/favicon_io/site.webmanifest" />
      </Head>

      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <AdmissionButton />
    </div>
  );
}

