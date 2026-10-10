import React, { useEffect } from 'react';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';

import heroImg from '../../assets/Biopsy/ThyroidBiopsy/HeroSection.png';
import image2 from '../../assets/Biopsy/ThyroidBiopsy/Image2.png';

const ThyroidBiopsy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Thyroid Biopsy Simulator"
                description="Develop confidence in ultrasound-guided thyroid biopsy through realistic, repeatable, and competency-based simulation."
                imageSrc={heroImg}
            />

            {/* Why Train Before Treating? Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Left Image */}
                        <div className="lg:col-span-5 flex justify-center">
                            <div className="relative p-2 bg-white rounded-3xl border border-gray-100 shadow-md max-w-sm sm:max-w-md lg:max-w-full">
                                <img
                                    src={image2}
                                    alt="Thyroid Biopsy Anatomy Diagram"
                                    className="w-full h-auto rounded-2xl object-contain max-h-[380px]"
                                />
                            </div>
                        </div>

                        {/* Right Text */}
                        <div className="lg:col-span-7 space-y-4">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                                Why Train Before Treating?
                            </h2>
                            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                Thyroid biopsy requires accurate needle placement within small nodules while maintaining continuous ultrasound visualization. The simulator allows learners to repeat the procedure safely until they achieve procedural confidence.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* After training, learners will be able to Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-left">
                        After training, learners will be able to
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                        {/* Container Card 1 (Milestones 01-03) */}
                        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
                            {/* Milestone 1 */}
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#5b6cf6] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Identify thyroid nodules</h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                        Milestone 01 · verified through faculty assessment
                                    </p>
                                </div>
                            </div>

                            <hr className="border-gray-100" />

                            {/* Milestone 2 */}
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#5b6cf6] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Differentiate lesion locations</h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                        Milestone 02 · verified through faculty assessment
                                    </p>
                                </div>
                            </div>

                            <hr className="border-gray-100" />

                            {/* Milestone 3 */}
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#5b6cf6] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Perform ultrasound-guided FNA</h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                        Milestone 03 · verified through faculty assessment
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Container Card 2 (Milestones 04-06) */}
                        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
                            {/* Milestone 4 */}
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#5b6cf6] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Maintain continuous needle visualization</h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                        Milestone 04 · verified through faculty assessment
                                    </p>
                                </div>
                            </div>

                            <hr className="border-gray-100" />

                            {/* Milestone 5 */}
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#5b6cf6] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Improve procedural accuracy</h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                        Milestone 05 · verified through faculty assessment
                                    </p>
                                </div>
                            </div>

                            <hr className="border-gray-100" />

                            {/* Milestone 6 */}
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#5b6cf6] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Build confidence before clinical practice</h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                        Milestone 06 · verified through faculty assessment
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Outcomes that compound Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-gradient-to-b from-[#f8fafc] via-[#f5f3ff]/30 to-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 text-center">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#e6fbff] text-[#01c2cc] text-xs font-semibold uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#01c2cc]" />
                            BENEFITS
                        </div>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight">
                            Outcomes that <span className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#a855f7] bg-clip-text text-transparent">compound</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 pt-2">
                        {/* Outcome 1 */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md shadow-purple-500/5 border border-gray-100 flex flex-col items-start text-left gap-3 hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#3b82f6] to-[#60a5fa] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div className="space-y-1.5">
                                <h4 className="font-bold text-gray-900 text-lg sm:text-xl">Safer Patients</h4>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Competence is proven in simulation long before the first real cannulation.
                                </p>
                            </div>
                        </div>

                        {/* Outcome 2 */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md shadow-purple-500/5 border border-gray-100 flex flex-col items-start text-left gap-3 hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#0284c7] to-[#38bdf8] text-white flex items-center justify-center shadow-md shadow-sky-500/20 shrink-0">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>
                            <div className="space-y-1.5">
                                <h4 className="font-bold text-gray-900 text-lg sm:text-xl">Faster Proficiency</h4>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Structured repetition compresses the learning curve from months to weeks.
                                </p>
                            </div>
                        </div>

                        {/* Outcome 3 */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md shadow-purple-500/5 border border-gray-100 flex flex-col items-start text-left gap-3 hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#8b5cf6] to-[#c084fc] text-white flex items-center justify-center shadow-md shadow-purple-500/20 shrink-0">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4m6 17v-5m0 0a2 2 0 100-4 2 2 0 000 4zm0 0h10.378A1.622 1.622 0 0021 15.378V4.622A1.622 1.622 0 003 4.622v10.756A1.622 1.622 0 004.622 17H13z" />
                                </svg>
                            </div>
                            <div className="space-y-1.5">
                                <h4 className="font-bold text-gray-900 text-lg sm:text-xl">Measurable Outcomes</h4>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Objective scoring turns subjective supervision into defensible assessment data.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Training Workflow Section: Learn the Complete Procedure */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
                    <div className="space-y-1">
                        <span className="text-xs font-bold text-[#01c2cc] uppercase tracking-wider">
                            TRAINING WORKFLOW
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Learn the Complete Procedure
                        </h2>
                    </div>

                    {/* Workflow Steps Grid / Timeline */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
                        {/* Step 1 */}
                        <div className="flex flex-col gap-3 relative">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-white flex items-center justify-center shadow-md">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">STEP 1</span>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Patient Positioning</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Neck extension and probe ergonomics.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col gap-3 relative">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center shadow-md">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                            </div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">STEP 2</span>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Ultrasound Assessment</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Systematic transverse and longitudinal sweep.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col gap-3 relative">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center shadow-md">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="9" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="12" cy="12" r="1" />
                                </svg>
                            </div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">STEP 3</span>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Nodule Identification</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Locate, measure and characterise lesions.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col gap-3 relative">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center shadow-md">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">STEP 4</span>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Needle Guidance</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                In-plane and out-of-plane approaches.
                            </p>
                        </div>

                        {/* Step 5 */}
                        <div className="flex flex-col gap-3 relative">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white flex items-center justify-center shadow-md">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">STEP 5</span>
                            <h3 className="font-bold text-gray-900 text-base sm:text-lg">Sample Collection</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Aspiration technique and sample adequacy.
                            </p>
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
                                Builds confidence in performing thyroid biopsy procedures, leading to better patient outcomes.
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
                                Essential tool for teaching thyroid biopsy to medical students and residents.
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
                                Enhances training programs for endocrinologists, radiologists, and healthcare professionals.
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
                title="Practice Precision. Build Confidence."
                description="Prepare for real-world thyroid biopsy procedures using advanced simulation technology."
                buttonText="Submit Enquiry"
                buttonLink="/book-a-demo"
            />
        </div>
    );
};

export default ThyroidBiopsy;
