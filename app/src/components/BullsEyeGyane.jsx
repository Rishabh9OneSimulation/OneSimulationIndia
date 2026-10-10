import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/BullsEye/BullsEyeGyaneHeroImage.png';
import page1 from '../assets/BullsEye/GyanePage1.png';
import page2 from '../assets/BullsEye/GyanePage2.png';
import page3 from '../assets/BullsEye/GyanePage3.png';

const BullsEyeGyane = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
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
                    <div className="w-full lg:w-7/12 text-white lg:pr-8 shrink-0 text-center lg:text-left">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold mb-4 tracking-wide leading-tight uppercase">
                            BULL'S EYE GYNE
                        </h1>
                        <p className="text-sm sm:text-base lg:text-[17px] text-white/90 mb-6 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                            Enhance your ultrasound scanning skills through realistic simulation-based learning. Bulls Eye GYANE provides an immersive training environment for mastering gynecological imaging, anatomy recognition, and diagnostic techniques without patient dependency.
                        </p>
                    </div>

                    <div className="w-full lg:w-5/12 flex justify-center lg:justify-end mt-8 lg:mt-0">
                        <div className="relative w-full max-w-[400px] flex flex-col items-center pb-8 lg:pb-12">
                            {/* 3D Magenta Pedestal */}
                            <div
                                className="absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 w-[120%] max-w-[480px] aspect-[10/3] rounded-[50%] z-0"
                                style={{
                                    backgroundColor: '#df00cc',
                                    boxShadow: '0 20px 0 #930086, 0 35px 45px rgba(0,0,0,0.5)',
                                    border: '1px solid #ff4bed'
                                }}
                            ></div>

                            {/* The Model Image */}
                            <img
                                src={heroImage}
                                alt="Bulls Eye GYNE Simulator"
                                className="relative z-10 w-full max-w-[280px] sm:max-w-[340px] lg:max-h-[228px] h-auto object-contain scale-110 hover:scale-[1.20] transition-transform duration-500 mb-2 lg:mb-4"
                                style={{ filter: 'drop-shadow(0 20px 20px rgba(0,0,0,0.6)) drop-shadow(0 0 30px rgba(255,255,255,0.15))' }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* WHY Section */}
            <div className="max-w-7xl mx-auto px-6 pt-16 pb-10 lg:pt-20 lg:pb-12">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-7/12 py-2">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900">
                            WHY — The Need for Precision in Gynecological Ultrasound
                        </h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Gynecological ultrasound plays a critical role in women's healthcare, requiring exceptional scanning skills and anatomical understanding. However, many learners face challenges before gaining real clinical exposure.
                        </p>

                        <h3 className="text-xl font-bold mb-4 text-gray-900">Common Challenges</h3>
                        <ul className="space-y-3 text-gray-600">
                            {[
                                "Limited hands-on patient exposure",
                                "Difficulty interpreting pelvic anatomy",
                                "Lack of confidence in transvaginal and transabdominal scanning",
                                "Inconsistent image acquisition",
                                "Limited opportunity for repeated practice",
                                "Patient discomfort during the learning phase"
                            ].map((item, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:w-5/12 w-full max-w-[320px] mx-auto lg:max-w-[360px]">
                        <img
                            src={page1}
                            alt="Gynecological ultrasound training"
                            className="w-full h-auto rounded-xl shadow-lg object-contain"
                        />
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="max-w-7xl mx-auto px-6 py-10 lg:py-12">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-5/12 w-full max-w-[380px] mx-auto lg:max-w-[460px] order-2 lg:order-1">
                        <img
                            src={page2}
                            alt="Medical professionals with simulator"
                            className="w-full h-auto rounded-xl shadow-lg object-contain"
                        />
                    </div>
                    <div className="lg:w-7/12 order-1 lg:order-2 flex flex-col justify-center py-2">
                        <h2 className="text-3xl font-bold mb-2 text-gray-900">
                            About Bulls Eye GYANE
                        </h2>
                        <h3 className="text-lg font-semibold text-[#2563eb] mb-4">
                            Advanced Simulation for Gynecological Ultrasound Education
                        </h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Bulls Eye GYANE is an advanced gynecological ultrasound simulation platform developed to help healthcare professionals gain practical experience in pelvic imaging and diagnostic procedures. It enables learners to build confidence through structured, hands-on practice in a safe and controlled environment.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Designed for competency-based education, Bulls Eye GYANE replicates real scanning scenarios, allowing repeated practice while improving image acquisition, anatomical understanding, and clinical decision-making.
                        </p>
                    </div>
                </div>
            </div>

            {/* Why Bulls Eye Cards */}
            <div className="max-w-7xl mx-auto px-6 py-10 lg:py-12">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
                    Why Bulls Eye GYANE?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        {
                            title: "Realistic Learning Experience",
                            desc: "Experience authentic ultrasound scanning with interactive simulation and real-time imaging."
                        },
                        {
                            title: "Safe & Patient-Free Practice",
                            desc: "Develop practical skills without relying on patient availability or compromising patient safety."
                        },
                        {
                            title: "Competency-Based Training",
                            desc: "Follow structured learning modules designed to improve scanning techniques and diagnostic accuracy."
                        },
                        {
                            title: "Unlimited Practice",
                            desc: "Repeat procedures as many times as needed to achieve confidence and proficiency."
                        }
                    ].map((card, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_25px_rgba(0,0,0,0.1)] transition-shadow">
                            <h3 className="font-bold text-gray-900 mb-3 text-sm lg:text-base">{card.title}</h3>
                            <p className="text-xs lg:text-sm text-gray-500 leading-relaxed">{card.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* FOR WHOM Section */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-2xl lg:text-3xl font-bold mb-10 text-gray-900">
                    FOR WHOM — Designed for Future Healthcare Professionals
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-12 text-gray-600">
                    <ul className="space-y-3">
                        {[
                            "Obstetrics & Gynecology Residents",
                            "Radiologists & Sonologists",
                            "Sonographers",
                            "Medical Colleges & Universities"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3 flex-shrink-0"></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <ul className="space-y-3">
                        {[
                            "Teaching Hospitals",
                            "Simulation Centres",
                            "Ultrasound Training Institutes",
                            "Fellows in Women's Imaging"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3 flex-shrink-0"></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Quote Banner */}
            <div className="w-full bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8] py-16 px-6 mt-10">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-white text-xl lg:text-2xl font-medium leading-relaxed">
                        "Whether you're learning your first pelvic scan or refining advanced gynecological ultrasound skills, Bull's Eye GYANE helps transform knowledge into clinical confidence."
                    </p>
                </div>
            </div>

            {/* Key Benefits & Features */}
            <div className="max-w-7xl mx-auto px-6 py-10 lg:py-16">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <div className="lg:w-5/12 w-full lg:max-w-[500px]">
                        <img
                            src={page3}
                            alt="Ultrasound simulation practice"
                            className="w-full h-auto rounded-xl shadow-lg object-contain"
                        />
                    </div>
                    <div className="lg:w-7/12 flex flex-col justify-center py-2 space-y-8">
                        <div>
                            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">KEY BENEFITS</h2>
                            <ul className="space-y-3 text-gray-700">
                                {[
                                    "Realistic pelvic anatomy for accurate ultrasound training",
                                    "Safe, patient-free learning environment",
                                    "Unlimited repeat practice",
                                    "Enhances probe handling and image optimization",
                                    "Builds diagnostic confidence",
                                    "Reduces learning curve before clinical practice"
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
                                    "Ultrasound-compatible anatomical model",
                                    "Realistic uterus and ovarian visualization",
                                    "Normal and pathological case simulations",
                                    "Supports transabdominal and transvaginal scanning",
                                    "High-quality ultrasound image generation",
                                    "Repeatable learning scenarios",
                                    "Faculty-led assessment capability",
                                    "Durable medical-grade construction"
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
            <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 lg:pb-24">
                <div className="bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8] rounded-3xl p-8 lg:p-12 text-center text-white shadow-xl">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                        Transform Gynecological Ultrasound Training
                    </h2>
                    <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Empower learners with realistic simulation, structured education, and measurable skill development.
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

export default BullsEyeGyane;
