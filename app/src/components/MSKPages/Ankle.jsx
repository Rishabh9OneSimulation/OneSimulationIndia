import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/Ankle/HeroSection.png';

const Ankle = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Icons for "Why Need This Procedure?"
    const TargetIcon = () => (
        <svg className="w-7 h-7 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" strokeWidth="1.5"/>
            <circle cx="12" cy="12" r="4" strokeWidth="1.5"/>
            <circle cx="12" cy="12" r="1" strokeWidth="2"/>
        </svg>
    );
    const HeartbeatIcon = () => (
        <svg className="w-7 h-7 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.5 12h3l2.5-6 4.5 12 3-6h2"/>
        </svg>
    );
    const ShieldIcon = () => (
        <svg className="w-7 h-7 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4m0 4h.01"/>
        </svg>
    );
    const LightningIcon = () => (
        <svg className="w-7 h-7 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
    );

    // Icons for "Simulator Features"
    const BoneIcon = () => (
        <svg className="w-6 h-6 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
        </svg>
    );
    const ScreenIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="12" rx="2" strokeWidth="1.5"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 20h8m-4-4v4M9 10h.01M13 10h.01"/>
        </svg>
    );
    const SyringeIcon = () => (
        <svg className="w-6 h-6 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"/>
        </svg>
    );
    const BriefcaseIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="5" y="8" width="14" height="12" rx="2" strokeWidth="1.5"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/>
        </svg>
    );
    const InfinityIcon = () => (
        <svg className="w-7 h-7 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 8a4 4 0 100 8h8a4 4 0 100-8H8z"/>
        </svg>
    );

    // Icons for "Clinical Applications"
    const UserIcon = () => (
        <svg className="w-6 h-6 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>
    );
    const MedBagIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="4" y="7" width="16" height="13" rx="2" strokeWidth="1.5"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11v4m-2-2h4m-4-6V5a2 2 0 012-2h0a2 2 0 012 2v2"/>
        </svg>
    );
    const DropIcon = () => (
        <svg className="w-6 h-6 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21a6 6 0 006-6c0-4.5-6-11-6-11S6 10.5 6 15a6 6 0 006 6z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 13v4m-2-2h4"/>
        </svg>
    );
    const ClockIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" strokeWidth="1.5"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 7v5l3 3"/>
        </svg>
    );
    const ChartIcon = () => (
        <svg className="w-6 h-6 text-[#2fd7f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3v18h18M7 14l4-4 4 4 5-9"/>
        </svg>
    );
    const DocIcon = () => (
        <svg className="w-6 h-6 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="5" y="4" width="14" height="16" rx="2" strokeWidth="1.5"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 9h6m-6 4h6m-6 4h4"/>
        </svg>
    );

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Ankle"
                description="Master ultrasound-guided ankle procedures through realistic simulation, interactive learning, and precise needle guidance."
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
                            to="/download-brochure?productId=29&productName=Ankle"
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

            {/* Why Need This Procedure? Section */}
            <section className="py-10 lg:py-16 px-5 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-8 lg:mb-10">
                        Why Need This Procedure?
                    </h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[20px] p-5 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#f4fbff] flex items-center justify-center shrink-0">
                                <TargetIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[18px] lg:text-xl leading-snug mb-3">Accurate Needle<br/>Placement</h3>
                                <p className="text-gray-500 text-[15px] leading-relaxed">
                                    Ultrasound guidance improves precision and minimizes complications during interventional procedures.
                                </p>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[20px] p-5 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <HeartbeatIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[18px] lg:text-xl leading-snug mb-3">Pain Management</h3>
                                <p className="text-gray-500 text-[15px] leading-relaxed">
                                    Targeted injections help relieve chronic ankle pain effectively with real-time anatomical visualization.
                                </p>
                            </div>
                        </div>
                        {/* Card 3 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[20px] p-5 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#f4fbff] flex items-center justify-center shrink-0">
                                <ShieldIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[18px] lg:text-xl leading-snug mb-3">Better Patient Safety</h3>
                                <p className="text-gray-500 text-[15px] leading-relaxed">
                                    Real-time visualization reduces risk of injury to surrounding neurovascular structures.
                                </p>
                            </div>
                        </div>
                        {/* Card 4 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-[20px] p-5 lg:p-8 flex flex-col gap-4">
                            <div className="w-14 h-14 rounded-full bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <LightningIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[18px] lg:text-xl leading-snug mb-3">Faster Recovery</h3>
                                <p className="text-gray-500 text-[15px] leading-relaxed">
                                    Minimally invasive procedures improve clinical outcomes and significantly shorten recovery time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Simulator Features Section */}
            <section className="py-10 lg:py-16 px-5 lg:px-20 bg-[#f4faff]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-10 lg:mb-12 space-y-3 lg:space-y-4">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                            Simulator Features
                        </h2>
                        <p className="text-gray-500 text-[16px] max-w-2xl mx-auto leading-relaxed">
                            A comprehensive simulation environment built for clinical excellence<br className="hidden md:block" /> and measurable skill development.
                        </p>
                    </div>

                    {/* Top Row: 3 Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-8">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-7 flex items-start gap-4">
                            <div className="w-14 h-14 rounded-[12px] bg-[#f4fbff] flex items-center justify-center shrink-0">
                                <BoneIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg mb-2">High-Fidelity Ankle Anatomy</h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">Photorealistic 3D anatomical structures with accurate biomechanics and tissue layers.</p>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-7 flex items-start gap-4">
                            <div className="w-14 h-14 rounded-[12px] bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <ScreenIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg mb-2">Real-time Ultrasound Imaging</h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">Simulated ultrasound with realistic artifacts, gain, depth, and frequency controls.</p>
                            </div>
                        </div>
                        {/* Card 3 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-7 flex items-start gap-4">
                            <div className="w-14 h-14 rounded-[12px] bg-[#f4fbff] flex items-center justify-center shrink-0">
                                <SyringeIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg mb-2">Needle Tracking</h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">Precise in-plane and out-of-plane needle visualization with haptic-style feedback.</p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Row: 2 Cards Centered */}
                    <div className="flex flex-col md:flex-row justify-center gap-6 lg:gap-8">
                        {/* Card 4 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-7 flex items-start gap-4 md:w-[32%] w-full">
                            <div className="w-14 h-14 rounded-[12px] bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <BriefcaseIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg mb-2">Multiple Clinical Cases</h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">Diverse patient scenarios including pathological conditions and anatomic variations.</p>
                            </div>
                        </div>
                        {/* Card 5 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-7 flex items-start gap-4 md:w-[32%] w-full">
                            <div className="w-14 h-14 rounded-[12px] bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <InfinityIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[17px] lg:text-lg mb-2">Unlimited Practice Sessions</h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed">Practice anytime with no consumable costs, enabling mastery through repetition.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Clinical Applications Section */}
            <section className="bg-white pt-10 lg:pt-16 px-5 lg:px-20">
                <div className="max-w-7xl mx-auto text-center space-y-3 lg:space-y-4">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                        Clinical Applications
                    </h2>
                    <p className="text-gray-500 text-[16px] max-w-2xl mx-auto leading-relaxed pb-8 lg:pb-12">
                        Designed for every specialist who performs ankle interventions, from trainees<br className="hidden md:block" /> to experienced clinicians.
                    </p>
                </div>
            </section>
            
            <section className="bg-[#f4faff] pb-10 lg:pb-16 pt-10 px-5 lg:px-10">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-5">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-6 flex flex-col items-center text-center gap-4">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f4fbff] flex items-center justify-center shrink-0">
                                <UserIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[14px] mb-2">Sports Medicine</h3>
                                <p className="text-[#8496a7] text-[12px] leading-relaxed">Training for sports physicians managing athlete ankle injuries</p>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-6 flex flex-col items-center text-center gap-4">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <MedBagIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[14px] mb-2">Orthopedics</h3>
                                <p className="text-[#8496a7] text-[12px] leading-relaxed">Orthopaedic surgeons and subspecialists in foot and ankle</p>
                            </div>
                        </div>
                        {/* Card 3 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-6 flex flex-col items-center text-center gap-4">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f4fbff] flex items-center justify-center shrink-0">
                                <DropIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[14px] mb-2">Pain Medicine</h3>
                                <p className="text-[#8496a7] text-[12px] leading-relaxed">Interventional pain specialists for ankle pain management</p>
                            </div>
                        </div>
                        {/* Card 4 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-6 flex flex-col items-center text-center gap-4">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <ClockIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[14px] mb-2">Rheumatology</h3>
                                <p className="text-[#8496a7] text-[12px] leading-relaxed">Rheumatologists treating inflammatory arthropathies</p>
                            </div>
                        </div>
                        {/* Card 5 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-6 flex flex-col items-center text-center gap-4">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f4fbff] flex items-center justify-center shrink-0">
                                <ChartIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[14px] mb-2">PM&R</h3>
                                <p className="text-[#8496a7] text-[12px] leading-relaxed">Physical Medicine & Rehabilitation specialists</p>
                            </div>
                        </div>
                        {/* Card 6 */}
                        <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-[20px] p-5 lg:p-6 flex flex-col items-center text-center gap-4">
                            <div className="w-12 h-12 rounded-[12px] bg-[#f7f4ff] flex items-center justify-center shrink-0">
                                <DocIcon />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[14px] mb-2">Medical Education</h3>
                                <p className="text-[#8496a7] text-[12px] leading-relaxed">Residency and fellowship programs for procedural training</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* CTA Section */}
            <BelowComp 
                title="Ready to Master Ankle Ultrasound Interventions?"
                description="Train with realistic anatomy, ultrasound guidance, and hands-on simulation designed for clinical excellence."
            />
        </div>
    );
};

export default Ankle;
