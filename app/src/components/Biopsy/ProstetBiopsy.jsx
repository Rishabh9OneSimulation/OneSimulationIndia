import React, { useEffect } from 'react';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';

import heroImg from '../../assets/Biopsy/ProstetBiopsy/HeroSection.jpg';

const ProstetBiopsy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-16 sm:pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Prostate Biopsy Simulator"
                description="Develop confidence in prostate biopsy procedures using a realistic simulator that enables learners to practice probe handling, needle guidance, lesion targeting, and systematic biopsy techniques in a safe and repeatable environment."
                imageSrc={heroImg}
            />

            {/* Precision Starts with Proper Training Section */}
            <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-center">
                            <div className="lg:col-span-5">
                                <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                                    Precision Starts with Proper Training
                                </h2>
                            </div>
                            <div className="lg:col-span-7">
                                <p className="text-gray-600 text-xs sm:text-base leading-relaxed">
                                    Ultrasound-guided prostate biopsy requires accurate probe positioning, precise needle placement, and consistent sampling techniques. This simulator allows learners to build procedural skills before performing biopsies in clinical practice.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* After training, learners will be able to Section */}
            <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-left">
                        After training, learners will be able to
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
                        {/* Left Container (Milestones 01-03) */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs relative">
                            {/* Vertical Line Container */}
                            <div className="space-y-5 sm:space-y-6 relative pl-1 sm:pl-3">
                                <div className="absolute left-[20px] sm:left-[27px] top-6 bottom-6 w-[2px] bg-sky-200 -z-0" />

                                {/* Step 01 */}
                                <div className="flex items-start gap-3 sm:gap-4 relative z-10">
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-[11px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                        01
                                    </div>
                                    <div className="bg-sky-50/50 border border-sky-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex-1">
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Patient Positioning</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed">
                                            Learn correct patient posture.
                                        </p>
                                    </div>
                                </div>

                                {/* Step 02 */}
                                <div className="flex items-start gap-3 sm:gap-4 relative z-10">
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-[11px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                        02
                                    </div>
                                    <div className="bg-sky-50/50 border border-sky-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex-1">
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Probe Placement</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed">
                                            Master transrectal ultrasound probe insertion technique and initial positioning.
                                        </p>
                                    </div>
                                </div>

                                {/* Step 03 */}
                                <div className="flex items-start gap-3 sm:gap-4 relative z-10">
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-[11px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                        03
                                    </div>
                                    <div className="bg-sky-50/50 border border-sky-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex-1">
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Prostate Visualization</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed">
                                            Identify prostate zones, boundaries, and anatomical landmarks on ultrasound.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Container (Milestones 04-06) */}
                        <div className="bg-white border border-gray-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs relative">
                            {/* Vertical Line Container */}
                            <div className="space-y-5 sm:space-y-6 relative pl-1 sm:pl-3">
                                <div className="absolute left-[20px] sm:left-[27px] top-6 bottom-6 w-[2px] bg-sky-200 -z-0" />

                                {/* Step 04 */}
                                <div className="flex items-start gap-3 sm:gap-4 relative z-10">
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-[11px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                        04
                                    </div>
                                    <div className="bg-sky-50/50 border border-sky-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex-1">
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Needle Alignment</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed">
                                            Practice precise needle trajectory planning and guide channel alignment.
                                        </p>
                                    </div>
                                </div>

                                {/* Step 05 */}
                                <div className="flex items-start gap-3 sm:gap-4 relative z-10">
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-[11px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                        05
                                    </div>
                                    <div className="bg-sky-50/50 border border-sky-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex-1">
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Biopsy Sampling</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed">
                                            Biopsy protocol with consistent targeting.
                                        </p>
                                    </div>
                                </div>

                                {/* Step 06 */}
                                <div className="flex items-start gap-3 sm:gap-4 relative z-10">
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-[11px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                        06
                                    </div>
                                    <div className="bg-sky-50/50 border border-sky-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex-1">
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Procedure Review</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-relaxed">
                                            Assess sampling adequacy, review needle paths, and debrief with faculty feedback.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Built for Clinical Realism Section */}
            <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-12">
                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center">
                        Built for Clinical Realism
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {/* Feature 1 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-2xs flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-pink-100/70 text-pink-500 flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Realistic Prostate Anatomy</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                High-fidelity phantom replicates prostate zones, seminal vesicles, and surrounding tissue layers for authentic tactile feedback.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-2xs flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-100/70 text-sky-500 flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Ultrasound Compatible Simulator</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Tissue-mimicking material provides clear echogenicity matching real ultrasound imaging across standard probe frequencies.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-2xs flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-100/70 text-purple-500 flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="9" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="12" cy="12" r="1" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Needle Guidance Training</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Practice needle angulation through the biopsy guide channel with tactile resistance that mirrors live procedural feel.
                            </p>
                        </div>

                        {/* Feature 4 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-2xs flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-100/70 text-indigo-500 flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Biopsy Practice</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Targeted biopsy protocols repeatedly without specimen degradation.
                            </p>
                        </div>

                        {/* Feature 5 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-2xs flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-100/70 text-emerald-500 flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Repeatable Procedures</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Modular phantom design supports hundreds of practice sessions with consistent tissue response across all cores.
                            </p>
                        </div>

                        {/* Feature 6 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-2xs flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-100/70 text-orange-500 flex items-center justify-center shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm sm:text-lg">Faculty Assessment Ready</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Structured competency checklists and performance metrics support OSCE-style assessment and program accreditation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center">
                        Benefits
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                        {/* Benefit 1 */}
                        <div className="bg-white border border-gray-200/80 rounded-xl sm:rounded-2xl p-5 sm:p-8 text-center flex flex-col items-center gap-3 sm:gap-4 shadow-xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#3b82f6] text-[#3b82f6] flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-xl">Enhanced Competence</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Builds confidence in performing prostate biopsy procedures, leading to better patient outcomes.
                            </p>
                        </div>

                        {/* Benefit 2 */}
                        <div className="bg-white border border-gray-200/80 rounded-xl sm:rounded-2xl p-5 sm:p-8 text-center flex flex-col items-center gap-3 sm:gap-4 shadow-xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#10b981] text-[#10b981] flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-xl">Risk-Free Learning</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Safe environment to practice and perfect techniques without real-life risks.
                            </p>
                        </div>

                        {/* Benefit 3 */}
                        <div className="bg-white border border-gray-200/80 rounded-xl sm:rounded-2xl p-5 sm:p-8 text-center flex flex-col items-center gap-3 sm:gap-4 shadow-xs sm:col-span-2 lg:col-span-1">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#8b5cf6] text-[#8b5cf6] flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-xl">Continuing Education</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Ideal for ongoing professional development and skill enhancement.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Application Section */}
            <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center">
                        Application
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                        {/* Application 1 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl sm:rounded-2xl p-5 sm:p-8 flex flex-col gap-3 sm:gap-4 shadow-2xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#01c2cc] text-white flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-xl">Medical Schools</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Essential tool for teaching prostate biopsy to medical students and residents.
                            </p>
                        </div>

                        {/* Application 2 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl sm:rounded-2xl p-5 sm:p-8 flex flex-col gap-3 sm:gap-4 shadow-2xs">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8b5cf6] text-white flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0V5" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-xl">Hospitals</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Enhances training programs for urologists, radiologists, and healthcare professionals.
                            </p>
                        </div>

                        {/* Application 3 */}
                        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl sm:rounded-2xl p-5 sm:p-8 flex flex-col gap-3 sm:gap-4 shadow-2xs sm:col-span-2 lg:col-span-1">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#06b6d4] text-white flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-base sm:text-xl">Simulation Centers</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                Perfect addition to any simulation-based education facility.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* BelowComp CTA Section */}
            <BelowComp
                title="Train with Precision. Perform with Confidence."
                description="Experience realistic prostate biopsy simulation powered by ultrasound-guided training."
                buttonText="Submit Enquiry"
                buttonLink="/book-a-demo"
            />
        </div>
    );
};

export default ProstetBiopsy;
