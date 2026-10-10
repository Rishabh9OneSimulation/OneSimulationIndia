import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/Ganglion/HeroSection.png';
import image2 from '../../assets/MSK_Intervention_Inject/Ganglion/Image2.png';
import image3 from '../../assets/MSK_Intervention_Inject/Ganglion/Image3.png';

const Ganglion = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Wrist – Ganglion Cyst"
                description="A realistic ultrasound-guided MSK simulator for accurate wrist ganglion cyst aspiration and injection training."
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
                            to="/download-brochure?productId=26&productName=Wrist%20%E2%80%93%20Ganglion%20Cyst"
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
            <section className="pt-16 lg:pt-20 pb-8 lg:pb-10 px-6 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
                    <div className="lg:w-1/2 space-y-6">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
                            Why Learn Wrist Ganglion<br className="hidden lg:block" /> Cyst Procedures?
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            Ultrasound-guided ganglion cyst aspiration and injection require precise anatomical understanding and accurate needle placement. This simulator enables clinicians to develop confidence through realistic, repeatable hands-on practice.
                        </p>
                        <ul className="text-gray-500 space-y-2 mt-4 text-base">
                            <li className="flex items-center gap-3">
                                <span className="w-1 h-1 rounded-full bg-gray-500"></span> Improve wrist anatomy recognition
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1 h-1 rounded-full bg-gray-500"></span> Practice ultrasound-guided aspiration
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1 h-1 rounded-full bg-gray-500"></span> Enhance needle placement accuracy
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1 h-1 rounded-full bg-gray-500"></span> Increase procedural confidence
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1 h-1 rounded-full bg-gray-500"></span> Safe simulation-based learning
                            </li>
                        </ul>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <img src={image2} alt="Ultrasound procedure" className="w-full rounded-2xl shadow-sm object-cover" />
                    </div>
                </div>
            </section>

            {/* Everything You Need to Know */}
            <section className="pt-8 lg:pt-10 pb-8 lg:pb-12 px-6 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-12">
                        Everything You Need to Know
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-4">
                        {/* Card 1 */}
                        <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-[0_0_15px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-xl bg-[#e6fbff] flex items-center justify-center text-[#2fd7f6]">
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11v6M9 14h6" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">What is the Simulator?</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                The Wrist – Ganglion Cyst is designed for realistic ultrasound-guided training of wrist ganglion cyst procedures.
                            </p>
                            <div className="mt-2">
                                <h4 className="text-[11px] font-bold text-gray-900 uppercase tracking-wider mb-4">Supports Practice For:</h4>
                                <ul className="space-y-3">
                                    {['Ganglion Cyst Aspiration', 'Ultrasound-Guided Injection', 'Needle Guidance', 'Probe Positioning'].map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-sm text-gray-600 font-semibold">
                                            <div className="w-5 h-5 rounded-full bg-[#e6fbff] text-[#2fd7f6] flex items-center justify-center shrink-0">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-[0_0_15px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col gap-6">
                            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-500">
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Who Can Use It?</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 mt-2">
                                {[
                                    'Orthopedic Surgeons', 'Hand Surgeons',
                                    'Sports Medicine Physicians', 'Pain Specialists',
                                    'PM&R Specialists', 'Radiologists',
                                    'Medical Colleges', 'Simulation Training Centers'
                                ].map((user, idx) => (
                                    <div key={idx} className="flex items-center gap-3 text-sm text-gray-600 font-semibold">
                                        <div className="w-5 h-5 rounded-full bg-[#e6fbff] text-[#2fd7f6] flex items-center justify-center shrink-0">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                        {user}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gradient Banner */}
            <div className="w-full bg-gradient-to-r from-[#17c8d7] to-[#642cdb] py-12 lg:py-16 px-6 text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
                    "Develop Precision. Build Confidence.<br className="hidden md:block" /> Practice Safely."
                </h2>
                <p className="text-white/80 text-sm mt-4">ONE Simulation — Advancing Medical Education Through Realistic Training</p>
            </div>

            {/* Why Choose It Section */}
            <section className="py-12 lg:py-16 px-6 lg:px-20 bg-[#fafafa]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-20 items-center bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-gray-100">
                    <div className="md:w-1/2">
                        <img src={image3} alt="Hand with syringe" className="w-full rounded-2xl shadow-sm object-cover" />
                    </div>

                    <div className="md:w-1/2 space-y-6">
                        <div>
                            <span className="text-[#8c52ff] text-[15px] font-medium tracking-wide">Why Choose It</span>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">Key Benefits</h2>
                        </div>
                        <ul className="text-gray-600 space-y-2 mt-4 text-[15px]">
                            {['Realistic joint anatomy', 'Ultrasound compatible', 'Accurate tissue feel', 'Excellent needle visualization', 'Repeatable practice', 'Reusable simulator'].map((benefit, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <span className="w-1 h-1 rounded-full bg-gray-500 shrink-0"></span> {benefit}
                                </li>
                            ))}
                        </ul>

                        <div className="pt-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Features</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    'Medical-grade silicone construction',
                                    'Realistic CMC joint anatomy',
                                    'Needle compatible'
                                ].map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-3 bg-white px-4 py-3 rounded-[10px] border border-gray-100 shadow-[0_0_10px_rgba(0,0,0,0.03)]">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#1da1f2] shrink-0"></div>
                                        <span className="text-[#4a4a4a] text-[11px] font-bold leading-tight">{feature}</span>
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

export default Ganglion;
