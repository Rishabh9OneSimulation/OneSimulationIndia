import React, { useEffect } from 'react';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';

import heroImg from '../../assets/Biopsy/RenalBiopsy/HeroSection.png';

const RenalBiopsy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Renal Biopsy Simulator"
                description="Develop essential skills in ultrasound-guided renal biopsy through realistic, hands-on simulation. Practice accurate needle placement, kidney visualization, and tissue sampling in a safe, repeatable environment before performing real clinical procedures."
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
                                The BIOPSIM Renal Biopsy Simulator is designed to replicate real-world kidney biopsy procedures with lifelike anatomy and ultrasound-compatible tissue. It enables learners to improve procedural accuracy, needle control, and clinical decision-making through structured simulation-based training. Whether you're a resident, fellow, or practicing clinician, the simulator provides a realistic platform to build confidence while eliminating patient risk during early-stage learning.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Engineered for Real Procedural Skill Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center">
                        Engineered for real procedural skill
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Realistic Kidney Anatomy</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Anatomically accurate kidney model with realistic tactile feedback.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Ultrasound-Compatible Tissue</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Clear visualization for authentic ultrasound-guided practice.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Repeatable Training Sessions</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Practice multiple procedures without compromising the simulator.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Replaceable Needle Targets</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Supports repeated biopsy procedures with consistent performance.
                            </p>
                        </div>

                        {/* Card 5 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-purple-50 text-purple-500 flex items-center justify-center shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Realistic Tissue Resistance</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Simulates realistic needle insertion and tissue feel.
                            </p>
                        </div>

                        {/* Card 6 */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shadow-xs shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Faculty Assessment Ready</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Suitable for competency-based teaching and objective skill evaluation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Procedures You Can Practice Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-left">
                        Procedures You Can Practice
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {/* Pill 1 */}
                        {/* <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Core Needle Biopsy</span>
                        </div> */}

                        {/* Pill 2 */}
                        {/* <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-xs">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="8" />
                                    <circle cx="12" cy="12" r="2" />
                                </svg>
                            </div>
                            <span className="font-bold text-gray-900 text-sm sm:text-base">Fine Needle Aspiration (FNA)</span>
                        </div> */}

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

            {/* Benefits Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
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
                                Builds confidence in performing renal biopsy procedures, leading to better patient outcomes.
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

            {/* Application Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center">
                        Application
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                        {/* Application 1 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 sm:gap-4 shadow-2xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#01c2cc] text-white flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Medical Schools</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Essential tool for teaching renal biopsy to medical students and residents.
                            </p>
                        </div>

                        {/* Application 2 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 sm:gap-4 shadow-2xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8b5cf6] text-white flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0V5" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Hospitals</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Enhances training programs for nephrologists, radiologists, and healthcare professionals.
                            </p>
                        </div>

                        {/* Application 3 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 sm:gap-4 shadow-2xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#06b6d4] text-white flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Simulation Centers</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Perfect addition to any simulation-based education facility.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* BelowComp CTA Section */}
            <BelowComp
                title="Train Before You Perform"
                description="Build confidence in renal biopsy procedures through realistic simulation training."
                buttonText="Submit Enquiry"
                buttonLink="/book-a-demo"
            />
        </div>
    );
};

export default RenalBiopsy;
