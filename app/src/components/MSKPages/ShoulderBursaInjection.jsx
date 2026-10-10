import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/ShoulderBursaInjection/HeroSection.png';

const ShoulderBursaInjection = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Shoulder Bursal Injection & Biceps Tendon Simulator"
                subtitle=""
                description="Realistic MSK ultrasound-guided injection training. Build procedural confidence in a risk-free environment for accurate shoulder interventions."
                imageSrc={heroImg}
                actions={
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                        <Link
                            to="/book-a-demo"
                            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#1853f3] bg-white hover:bg-white/90 rounded-xl shadow-lg shadow-blue-950/15 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                        >
                            Submit Enquiry
                        </Link>
                        <Link
                            to="/download-brochure?productId=23&productName=Shoulder%20Bursal%20Injection%20%26%20Biceps%20Tendon%20Simulator"
                            className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-white/15 hover:bg-white hover:text-[#1853f3] border-2 border-white rounded-xl backdrop-blur-sm shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                        >
                            <svg className="w-5 h-5 mr-2 text-white group-hover:text-[#1853f3] transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download Brochure
                        </Link>
                    </div>
                }
            />

            {/* Overview Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-[#fafafa]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-purple-500 font-bold tracking-widest uppercase text-sm">OVERVIEW</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">About the Simulator</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Card 1 */}
                        <div className="bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900">What is the Shoulder Injection Simulator?</h3>
                            <p className="text-gray-500 leading-relaxed text-[15px]">
                                A high-fidelity anatomical phantom that enables ultrasound-guided procedural practice across key shoulder injection techniques, delivering realistic tissue feel and accurate imaging feedback.
                            </p>
                            <ul className="space-y-3 mt-2">
                                {[
                                    "Subacromial Bursa Injection",
                                    "Long Head of Biceps Tendon Injection",
                                    "Real-time needle guidance feedback",
                                    "Accurate ultrasound probe positioning"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-gray-600 text-[15px]">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Who Can Use It?</h3>
                            <p className="text-gray-500 leading-relaxed text-[15px]">
                                Designed for all healthcare professionals performing or learning ultrasound-guided shoulder interventions, from residents to experienced clinicians.
                            </p>
                            <ul className="space-y-3 mt-2">
                                {[
                                    "Orthopedic Surgeons",
                                    "Sports Medicine Specialists",
                                    "PM&R Physicians",
                                    "Pain Physicians",
                                    "Radiologists",
                                    "Medical Colleges & Training Programs"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-gray-600 text-[15px]">
                                        <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Banner Section */}
            <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-12 md:py-16 lg:py-20 px-6 text-center text-white">
                <div className="max-w-4xl mx-auto">
                    <span className="text-white/80 font-semibold tracking-wider uppercase text-sm mb-4 block">ONE SIMULATION</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Practice. Learn. Perform with Confidence.</h2>
                    <p className="text-lg text-white/90">
                        Simulation-based training reduces procedural errors and accelerates clinical competency for ultrasound-guided interventions.
                    </p>
                </div>
            </section>

            {/* Features & Key Benefits Cards Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-[#f4f7fb]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 lg:gap-10">
                    {/* Features Card */}
                    <div className="md:w-1/2 bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-200">
                        <span className="text-purple-600 font-bold tracking-wider uppercase text-sm flex items-center gap-2">
                            <span className="w-4 h-[1px] bg-purple-600"></span> FEATURES
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-6 lg:mb-8">Built to Last</h2>
                        <div className="space-y-4">
                            {["Medical-grade silicone", "Realistic tissue feel", "High-quality ultrasound imaging", "Durable construction", "Multi-user compatible"].map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-4 bg-[#f8f9fa] px-6 py-4 rounded-xl border border-gray-100">
                                    <div className="w-2.5 h-2.5 rounded-full bg-purple-500 shrink-0"></div>
                                    <span className="text-gray-700 font-medium text-[15px]">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Key Benefits Card */}
                    <div className="md:w-1/2 bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-200">
                        <span className="text-teal-500 font-bold tracking-wider uppercase text-sm flex items-center gap-2">
                            <span className="w-4 h-[1px] bg-teal-500"></span> KEY BENEFITS
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-6 lg:mb-8">Designed for Clinical Excellence</h2>
                        <div className="space-y-6">
                            {[
                                { title: "Realistic Anatomy", desc: "Accurately modeled shoulder structures for true-to-life practice" },
                                { title: "Ultrasound Compatible", desc: "Works with standard diagnostic ultrasound systems" },
                                { title: "Reusable Simulator", desc: "Durable construction for high-volume training programs" },
                                { title: "Accurate Needle Guidance", desc: "Trains correct approach angles and target depths" },
                                { title: "Procedural Confidence", desc: "Improves first-pass success rates in clinical settings" },
                            ].map((benefit, idx) => (
                                <div key={idx} className="flex gap-4 items-start">
                                    <div className="w-6 h-6 rounded-md bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 mt-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-gray-900 font-bold text-[16px]">{benefit.title}</h4>
                                        <p className="text-gray-500 text-[14px] mt-0.5">{benefit.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <BelowComp
                title="Ready to Improve Your MSK Skills?"
                description="Contact our team to schedule a hands-on demonstration of the Shoulder Bursal Injection & Biceps Tendon Simulator at your institution."
            />
        </div>
    );
};

export default ShoulderBursaInjection;
