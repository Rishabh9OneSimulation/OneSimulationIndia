import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/CMC Joint Simulator/HeroSection.jpg';
import img2 from '../../assets/MSK_Intervention_Inject/CMC Joint Simulator/Image2.jpg';
import img3 from '../../assets/MSK_Intervention_Inject/CMC Joint Simulator/Image3.jpg';

const CMCJointSimulator = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Intra-Articular Injection & CMC Joint Simulator"
                subtitle=""
                description="A realistic MSK ultrasound-guided simulator designed for precise intra-articular and first carpometacarpal (CMC) joint injection training."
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
                            to="/download-brochure?productId=25&productName=Intra-Articular%20Injection%20%26%20CMC%20Joint%20Simulator"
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
            <section className="py-16 lg:py-24 px-6 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-1/2 space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            Why Learn Intra-Articular & CMC Joint Injection?
                        </h2>
                        <p className="text-gray-600 text-[16px] md:text-lg leading-relaxed">
                            Accurate joint injections require excellent anatomical knowledge, ultrasound guidance, and precise needle placement. This simulator enables clinicians to practice safely and repeatedly before performing procedures on patients.
                        </p>
                        <ul className="space-y-2 pt-2">
                            {[
                                "Improve anatomical understanding",
                                "Develop ultrasound-guided injection skills",
                                "Enhance needle placement accuracy",
                                "Increase procedural confidence",
                                "Safe simulation-based learning"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-gray-600 text-[16px]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-600 shrink-0"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:w-1/2 w-full mt-8 lg:mt-0">
                        <img src={img2} alt="Training with CMC Joint Simulator" className="w-full aspect-[4/3] md:aspect-[3/2] lg:aspect-[4/3] rounded-2xl shadow-lg object-cover" />
                    </div>
                </div>
            </section>

            {/* Overview Cards Section */}
            <section className="py-16 lg:py-24 px-6 lg:px-20 bg-[#fafafa]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 lg:mb-16">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">Everything You Need to Know</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Card 1 */}
                        <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900">What is the Simulator?</h3>
                            <p className="text-gray-500 leading-relaxed text-[15px]">
                                The Intra-Articular Injection & CMC Joint Simulator provides realistic ultrasound-guided training for hand and wrist joint interventions.
                            </p>
                            <div className="mt-2">
                                <span className="text-gray-400 font-semibold tracking-widest uppercase text-xs">SUPPORTS PRACTICE FOR:</span>
                                <ul className="space-y-3 mt-4">
                                    {[
                                        "First CMC Joint Injection",
                                        "Intra-Articular Joint Injection",
                                        "Needle Guidance",
                                        "Ultrasound Probe Positioning"
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-gray-600 text-[15px]">
                                            <svg className="w-4 h-4 text-teal-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Who Can Use It?</h3>
                            <p className="text-gray-500 leading-relaxed text-[15px]">
                                Designed for a broad range of medical professionals and institutions focused on musculoskeletal intervention training.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mt-2">
                                {[
                                    "Orthopedic Surgeons",
                                    "Sports Medicine Physicians",
                                    "Pain Specialists",
                                    "Rheumatologists",
                                    "PM&R Specialists",
                                    "Radiologists",
                                    "Medical Colleges",
                                    "Simulation Training Centers"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 text-gray-600 text-[15px]">
                                        <svg className="w-4 h-4 text-teal-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                        <span className="truncate">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Banner Section */}
            <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-12 md:py-16 lg:py-20 px-6 text-center text-white">
                <div className="max-w-4xl mx-auto">
                    <span className="text-white/80 font-semibold tracking-wider uppercase text-sm mb-4 block">ONE SIMULATION</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                        Practice with Precision. Perform with Confidence.
                    </h2>
                    <p className="text-lg text-white/90">
                        Simulation-based training reduces procedural errors and accelerates clinical competency for ultrasound-guided interventions.
                    </p>
                </div>
            </section>

            {/* Benefits & Features Image Section */}
            <section className="py-16 lg:py-24 px-6 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="lg:w-1/2 order-2 lg:order-1">
                        <img src={img3} alt="Key Benefits and Features" className="w-full rounded-2xl shadow-xl object-cover" />
                    </div>
                    
                    <div className="lg:w-1/2 order-1 lg:order-2 space-y-10">
                        {/* Benefits */}
                        <div>
                            <span className="text-purple-600 font-medium text-lg mb-2 block">Why Choose It</span>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Key Benefits</h2>
                            <ul className="space-y-2">
                                {[
                                    "Realistic joint anatomy",
                                    "Ultrasound compatible",
                                    "Accurate tissue feel",
                                    "Excellent needle visualization",
                                    "Repeatable practice",
                                    "Reusable simulator"
                                ].map((benefit, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-gray-600 text-[16px]">
                                        <span className="w-1 h-1 rounded-full bg-gray-500 shrink-0"></span>
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Features */}
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Features</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    "Medical-grade silicone construction",
                                    "Realistic CMC joint anatomy",
                                    "Needle compatible"
                                ].map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5"></div>
                                        <span className="text-gray-700 text-[14px] font-medium leading-snug">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <BelowComp
                title="Advance Your MSK Ultrasound Skills"
                description="Train with confidence using realistic simulation technology from ONE Simulation."
            />
        </div>
    );
};

export default CMCJointSimulator;
