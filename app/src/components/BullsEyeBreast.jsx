import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import heroImage from '../assets/BullsEye/BullsEyeBreastHeroImage.png';
import page1 from '../assets/BullsEye/BreatPage1.jpg';
import page2 from '../assets/BullsEye/BreatPage2.png';
import page3 from '../assets/BullsEye/BreatPage3.png';

const BullsEyeBreast = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            {/* Hero Section */}
            <div className="relative w-full bg-gradient-to-br from-[#cf7afc] via-[#b176f5] to-[#acbaf9] overflow-hidden py-10 lg:py-16">

                {/* Large sweeping curves */}
                <div className="absolute -top-[400px] -left-[200px] w-[800px] h-[800px] bg-white/10 rounded-full pointer-events-none"></div>
                <div className="absolute -bottom-[400px] -right-[200px] w-[800px] h-[800px] bg-white/10 rounded-full pointer-events-none"></div>

                {/* Decorative Elements */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {/* Diamond Shape Left */}
                    <div className="absolute top-[25%] lg:top-[28%] left-[5%] lg:left-[8%] w-10 h-10 lg:w-12 lg:h-12 border border-white/50 transform rotate-45"></div>

                    {/* Slanted Line Bottom Left */}
                    <div className="absolute bottom-[15%] left-[8%] lg:left-[12%] w-24 lg:w-32 h-[1px] bg-white/50 transform -rotate-45"></div>

                    {/* Circle Outline Top Right */}
                    <div className="absolute -top-[15%] -right-[10%] w-[350px] lg:w-[450px] h-[350px] lg:h-[450px] border border-white/20 rounded-full"></div>

                    {/* Small Diamond Bottom Right */}
                    <div className="absolute bottom-[5%] right-[15%] lg:right-[20%] w-10 lg:w-12 h-10 lg:h-12 border border-white/20 transform rotate-45"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    <div className="w-full lg:w-7/12 text-white lg:pr-8 shrink-0 text-center lg:text-left relative z-10">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold mb-3 tracking-wide leading-tight">
                            BULL'S EYE BREAST
                        </h1>
                        <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-6 font-medium">
                            Precision in Every Injection
                        </p>
                        <p className="text-sm sm:text-base lg:text-[17px] text-white/80 mb-6 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                            Develop confidence in ultrasound-guided breast interventions through realistic simulation. Practice lesion localization, needle guidance, and biopsy techniques in a safe, repeatable training environment before treating real patients.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 mb-6 sm:mb-8">
                            <Link
                                to="/book-a-demo"
                                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#e814d4] to-[#a00799] hover:from-[#d502c1] hover:to-[#880482] rounded-xl shadow-lg hover:shadow-[#e902d2]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                            >
                                Submit Enquiry
                            </Link>
                            <Link
                                to="/download-brochure?productId=21&productName=Bull%27s%20Eye%20Breast%20Simulator"
                                className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-white/10 hover:bg-white hover:text-[#6821ed] border-2 border-white/80 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 backdrop-blur-sm transition-all duration-300"
                            >
                                <svg className="w-5 h-5 mr-2 text-white group-hover:text-[#6821ed] transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Download Brochure
                            </Link>
                        </div>
                    </div>

                    <div className="w-full lg:w-5/12 flex justify-center lg:justify-end mt-12 lg:mt-0 relative min-h-[300px]">
                        <div className="relative w-full max-w-[440px] flex flex-col items-center pb-12 lg:pb-16">
                            {/* The 3D Magenta Base */}
                            <div className="absolute bottom-[20px] lg:bottom-[40px] left-1/2 -translate-x-1/2 w-[340px] sm:w-[400px] lg:w-[460px] h-[100px] sm:h-[120px] lg:h-[140px] z-0">
                                {/* Base Thickness (Side) */}
                                <div className="absolute bottom-0 w-full h-[100%] bg-[#9c0695] rounded-[50%] translate-y-[15px] lg:translate-y-[20px] shadow-2xl"></div>
                                {/* Base Top Face */}
                                <div className="absolute bottom-0 w-full h-[100%] bg-[#e902d2] rounded-[50%] border-[1.5px] border-white/70"></div>
                            </div>

                            {/* The Model Image */}
                            <div className="absolute bottom-[10px] sm:bottom-[20px] lg:bottom-[35px] left-1/2 -translate-x-1/2 z-10 w-[210px] sm:w-[250px] lg:w-[300px]">
                                <img
                                    src={heroImage}
                                    alt="Bulls Eye Breast Simulator"
                                    className="w-full h-auto object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]"
                                    style={{ transform: 'rotate(-9deg)' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* WHY Section */}
            <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 lg:pt-24 lg:pb-16">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-7/12 py-2">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">
                            WHY — The Need for Precision in<br className="hidden sm:block" /> Breast Interventions
                        </h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Breast interventions demand exceptional imaging skills, accurate lesion targeting, and precise needle placement. Limited hands-on exposure often makes it difficult for clinicians to gain confidence before performing procedures on patients.
                        </p>

                        <h3 className="text-xl font-bold mb-4 text-gray-900">Common Challenges</h3>
                        <ul className="space-y-3 text-gray-600">
                            {[
                                "Limited access to supervised breast intervention training",
                                "Difficulty identifying and targeting small breast lesions",
                                "Inconsistent needle visualization under ultrasound",
                                "Fear of inaccurate sampling or missed targets",
                                "Limited opportunities for repeated procedural practice",
                                "High reliance on patient-based learning"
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
                            alt="Breast ultrasound training"
                            className="w-full h-[320px] lg:h-[420px] rounded-2xl shadow-xl object-cover object-top"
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
                            alt="Bulls Eye Breast Phantom"
                            className="w-full h-[320px] lg:h-[420px] rounded-2xl shadow-xl object-cover object-top"
                        />
                    </div>
                    <div className="lg:w-7/12 order-1 lg:order-2 py-2">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">
                            About Bulls Eye Breast
                        </h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Bull's Eye Breast is a high-fidelity ultrasound-compatible breast intervention simulator designed to replicate realistic breast anatomy and lesion characteristics. It allows learners to repeatedly practice ultrasound scanning, lesion identification, needle targeting, biopsy techniques, and aspiration procedures in a controlled environment.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            With realistic tissue feel and ultrasound imaging compatibility, the simulator helps improve procedural accuracy while eliminating patient risk during training.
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
                            FOR WHOM — Designed for<br className="hidden sm:block" /> Breast needling practice
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {[
                                "Breast Imaging Specialists", "Medical Colleges", "Breast Surgeons",
                                "Residents & Fellows", "Radiologists",
                                "Teaching Hospitals", "Diagnostic Imaging Centres",
                                "Simulation & Skills Labs"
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
                            WHY CHOOSE BULL'S EYE BREAST?
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Bull's Eye Breast combines realistic breast anatomy, ultrasound compatibility, and repeatable procedural practice into one comprehensive training solution. Designed for modern breast imaging education, it helps clinicians refine intervention skills, improve accuracy, and build confidence in a completely risk-free environment.
                        </p>
                    </div>
                </div>
            </div>

            {/* Quote Banner */}
            <div className="w-full bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8] py-12 sm:py-16 px-6 mt-4">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-white text-lg sm:text-xl md:text-2xl font-medium leading-relaxed">
                        "Master precision today. Deliver confident breast interventions tomorrow."
                    </p>
                </div>
            </div>

            {/* Key Benefits & Features */}
            <div className="max-w-7xl mx-auto px-6 py-10 lg:py-16">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-5/12 w-full lg:max-w-[500px]">
                        <img
                            src={page3}
                            alt="Breast ultrasound guided practice"
                            className="w-full h-auto rounded-xl shadow-lg object-contain"
                        />
                    </div>
                    <div className="lg:w-7/12 flex flex-col justify-center py-2 space-y-8">
                        <div>
                            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">KEY BENEFITS</h2>
                            <ul className="space-y-3 text-gray-700">
                                {[
                                    "Realistic breast anatomy for accurate procedural training",
                                    "Compatible with standard ultrasound systems",
                                    "Improves lesion localization skills",
                                    "Enhances hand-eye coordination",
                                    "Builds confidence in ultrasound-guided interventions",
                                    "Safe, repeatable learning environment",
                                    "Reduces dependence on patient-based practice",
                                    "Supports competency-based education"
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
                                    "Ultrasound-compatible breast phantom",
                                    "Multiple simulated lesions at different depths",
                                    "Realistic tissue echogenicity",
                                    "Natural needle insertion feel",
                                    "Repeatable biopsy practice",
                                    "Durable and reusable construction",
                                    "Compatible with standard biopsy needles",
                                    "Faculty-guided assessment ready"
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
                        Ready to Improve Breast Needling Skills?
                    </h2>
                    <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Train with realistic ultrasound-guided breast simulation designed to enhance procedural accuracy, confidence, and clinical performance.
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

export default BullsEyeBreast;
