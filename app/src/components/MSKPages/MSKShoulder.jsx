import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/MSK Shoulder/HeroSection.png';

const MSKShoulder = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Icons for "Why Need This Procedure?"
    const TargetIcon = () => (
        <svg className="w-7 h-7 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="1" strokeWidth="2" />
        </svg>
    );

    const DropIcon = () => (
        <svg className="w-7 h-7 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21a6 6 0 006-6c0-4.5-6-11-6-11S6 10.5 6 15a6 6 0 006 6z" />
        </svg>
    );

    const ShieldIcon = () => (
        <svg className="w-7 h-7 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4" />
        </svg>
    );

    const PulseIcon = () => (
        <svg className="w-7 h-7 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
    );

    // Icons for "Simulator Features"
    const BriefcaseIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="5" y="8" width="14" height="12" rx="2" strokeWidth="1.5" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" />
        </svg>
    );

    const ScreenIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="12" rx="2" strokeWidth="1.5" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 20h8m-4-4v4M9 10h.01M13 10h.01" />
        </svg>
    );

    const SyringeIcon = () => (
        <svg className="w-6 h-6 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
        </svg>
    );

    const InfinityIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 8a4 4 0 100 8h8a4 4 0 100-8H8z" />
        </svg>
    );

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="MSK Shoulder – Calcium Barbotage Simulator"
                description="Master ultrasound-guided ankle procedures through realistic anatomy, interactive simulation, and precision needle guidance for safe and effective clinical practice."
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
                            to="/download-brochure?productId=30&productName=MSK%20Shoulder%20%E2%80%93%20Calcium%20Barbotage"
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

            {/* A Realistic Environment for Procedural Mastery Section */}
            <section className="py-12 lg:py-16 px-5 lg:px-20 bg-white">
                <div className="max-w-5xl mx-auto text-center space-y-4">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                        A Realistic Environment for Procedural Mastery
                    </h2>
                    <p className="text-gray-500 text-[15px] sm:text-[16px] leading-relaxed max-w-4xl mx-auto">
                        The Calcium Barbotage Simulator provides a realistic environment to practice ultrasound-guided treatment of calcific tendinitis. Learners can identify calcium deposits, optimize probe positioning, guide the needle accurately, perform saline lavage, aspirate calcific material, and complete the procedure safely — all within an immersive simulation environment.
                    </p>
                </div>
            </section>

            {/* Why Need This Procedure? Section */}
            <section className="pb-14 lg:pb-20 px-5 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-8 lg:mb-12">
                        Why Need This Procedure?
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[24px] p-6 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#e6f9fa] flex items-center justify-center shrink-0">
                                <TargetIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg leading-snug mb-2">
                                    Precise Needle Placement
                                </h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">
                                    Ultrasound guidance improves targeting accuracy during ankle interventions, reducing procedure time and improving patient outcomes.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[24px] p-6 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#f5f3ff] flex items-center justify-center shrink-0">
                                <DropIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg leading-snug mb-2">
                                    Pain Relief
                                </h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">
                                    Treats chronic ankle pain caused by tendon, ligament, or joint disorders through targeted therapeutic interventions.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[24px] p-6 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#e6f9fa] flex items-center justify-center shrink-0">
                                <ShieldIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg leading-snug mb-2">
                                    Improved Safety
                                </h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">
                                    Real-time imaging minimizes the risk of injury to nerves, vessels, and surrounding tissues during every procedure.
                                </p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[24px] p-6 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#f5f3ff] flex items-center justify-center shrink-0">
                                <PulseIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg leading-snug mb-2">
                                    Faster Recovery
                                </h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">
                                    Minimally invasive procedures promote quicker recovery and better patient outcomes with less tissue disruption.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Simulator Features Section */}
            <section className="py-14 lg:py-20 px-5 lg:px-20 bg-gradient-to-r from-[#06c4d1] via-[#4d66e7] to-[#7f26e5] text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-10 lg:mb-12 space-y-3">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white">
                            Simulator Features
                        </h2>
                        <p className="text-white/90 text-[15px] sm:text-[16px] max-w-2xl mx-auto leading-relaxed">
                            Purpose-built simulation technology developed with ultrasound experts and clinical educators.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                        {/* Card 1 */}
                        <div className="bg-white rounded-[20px] p-5 lg:p-6 shadow-md flex items-start gap-4 text-left">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f5f3ff] flex items-center justify-center shrink-0">
                                <BriefcaseIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[15px] lg:text-[16px] mb-1.5">
                                    Multiple Clinical Cases
                                </h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed">
                                    Diverse patient scenarios including pathological conditions and anatomic variations.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-[20px] p-5 lg:p-6 shadow-md flex items-start gap-4 text-left">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f5f3ff] flex items-center justify-center shrink-0">
                                <ScreenIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[15px] lg:text-[16px] mb-1.5">
                                    Real-time Ultrasound Imaging
                                </h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed">
                                    Simulated ultrasound with realistic artifacts, gain, depth, and frequency controls.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-[20px] p-5 lg:p-6 shadow-md flex items-start gap-4 text-left">
                            <div className="w-12 h-12 rounded-[12px] bg-[#e6f9fa] flex items-center justify-center shrink-0">
                                <SyringeIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[15px] lg:text-[16px] mb-1.5">
                                    Needle Tracking
                                </h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed">
                                    Precise in-plane and out-of-plane needle visualization with haptic-style feedback.
                                </p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white rounded-[20px] p-5 lg:p-6 shadow-md flex items-start gap-4 text-left">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f5f3ff] flex items-center justify-center shrink-0">
                                <InfinityIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[15px] lg:text-[16px] mb-1.5">
                                    Unlimited Practice Sessions
                                </h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed">
                                    Practice anytime with no consumable costs, enabling mastery through repetition.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <BelowComp
                title="Master Ultrasound-Guided Calcium Barbotage with Confidence"
                description="Improve procedural accuracy and build clinical confidence through realistic simulation-based training — validated by MSK experts worldwide."
                buttonText="Submit Enquiry"
                buttonLink="/book-a-demo"
            />
        </div>
    );
};

export default MSKShoulder;
