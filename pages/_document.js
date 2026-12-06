import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#FAF9F5" />
      </Head>
      <body className="bg-surface text-body antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
