import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ShieldCheck, ShieldX } from "lucide-react";
import { catalogRequest } from "../../utils/catalog-server";
import { lookupCertificate } from "../../utils/certificate-verification.mjs";

function certificateDate(value) {
  if (!value) return "Not recorded";
  const date = new Date(`${value}T00:00:00+05:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-PK", { timeZone: "Asia/Karachi" });
}

export default function CertificateVerificationPage({ certificateNumber, state, certificate }) {
  const verified = state === "verified";
  const unavailable = state === "unavailable";
  const details = verified ? [
    ["Certificate number", certificate.certificate_number],
    ["Enrollment number", certificate.enrollment_reference],
    ["Student", certificate.student_name],
    ["Father / guardian", certificate.father_name],
    ["Course", certificate.course_title],
    ["Duration", certificate.course_duration],
    ["Issue date", certificateDate(certificate.issued_date)],
  ].filter(([, value]) => value) : [];

  return <>
    <Head>
      <title>Certificate verification | Al-Nasr Academy</title>
      <meta name="description" content="Check whether an Al-Nasr English Language Academy certificate has been issued."/>
      <meta name="robots" content="noindex,nofollow"/>
    </Head>
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link href="/" className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <ArrowLeft aria-hidden="true" className="h-4 w-4"/>Al-Nasr main website
      </Link>
      <div className="theme-card overflow-hidden p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Certificate verification</p>
        <div className="mt-5 flex items-start gap-4">
          {verified ? <ShieldCheck aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 text-green-700"/> : unavailable ? <AlertCircle aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 text-amber-700"/> : <ShieldX aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 text-red-700"/>}
          <div>
            <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              {verified ? "Verified certificate" : unavailable ? "Verification temporarily unavailable" : "Certificate not verified"}
            </h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-body">
              {verified
                ? "This certificate number matches an issued record in the Al-Nasr Academy system."
                : unavailable
                  ? "We could not reach the verification service. Please try again shortly."
                  : "No issued certificate matches this number. Check the printed certificate number or contact the academy."}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-surface px-4 py-3 text-sm">
          <span className="font-semibold text-navy">Submitted number: </span>
          <span className="break-all font-mono">{certificateNumber}</span>
        </div>

        {verified && <dl className="mt-7 grid gap-4 sm:grid-cols-2">
          {details.map(([label, value]) => <div key={label} className="rounded-xl border border-card-border bg-white p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-mutedText">{label}</dt>
            <dd className="mt-2 break-words font-medium text-navy">{value}</dd>
          </div>)}
        </dl>}

        <p className={`mt-7 rounded-xl border p-4 text-sm leading-relaxed ${verified ? "border-green-200 bg-green-50 text-green-900" : unavailable ? "border-amber-200 bg-amber-50 text-amber-900" : "border-red-200 bg-red-50 text-red-900"}`} role="status">
          {verified ? "Verified against an issued Al-Nasr certificate record." : unavailable ? "No validity decision was made because the service is unavailable." : "This number could not be matched to an issued certificate."}
        </p>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-card-border pt-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-xl font-bold text-navy">Affiliated with Cisco</h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-body">
              Al-Nasr English Language Academy is proud to be affiliated with Cisco.
            </p>
          </div>
          <div className="flex shrink-0 items-center justify-center rounded-xl border border-card-border bg-white px-5 py-3.5 shadow-sm">
            <Image
              src="/images/cisco-logo.png"
              alt="Cisco logo"
              width={738}
              height={390}
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>
        </div>
      </div>
    </section>
  </>;
}

export async function getServerSideProps({ params, res }) {
  res.setHeader("Cache-Control", "no-store, private");
  const certificateNumber = String(params.certificateNumber || "");
  const result = await lookupCertificate(certificateNumber, catalogRequest);
  if (result.state === "unavailable") res.statusCode = 503;
  return { props: { certificateNumber, state: result.state, certificate: result.certificate || null } };
}
