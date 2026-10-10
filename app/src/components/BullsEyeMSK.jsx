import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import heroImage from '../assets/BullsEye/BullsEyeMskHeroImage.png';
import page1 from '../assets/BullsEye/MSKPage1.png';
import page2 from '../assets/BullsEye/MSKPage2.png';
import page3 from '../assets/BullsEye/MSKPage3.png';

const BullsEyeMSK = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <div className="relative w-full bg-gradient-to-br from-[#22074d] via-[#110e6e] to-[#15469e] overflow-hidden py-10 lg:py-16">

                {/* Decorative Elements */}
                {/* Large sweeping curve bottom right */}
                <div className="absolute -bottom-[350px] -right-[150px] w-[700px] h-[700px] bg-[#186dc3] rounded-full pointer-events-none opacity-40 blur-3xl"></div>
                <div className="absolute -bottom-[250px] -right-[100px] w-[500px] h-[500px] bg-[#1975d2] rounded-full pointer-events-none opacity-20"></div>

                {/* Top left dark curve (very faint) */}
                <div className="absolute -top-[300px] -left-[200px] w-[700px] h-[700px] bg-[#2d0a6b] rounded-full pointer-events-none blur-3xl opacity-50"></div>

                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {/* Diamond Shape Left */}
                    <div className="absolute top-[28%] left-[7%] w-12 h-12 border border-white/20 transform rotate-45"></div>

                    {/* Slanted Line Bottom Left */}
                    <div className="absolute bottom-[15%] left-[8%] w-32 h-[1px] bg-white/20 transform -rotate-45"></div>

                    {/* Circle Outline Top Right */}
                    <div className="absolute -top-[15%] -right-[10%] w-[450px] h-[450px] border border-white/10 rounded-full"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    <div className="w-full lg:w-7/12 text-white lg:pr-8 shrink-0 text-center lg:text-left">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold mb-3 tracking-wide leading-tight">
                            BULL'S EYE MSK
                        </h1>
                        <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-6 font-medium">
                            Precision in Every Injection
                        </p>
                        <p className="text-sm sm:text-base lg:text-[17px] text-white/80 mb-6 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                            Master ultrasound-guided musculoskeletal interventions through realistic, repeatable simulation. Practice needle control, anatomical targeting, and procedural confidence before treating real patients.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 mb-6 sm:mb-8">
                            <Link
                                to="/book-a-demo"
                                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#8344ff] to-[#6821ed] hover:from-[#7232ec] hover:to-[#5710d8] rounded-xl shadow-lg hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                            >
                                Submit Enquiry
                            </Link>
                            <Link
                                to="/download-brochure?productId=20&productName=Bull%27s%20Eye%20MSK%20Simulator"
                                className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-white/10 hover:bg-white hover:text-[#110e6e] border-2 border-white/80 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 backdrop-blur-sm transition-all duration-300"
                            >
                                <svg className="w-5 h-5 mr-2 text-white group-hover:text-[#110e6e] transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Download Brochure
                            </Link>
                        </div>
                    </div>

                    <div className="w-full lg:w-5/12 relative mt-12 lg:mt-0 flex justify-center lg:justify-end min-h-[300px]">
                        {/* The Isometric Blue Block Pedestal (Bleeds to bottom of section) */}
                        <div className="absolute -bottom-[40px] lg:-bottom-[64px] right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-0 xl:-right-[5%] w-[380px] h-[340px] origin-bottom scale-[0.7] sm:scale-[0.8] lg:scale-100 z-0">
                            {/* Top Face */}
                            <div className="absolute top-0 left-0 w-[380px] h-[120px] bg-[#90c2f8]" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>

                            {/* Left Face */}
                            <div className="absolute top-[60px] left-0 w-[190px] h-[280px] bg-[#2a75cd]" style={{ clipPath: 'polygon(0% 0%, 100% 60px, 100% 100%, 0% 100%)' }}></div>

                            {/* Right Face */}
                            <div className="absolute top-[60px] right-0 w-[190px] h-[280px] bg-[#1c4f8f]" style={{ clipPath: 'polygon(0% 60px, 100% 0%, 100% 100%, 0% 100%)' }}></div>

                            {/* The Model Image */}
                            <img
                                src={heroImage}
                                alt="Bulls Eye MSK Simulator"
                                className="absolute -top-[52px] left-[30px] z-10 w-[350px] object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,0.45)]"
                                style={{ transformOrigin: 'left bottom', transform: 'scale(1.05, 1.1)' }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* WHY Section */}
            <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 lg:pt-24 lg:pb-16">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-7/12 py-2">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">
                            WHY — The Need for Precision in MSK Interventions
                        </h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Musculoskeletal ultrasound-guided procedures require exceptional hand-eye coordination, accurate anatomical knowledge, and precise needle visualization. However, many clinicians have limited opportunities to practice before performing procedures on patients.
                        </p>

                        <h3 className="text-xl font-bold mb-4 text-gray-900">Common Challenges</h3>
                        <ul className="space-y-3 text-gray-600">
                            {[
                                "Limited access to supervised hands-on training",
                                "Difficulty visualizing the needle under ultrasound",
                                "Inconsistent hand-eye coordination",
                                "Fear of damaging nearby nerves, vessels, and tendons",
                                "Lack of realistic practice before clinical procedures",
                                "High dependence on live patient exposure"
                            ].map((item, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:w-5/12 w-full max-w-[360px] mx-auto lg:max-w-[400px]">
                        <img
                            src={page1}
                            alt="MSK ultrasound training"
                            className="w-full h-auto rounded-2xl shadow-xl object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="lg:w-5/12 w-full max-w-[360px] mx-auto lg:max-w-[400px] order-2 lg:order-1">
                        <img
                            src={page2}
                            alt="Bulls Eye MSK Phantom"
                            className="w-full h-auto rounded-2xl shadow-xl object-cover"
                        />
                    </div>
                    <div className="lg:w-7/12 order-1 lg:order-2 flex flex-col justify-center py-2">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">
                            About Bulls Eye MSK
                        </h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Bull's Eye MSK is a high-fidelity ultrasound-compatible simulator designed for training a wide range of musculoskeletal interventions. It enables learners to repeatedly practice ultrasound scanning, lesion identification, needle targeting, and injection techniques in a safe and controlled environment.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Its realistic tissue feel and anatomical accuracy help clinicians build confidence before performing procedures on patients.
                        </p>
                    </div>
                </div>
            </div>

            {/* FOR WHOM / WHY CHOOSE Cards */}
            <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* For Whom Card */}
                    <div className="bg-white p-8 lg:p-10 rounded-2xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
                        <h2 className="text-2xl font-bold mb-8 text-gray-900">
                            FOR WHOM — Designed for<br className="hidden sm:block" /> Modern MSK Practice
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {[
                                "Radiologists", "Simulation Labs", "Pain Physicians",
                                "Anaesthesiologists", "Residents & Fellows",
                                "Orthopaedic Surgeons", "Sports Medicine Specialists",
                                "Medical Colleges & Teaching Institutions"
                            ].map((tag, idx) => (
                                <span key={idx} className="px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-600 bg-white">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Why Choose Card */}
                    <div className="bg-white p-8 lg:p-10 rounded-2xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] flex flex-col justify-center">
                        <h2 className="text-2xl font-bold mb-6 text-gray-900">
                            WHY CHOOSE BULL'S EYE MSK?
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Unlike conventional training models, Bull's Eye MSK combines realistic anatomy, ultrasound compatibility, and procedural accuracy to create a true-to-life learning experience. Learners can practice repeatedly, receive faculty guidance, and refine their technique without patient risk.
                        </p>
                    </div>
                </div>
            </div>

            {/* Quote Banner */}
            <div className="w-full bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8] py-12 sm:py-16 px-6 mt-4">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-white text-lg sm:text-xl md:text-2xl font-medium leading-relaxed">
                        "Practice with precision. Build confidence. Deliver safer musculoskeletal interventions."
                    </p>
                </div>
            </div>

            {/* Key Benefits & Features */}
            <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-5/12 w-full max-w-[360px] mx-auto lg:max-w-[400px]">
                        <img
                            src={page3}
                            alt="MSK ultrasound guided practice"
                            className="w-full h-auto rounded-2xl shadow-xl object-cover"
                        />
                    </div>
                    <div className="lg:w-7/12 flex flex-col justify-center gap-10 py-2">
                        <div>
                            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">KEY BENEFITS</h2>
                            <ul className="space-y-3 text-gray-700">
                                {[
                                    "Realistic ultrasound-compatible anatomy",
                                    "Repeatable hands-on procedural practice",
                                    "Improves needle visualization skills",
                                    "Enhances hand-eye coordination",
                                    "Builds procedural confidence before patient care",
                                    "Reduces learning curve for ultrasound-guided injections",
                                    "Safe environment for repeated skill development",
                                    "Compatible with standard ultrasound systems"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">FEATURES</h2>
                            <ul className="space-y-3 text-gray-700">
                                {[
                                    "Realistic soft tissue simulation",
                                    "Ultrasound-visible anatomical landmarks",
                                    "Multiple intervention targets",
                                    "Durable, reusable training model",
                                    "Compatible with real ultrasound probes",
                                    "Designed for repeated institutional training"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer CTA */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-24">
                <div className="bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 text-center text-white shadow-xl">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
                        Ready to Advance Your MSK Intervention Skills?
                    </h2>
                    <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Experience realistic ultrasound-guided procedural training designed to improve accuracy, confidence, and clinical readiness.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
                        <button
                            onClick={() => navigate('/contact')}
                            className="w-full sm:w-auto px-8 py-3 bg-[#1e40af] hover:bg-[#172554] text-white font-medium rounded shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                        >
                            Contact Us
                        </button>
                        <button
                            onClick={() => navigate('/book-a-demo')}
                            className="w-full sm:w-auto px-8 py-3 bg-white text-[#1d4ed8] hover:bg-gray-50 font-medium rounded shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                        >
                            Book Demo
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default BullsEyeMSK;
