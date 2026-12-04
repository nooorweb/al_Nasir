import "../styles/globals.css";
import Layout from "../components/Layout";
import { Lexend } from "next/font/google";
import { MotionConfig } from "framer-motion";

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-lexend",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${lexend.variable} font-sans`}>
      <MotionConfig reducedMotion="user">
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </MotionConfig>
    </div>
  );
}


