import React, { useEffect } from 'react';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';

import heroImg from '../../assets/Biopsy/LiverBiopsy/HeroSection.png';

const LiverBiopsy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Liver Biopsy Simulator"
                description="Master ultrasound-guided liver biopsy with a realistic simulator designed to improve targeting accuracy, needle control, and procedural confidence before treating real patients."
                imageSrc={heroImg}
            />

            {/* Clinical Overview Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xs border border-gray-200/80 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                        <div className="lg:col-span-5 space-y-1.5">
                            <span className="text-xs sm:text-sm font-medium text-gray-400 tracking-wide">
                                Clinical Overview
                            </span>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                                Improve Precision Before Clinical Practice
                            </h2>
                        </div>
                        <div className="lg:col-span-7">
                            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                Ultrasound-guided liver biopsy requires accurate lesion localization and controlled needle placement. The simulator enables learners to develop confidence through structured, repeatable practice without patient risk.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Training Objectives Section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-left">
                        Training Objectives
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xs hover:shadow-md transition-shadow flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Ultrasound-Based Lesion Identification</h3>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Recognise focal liver lesions and surrounding structures on live imaging.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xs hover:shadow-md transition-shadow flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Real-Time Needle Guidance</h3>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Maintain in-plane needle visualisation from skin to target.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xs hover:shadow-md transition-shadow flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5a1.5 1.5 0 013 0v6m0-6a1.5 1.5 0 013 0V11" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Hand-Eye Coordination</h3>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Synchronise probe control and needle advancement with confidence.
                                </p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xs hover:shadow-md transition-shadow flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Safe Needle Path Planning</h3>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Choose entry points and trajectories that avoid critical vasculature.
                                </p>
                            </div>
                        </div>

                        {/* Card 5 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xs hover:shadow-md transition-shadow flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="9" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="12" cy="12" r="1" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Targeted Tissue Sampling</h3>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Acquire adequate cores from lesions of varying depth and size.
                                </p>
                            </div>
                        </div>

                        {/* Card 6 */}
                        <div className="bg-white border border-gray-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xs hover:shadow-md transition-shadow flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                </svg>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Clinical Decision Making</h3>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Judge approach, sample adequacy and next steps under realistic conditions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose the Liver Biopsy Simulator? / Outcomes section */}
            <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-20 bg-gradient-to-b from-[#f8fafc] via-[#f5f3ff]/30 to-[#f8fafc]">
                <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 text-center">
                    <div className="space-y-2">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Why Choose the Liver Biopsy Simulator?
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
                                Builds confidence in performing liver biopsy procedures, leading to better patient outcomes.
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
                                Essential tool for teaching liver biopsy to medical students and residents.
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
                                Enhances training programs for hepatologists, radiologists, and healthcare professionals.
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
                title="Train with Precision. Perform with Confidence."
                description="Experience realistic liver biopsy simulation designed for modern interventional radiology training."
                buttonText="Submit Enquiry"
                buttonLink="/book-a-demo"
            />
        </div>
    );
};

export default LiverBiopsy;
