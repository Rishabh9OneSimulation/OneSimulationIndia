import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/AC Joint/HeroSection.png';
import image2 from '../../assets/MSK_Intervention_Inject/AC Joint/Image2.png';

const ACJoint = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Glenohumeral Joint & AC Joint"
                subtitle="Master Shoulder Joint Interventions with Precision."
                description="Develop confidence in ultrasound-guided Glenohumeral and AC Joint procedures through realistic simulation. Practice accurate needle placement, joint targeting, and ultrasound-guided injection techniques in a safe and repeatable environment."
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
                            to="/download-brochure?productId=22&productName=Glenohumeral%20Joint%20%26%20AC%20Joint"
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

            {/* Why Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">
                    <div className="lg:w-1/2 space-y-6">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
                            WHY — The Need for Precision in<br/>Glenohumeral Joint & AC Joint
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            The shoulder is one of the most anatomically complex regions in musculoskeletal medicine. Between the glenohumeral joint's deep articulation and the compact AC joint, operators must translate two-dimensional ultrasound imagery into precise three-dimensional needle navigation.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Small deviations in trajectory or depth can miss the intra-articular target, reduce therapeutic effect, or cause patient discomfort. Realistic simulation closes that gap—allowing clinicians to build tactile memory, sonographic understanding, and procedural confidence before touching a patient.
                        </p>
                    </div>
                    <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-0">
                        <img src={image2} alt="Shoulder Phantoms" className="w-full h-full lg:absolute lg:inset-0 rounded-2xl shadow-lg object-cover" />
                    </div>
                </div>
            </section>

            {/* Barriers Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-slate-50/50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-10">
                        The barriers to confident shoulder intervention.
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Difficult shoulder anatomy</h3>
                            <p className="text-gray-500">Complex layering of bone, muscle and capsule.</p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Limited procedural exposure</h3>
                            <p className="text-gray-500">Trainees rarely get enough live shoulder cases.</p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Needle visualization</h3>
                            <p className="text-gray-500">Maintaining needle-beam alignment is demanding.</p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Hand-eye coordination</h3>
                            <p className="text-gray-500">Simultaneous probe control and needle steering.</p>
                        </div>

                        {/* Card 5 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Incorrect needle trajectory</h3>
                            <p className="text-gray-500">Small angle errors miss the intra-articular target.</p>
                        </div>

                        {/* Card 6 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Lack of repeatable practice</h3>
                            <p className="text-gray-500">Live patients don't allow structured repetition.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features & Benefits Section */}
            <section className="py-16 lg:py-20 px-6 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
                    {/* Features */}
                    <div className="md:w-1/2 space-y-8">
                        <div>
                            <span className="text-purple-600 text-sm font-bold tracking-wider uppercase">— FEATURES</span>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">Built to Last</h2>
                        </div>
                        <div className="space-y-4">
                            {["Medical-grade silicone", "Realistic tissue feel", "High-quality ultrasound imaging", "Durable construction", "Multi-user compatible"].map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-4 bg-gray-50 px-6 py-4 rounded-xl border border-gray-100 shadow-sm">
                                    <div className="w-2.5 h-2.5 rounded-full bg-purple-500 shrink-0"></div>
                                    <span className="text-gray-700 font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Benefits */}
                    <div className="md:w-1/2 space-y-8 mt-12 md:mt-0">
                        <div>
                            <span className="text-cyan-500 text-sm font-bold tracking-wider uppercase">— KEY BENEFITS</span>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">Designed for Clinical Excellence</h2>
                        </div>
                        <div className="space-y-8 pt-2">
                            {[
                                { title: "Realistic Anatomy", desc: "Accurately modeled shoulder structures for true-to-life practice" },
                                { title: "Ultrasound Compatible", desc: "Works with standard diagnostic ultrasound systems" },
                                { title: "Reusable Simulator", desc: "Durable construction for high-volume training programs" },
                                { title: "Accurate Needle Guidance", desc: "Trains correct approach angles and target depths" },
                                { title: "Procedural Confidence", desc: "Improves first-pass success rates in clinical settings" },
                            ].map((benefit, idx) => (
                                <div key={idx} className="flex gap-5 items-start">
                                    <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 mt-0.5">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-gray-900 font-bold text-lg">{benefit.title}</h4>
                                        <p className="text-gray-500 mt-1">{benefit.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <BelowComp 
                title="Build confidence before real procedures."
                description="Train repeatedly with realistic ultrasound-guided shoulder simulation designed to improve precision, confidence, and procedural success."
            />
        </div>
    );
};

export default ACJoint;
