import SectionTitle from "./SectionTitle";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MOUSection() {
    return (
        <section className="py-section bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-stretch gap-12">
                    {/* MoU Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        viewport={{ once: true }}
                        className="w-full flex"
                    >
                        <div className="theme-card p-6 md:p-8 flex flex-col justify-center h-full w-full">
                            <SectionTitle align="left" title={<> Strategic MoU with <span className="text-primary">USECS & Cisco Networking Academy</span> </>} className="mb-6" />
                            <p className="text-body text-lg mb-6 leading-relaxed">
                                Global English Language & Computer Academy, Bannu, has formally entered into a strategic Memorandum of Understanding (MoU) with University of Spoken English & Computer Sciences, the Official Partner of Cisco Networking Academy.
                            </p>
                            <p className="text-body mb-8">
                                The agreement was signed at the Growth Summit 2026 held at Serena Hotel on 14th February 2026. This collaboration integrates our institution into the globally recognized Cisco NetAcad ecosystem.
                            </p>

                            <div className="mt-auto">
                                <Link
                                    href="/mou-details"
                                    className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-navy md:py-4 md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    View Details
                                    <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
