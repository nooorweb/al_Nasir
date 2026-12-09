import "../styles/globals.css";
import Layout from "../components/Layout";
import { Bricolage_Grotesque, Lexend } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { CatalogProvider } from "../components/CourseCatalog";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-bricolage",
});

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-lexend",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${bricolage.variable} ${lexend.variable} font-sans`}>
      <MotionConfig reducedMotion="user">
        <CatalogProvider initialCourses={pageProps.catalog}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
        </CatalogProvider>
      </MotionConfig>
    </div>
  );
}
