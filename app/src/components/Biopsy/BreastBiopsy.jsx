import React, { useEffect } from 'react';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';

import heroImg from '../../assets/Biopsy/BreastBiopsy/HeroSecion.png';
import image2 from '../../assets/Biopsy/BreastBiopsy/Image2.jpg';
import image3 from '../../assets/Biopsy/BreastBiopsy/Image3.jpg';
import image4 from '../../assets/Biopsy/BreastBiopsy/Image4.jpg';
import image5 from '../../assets/Biopsy/BreastBiopsy/Image5.png';

const BreastBiopsy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Breast Biopsy Simulator"
                description="Master ultrasound-guided breast biopsy techniques with realistic hands-on simulation designed for safe, structured, and competency-based clinical training."
                imageSrc={heroImg}
            />

            {/* Overview Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        {/* Left Title & Badge */}
                        <div className="lg:col-span-4 space-y-2">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6fbff] text-[#01c2cc] text-xs font-semibold uppercase tracking-wider">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M12 3v3m0 12v3M3 12h3m12 0h3m-4.5-6.5l-2 2m-7 7l-2 2m11 0l-2-2m-7-7l-2-2" />
                                </svg>
                                Overview
                            </div>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                                Train with Confidence
                            </h2>
                        </div>

                        {/* Right Description Text */}
                        <div className="lg:col-span-8">
                            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                The BIOPSIM Breast Biopsy Simulator lets learners rehearse the full ultrasound-guided workflow — scanning, lesion identification, approach planning, needle insertion and sampling — long before they stand beside a real patient. Every pass happens on realistic phantom tissue that images like a real breast, so trainees build genuine psychomotor skill and hand-eye coordination without risk. Sessions are fully repeatable and observable, making the platform equally suited to individual deliberate practice, structured residency curricula and faculty-led competency assessment.
                            </p>
                        </div>
                    </div>

                    {/* 4 Images Row matching Figma layout (Responsive grid on mobile, flex row on tablet/desktop) */}
                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center items-center gap-3 sm:gap-4 lg:gap-5 pt-4 max-w-5xl mx-auto">
                        <div className="overflow-hidden rounded-xl shadow-xs border border-gray-100 h-36 sm:h-48 md:h-56 w-full sm:w-40 md:w-48">
                            <img src={image2} alt="Simulation setup" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="overflow-hidden rounded-xl shadow-xs border border-gray-100 h-36 sm:h-48 md:h-56 w-full sm:w-30 md:w-36">
                            <img src={image3} alt="Ultrasound scanning" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="overflow-hidden rounded-xl shadow-xs border border-gray-100 h-36 sm:h-48 md:h-56 w-full sm:w-30 md:w-36">
                            <img src={image4} alt="Needle insertion" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="overflow-hidden rounded-xl shadow-xs border border-gray-100 h-36 sm:h-48 md:h-56 w-full sm:w-52 md:w-60 col-span-2 sm:col-auto">
                            <img src={image5} alt="Faculty assessment" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Engineered for Real Procedural Skill Section */}
            <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center">
                        Engineered for real procedural skill
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#6366f1] to-[#a855f7] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Realistic Breast Phantom</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Anatomically shaped soft-tissue phantom with lifelike compliance and palpation feedback.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#3b82f6] to-[#06b6d4] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Ultrasound Compatible Tissue</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Echogenic material engineered for clear, artefact-free imaging on any standard probe.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#8b5cf6] to-[#6366f1] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Multiple Lesion Modules</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Interchangeable lesions of varied size, depth and echotexture for progressive difficulty.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#6366f1] to-[#8b5cf6] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 8v8m-4-4h8" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Needle Tracking Practice</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Maintain in-plane needle visibility from skin entry all the way to the target lesion.
                            </p>
                        </div>

                        {/* Card 5 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#3b82f6] to-[#6366f1] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Repeatable Training Sessions</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Self-healing tissue withstands hundreds of passes without loss of imaging quality.
                            </p>
                        </div>

                        {/* Card 6 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Faculty Assessment Ready</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Structured tasks that map directly to objective, checklist-based competency scoring.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Procedures You Can Practice Section */}
            <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-left">
                        Procedures You Can Practice
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {/* Pill 1 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Core Needle Biopsy</span>
                        </div>

                        {/* Pill 2 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="8" />
                                    <circle cx="12" cy="12" r="2" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Fine Needle Aspiration (FNA)</span>
                        </div>

                        {/* Pill 3 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Lesion Localization</span>
                        </div>

                        {/* Pill 4 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Ultrasound Guided Needle Placement</span>
                        </div>

                        {/* Pill 5 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="9" />
                                    <circle cx="12" cy="12" r="5" />
                                    <circle cx="12" cy="12" r="1" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Targeting Deep Lesions</span>
                        </div>

                        {/* Pill 6 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Multiple Needle Approaches</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose This Simulator Section (Gradient Background) */}
            <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-20 bg-gradient-to-r from-[#effdfd] via-[#f5f3ff] to-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6fbff] text-[#01c2cc] text-xs font-semibold uppercase tracking-wider">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M12 3v3m0 12v3M3 12h3m12 0h3m-4.5-6.5l-2 2m-7 7l-2 2m11 0l-2-2m-7-7l-2-2" />
                            </svg>
                            Advantages
                        </div>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                            Why Choose This Simulator
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-2 sm:pt-4">
                        {/* Card 1 */}
                        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-100 flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#06b6d4] to-[#3b82f6] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Realistic Anatomy</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Soft tissue closely mimics human breast anatomy.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-100 flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#6366f1] to-[#8b5cf6] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Ultrasound Visibility</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Excellent lesion visualization.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-100 flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#0284c7] to-[#06b6d4] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Reusable Platform</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Supports repeated procedures.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-100 flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#0284c7] to-[#6366f1] flex items-center justify-center text-white shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Skill Assessment</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Ideal for structured competency evaluation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center">
                        Benefits
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                        {/* Benefit 1 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-3 sm:gap-4 shadow-xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#3b82f6] text-[#3b82f6] flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Enhanced Competence</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Builds confidence in performing breast biopsy procedures, leading to better patient outcomes.
                            </p>
                        </div>

                        {/* Benefit 2 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-3 sm:gap-4 shadow-xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#10b981] text-[#10b981] flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Risk-Free Learning</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Safe environment to practice and perfect techniques without real-life risks.
                            </p>
                        </div>

                        {/* Benefit 3 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-3 sm:gap-4 shadow-xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#8b5cf6] text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Continuing Education</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Ideal for ongoing professional development and skill enhancement.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who Should Use Section */}
            <section className="pt-8 pb-4 sm:pt-10 sm:pb-6 lg:pt-12 lg:pb-8 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6fbff] text-[#01c2cc] text-xs font-semibold uppercase tracking-wider">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M12 3v3m0 12v3M3 12h3m12 0h3m-4.5-6.5l-2 2m-7 7l-2 2m11 0l-2-2m-7-7l-2-2" />
                            </svg>
                            Audience
                        </div>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                            Who Should Use
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2.5 sm:gap-3.5 pt-1">
                        {[
                            'Radiologists',
                            'Breast Imaging Specialists',
                            'Residents',
                            'Fellows',
                            'Medical Colleges',
                            'Training Institutes',
                            'Hospitals'
                        ].map((audience, idx) => (
                            <div 
                                key={idx} 
                                className="flex items-center gap-2 sm:gap-2.5 bg-white border border-gray-200 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-gray-800 font-semibold text-xs sm:text-sm shadow-2xs hover:border-[#8b5cf6] hover:bg-purple-50/20 transition-all cursor-default"
                            >
                                <div className="text-[#8b5cf6]">
                                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <span>{audience}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BelowComp CTA Section */}
            <BelowComp 
                title="Train Before You Perform"
                description="Build confidence in breast biopsy procedures through realistic simulation training."
                buttonText="Submit Enquiry"
                buttonLink="/book-a-demo"
            />
        </div>
    );
};

export default BreastBiopsy;
