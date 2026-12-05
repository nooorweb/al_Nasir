import { motion } from "framer-motion";
import Link from "next/link";
import Head from "next/head";

export default function MOUDetails() {
    return (
        <>
            <Head>
                <title>Strategic MoU with USECS & Cisco - Global Academy</title>
            </Head>

            {/* MoU Header */}
            <div className="relative w-full h-[360px] md:h-[420px] overflow-hidden bg-gradient-to-br from-navy via-navy to-navy">

                <div className="absolute top-8 left-4 sm:left-8 z-30">
                    <Link
                        href="/"
                        className="inline-flex items-center text-white bg-black/50 hover:bg-navy backdrop-blur-md font-medium px-4 py-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl border border-white/10"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        Back to Home
                    </Link>
                </div>

                <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-3xl md:text-5xl lg:text-6xl font-bold text-white font-heading leading-tight max-w-5xl drop-shadow-2xl mb-6"
                    >
                        Strategic MoU with USECS & Cisco Networking Academy
                    </motion.h1>
                </div>
            </div>

            <div className="bg-surface min-h-screen py-section">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white shadow-xl overflow-hidden -mt-20 relative z-30"
                    >
                        <div className="p-8 md:p-12">
                            {/* Content */}
                            <div className="prose prose-lg text-body max-w-none">
                                <p className="font-semibold text-xl text-primary mb-6 leading-relaxed">
                                    Global English Language & Computer Academy, Bannu, has formally entered into a strategic Memorandum of Understanding (MoU) with University of Spoken English & Computer Sciences, the Official Partner of Cisco Networking Academy.
                                </p>
                                <p className="mb-6 leading-relaxed">
                                    The agreement was signed at the Growth Summit 2026 held at Serena Hotel on 14th February 2026.
                                </p>
                                <div className="bg-surface border-l-4 border-primary p-6 my-8 rounded-r-lg">
                                    <p className="italic text-primary m-0 font-medium">
                                        "This collaboration integrates our institution into the globally recognized Cisco NetAcad ecosystem, enabling the delivery of international certification pathways, industry-aligned curriculum, faculty development programs, and advanced digital skills training."
                                    </p>
                                </div>
                                <h3 className="text-2xl font-bold text-navy mb-4 font-heading">Our Commitment</h3>
                                <p className="mb-4">Through this partnership, we reaffirm our commitment to:</p>
                                <ul className="list-disc pl-6 space-y-2 mb-8 marker:text-primary">
                                    <li>Deliver globally accredited IT certifications</li>
                                    <li>Strengthen institutional capacity and academic quality</li>
                                    <li>Enhance youth employability and digital empowerment</li>
                                    <li>Contribute to regional digital transformation</li>
                                </ul>
                                <p className="font-medium text-navy border-t pt-6">
                                    This milestone represents a new chapter of global engagement, innovation, and excellence for our institution and the youth of our region.
                                </p>
                            </div>

                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
}
