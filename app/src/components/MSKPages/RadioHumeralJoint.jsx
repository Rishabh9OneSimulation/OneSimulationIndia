import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/RadioHumeralJoint/HeroSection.png';

const RadioHumeralJoint = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Radio Humeral Joint & Tennis Elbow Simulator"
                subtitle=""
                description="Realistic ultrasound-guided MSK intervention simulator for Radio Humeral Joint and Lateral Epicondyle (Tennis Elbow) injection training."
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
                            to="/download-brochure?productId=24&productName=Radio%20Humeral%20Joint%20%26%20Tennis%20Elbow%20Simulator"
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

            {/* Why Learn Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-[#fafafa]">
                <div className="max-w-5xl mx-auto text-center space-y-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Why Learn Radio Humeral Joint & Tennis Elbow Injection?
                    </h2>
                    <p className="text-gray-600 text-[16px] md:text-lg leading-relaxed max-w-4xl mx-auto">
                        Ultrasound-guided injections around the elbow require precise anatomical identification and accurate needle placement. This simulator provides a safe environment to practice essential MSK procedures before treating real patients.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 max-w-3xl mx-auto text-left">
                        {[
                            "Develops needle guidance skills",
                            "Builds clinician confidence",
                            "Enhances injection accuracy",
                            "Safe hands-on simulation training"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <span className="text-gray-700 font-medium text-[16px]">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Overview Cards Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Card 1 */}
                        <div className="bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900">What is the Simulator?</h3>
                            <p className="text-gray-500 leading-relaxed text-[15px]">
                                The Radio Humeral Joint & Tennis Elbow Simulator is designed for realistic ultrasound-guided training of elbow interventions.
                            </p>
                            <div className="mt-2">
                                <span className="text-blue-600 font-bold tracking-widest uppercase text-xs">SUPPORTS PRACTICE FOR:</span>
                                <ul className="space-y-3 mt-4">
                                    {[
                                        "Radio Humeral Joint Injection",
                                        "Tennis Elbow (Lateral Epicondyle) Injection",
                                        "Needle Tracking",
                                        "Ultrasound Probe Positioning"
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-gray-600 text-[15px]">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Who Can Use It?</h3>
                            <p className="text-gray-500 leading-relaxed text-[15px]">
                                Designed for a wide range of healthcare professionals and institutions requiring high-fidelity MSK ultrasound training.
                            </p>
                            <ul className="space-y-3 mt-4">
                                {[
                                    "Orthopedic Surgeons",
                                    "Sports Medicine Physicians",
                                    "Pain Specialists",
                                    "PM&R Specialists",
                                    "Radiologists",
                                    "Medical Colleges",
                                    "Simulation Labs"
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
            <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-16 md:py-16 px-6 text-center text-white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-32l md:text-3xl lg:text-4xl font-bold">
                        "Master Elbow Ultrasound-Guided Interventions with Confidence."
                    </h2>
                </div>
            </section>

            {/* Features & Key Benefits Cards Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-[#f4f7fb]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 lg:gap-10">
                    {/* Key Benefits Card */}
                    <div className="md:w-1/2 bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 lg:mb-8">Key Benefits</h2>
                        <div className="space-y-4">
                            {[
                                "Realistic elbow anatomy",
                                "Ultrasound compatible",
                                "Accurate tissue feel",
                                "Excellent needle visibility",
                                "Repeatable hands-on practice",
                                "Reusable simulator"
                            ].map((benefit, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span className="text-gray-700 text-[15px]">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Features Card */}
                    <div className="md:w-1/2 bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 lg:mb-8">Features</h2>
                        <div className="space-y-4">
                            {[
                                "Medical-grade silicone construction",
                                "Realistic Radio Humeral Joint anatomy",
                                "Tennis Elbow intervention practice",
                                "High-quality ultrasound imaging",
                                "Durable design",
                                "Portable and lightweight"
                            ].map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0"></div>
                                    <span className="text-gray-700 text-[15px]">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <BelowComp
                title="Advance Your MSK Ultrasound Skills"
                description="Experience realistic elbow intervention training with the Radio Humeral Joint & Tennis Elbow Simulator."
            />
        </div>
    );
};

export default RadioHumeralJoint;
