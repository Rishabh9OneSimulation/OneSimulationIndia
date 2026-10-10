import React from "react";
import { Link } from "react-router-dom";
import { biopsyProducts } from "../productData/biopsy";
import Card from "../productData/Card";

import thyroidImg from "../assets/ProductPortfolio/Biopsy/Thyroid.png";
import boneImg from "../assets/ProductPortfolio/Biopsy/Bone.png";
import breastImg from "../assets/ProductPortfolio/Biopsy/Breast.png";
import prostateImg from "../assets/ProductPortfolio/Biopsy/Prostate.png";
import renalImg from "../assets/ProductPortfolio/Biopsy/Renal.png";
import liverImg from "../assets/ProductPortfolio/Biopsy/Liver.png";

const BiopsyLandingPage = () => {
    // Map product IDs to their corresponding routes
    const routeMap = {
        1: "/portfolio/biopsy-renal",
        2: "/portfolio/biopsy-liver",
        3: "/portfolio/biopsy-thyroid",
        4: "/portfolio/biopsy-breast",
        5: "/portfolio/biopsy-bone",
        6: "/portfolio/biopsy-prostate"
    };

    const scrollToProducts = () => {
        const element = document.getElementById("biopsy-products-section");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/50">
            <style>{`
        @keyframes float-hero {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(0.5deg); }
        }
        .animate-float-hero {
          animation: float-hero 6s ease-in-out infinite;
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(120px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
        }
        @media (min-width: 1024px) {
          @keyframes orbit {
            0% { transform: rotate(0deg) translateX(190px) rotate(0deg); }
            100% { transform: rotate(360deg) translateX(190px) rotate(-360deg); }
          }
        }
        .orbit-item-1 { animation: orbit 20s linear infinite; animation-delay: -0s; }
        .orbit-item-2 { animation: orbit 20s linear infinite; animation-delay: -3.33s; }
        .orbit-item-3 { animation: orbit 20s linear infinite; animation-delay: -6.66s; }
        .orbit-item-4 { animation: orbit 20s linear infinite; animation-delay: -10s; }
        .orbit-item-5 { animation: orbit 20s linear infinite; animation-delay: -13.33s; }
        .orbit-item-6 { animation: orbit 20s linear infinite; animation-delay: -16.66s; }
      `}</style>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-[82px] pb-12 lg:pt-[110px] lg:pb-16 bg-gradient-to-br from-[#f8fafc] via-[#eff6ff] to-[#f0f9ff]">
                {/* Ambient background decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#0284c7]/10 to-[#0ea5e9]/10 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse duration-[8000ms]" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-sky-100/40 rounded-full blur-2xl -z-10 pointer-events-none" />

                {/* SVG Patterns definition for Biopsy */}
                <svg className="absolute w-0 h-0" width="0" height="0">
                    <defs>
                        <pattern id="stripes-light-sky" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#0ea5e9" strokeWidth="2.5" />
                        </pattern>
                        <pattern id="stripes-dark-sky" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#0284c7" strokeWidth="2.5" />
                        </pattern>
                    </defs>
                </svg>

                {/* Striped Background Circles Spread Across Hero */}
                <svg className="absolute top-[15%] left-[2%] lg:left-[5%] w-16 h-16 opacity-60 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-sky)" />
                </svg>
                <svg className="absolute bottom-[20%] left-[10%] lg:left-[20%] w-24 h-24 opacity-40 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-sky)" />
                </svg>
                <svg className="absolute top-[5%] left-[45%] w-12 h-12 opacity-50 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-sky)" />
                </svg>
                <svg className="absolute bottom-[10%] left-[40%] lg:left-[50%] w-20 h-20 opacity-30 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-sky)" />
                </svg>
                <svg className="absolute top-[25%] right-[5%] lg:right-[15%] w-20 h-20 opacity-60 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-sky)" />
                </svg>
                <svg className="absolute bottom-[15%] right-[2%] lg:right-[5%] w-14 h-14 opacity-50 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-sky)" />
                </svg>

                {/* Additional Center Area Stickers */}
                <svg className="absolute top-[40%] left-[30%] lg:left-[35%] w-14 h-14 opacity-50 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-sky)" />
                </svg>
                <svg className="absolute top-[35%] right-[30%] lg:right-[35%] w-20 h-20 opacity-40 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-sky)" />
                </svg>
                <svg className="absolute top-[60%] left-[40%] lg:left-[50%] w-16 h-16 opacity-30 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-sky)" />
                </svg>
                <svg className="absolute bottom-[30%] right-[35%] lg:right-[45%] w-10 h-10 opacity-60 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-sky)" />
                </svg>

                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Hero Left Content */}
                        <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0284c7]/10 to-[#0ea5e9]/10 border border-[#0284c7]/20 text-[#0284c7] text-sm font-semibold shadow-sm">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#0284c7] animate-pulse" />
                                BIOPSIM Series
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight">
                                Advanced Biopsy
                                <span className="block mt-2 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent">
                                    Clinical Training
                                </span>
                            </h1>
                            <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl">
                                Experience precision and confidence in image-guided biopsy procedures. Our BIOPSIM series provides hyper-realistic ultrasound-guided training models for a variety of critical diagnostic biopsies.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <button
                                    onClick={scrollToProducts}
                                    className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] hover:from-[#00b5be] hover:to-[#6d25d1] text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-blue-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                                >
                                    View Simulators
                                </button>
                                <Link
                                    to="/download-brochure?productId=12&productName=BIOPSIM%20Biopsy%20Simulators"
                                    className="inline-flex items-center justify-center bg-white border border-gray-200 hover:border-[#01c2cc] hover:text-[#01c2cc] text-gray-700 font-bold px-8 py-4 rounded-full shadow-sm hover:shadow transition-all duration-300 transform hover:scale-[1.02]"
                                >
                                    Download Brochure
                                </Link>
                            </div>
                        </div>

                        {/* Hero Right Image - Orbiting Layout */}
                        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[400px] lg:min-h-[500px] overflow-visible">
                            {/* Central Circle */}
                            <div className="absolute w-[160px] h-[160px] lg:w-[256px] lg:h-[256px] bg-gradient-to-br from-[#22d3ee] via-[#3b82f6] to-[#7c3aed] rounded-full z-10 flex flex-col items-center justify-center shadow-2xl shadow-indigo-500/30">
                                {/* Concentric rings */}
                                <div className="absolute inset-[8px] lg:inset-[10px] border border-white/40 rounded-full pointer-events-none" />
                                <div className="absolute inset-[16px] lg:inset-[20px] border border-white/20 rounded-full pointer-events-none" />

                                <span className="text-white text-[9px] lg:text-xs tracking-[0.3em] uppercase font-medium mb-1 lg:mb-2 relative z-20">Series</span>
                                <span className="text-white font-black text-2xl lg:text-4xl tracking-wider mb-1 lg:mb-2 relative z-20 drop-shadow-sm">BIOPSIM</span>
                                <span className="text-white text-[10px] lg:text-sm font-medium relative z-20 text-center px-2">Biopsy Simulation</span>
                            </div>

                            {/* Orbiting Images */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="orbit-item-1 absolute w-[84px] h-[64px] lg:w-[130px] lg:h-[96px] bg-white rounded-xl lg:rounded-2xl shadow-lg border border-sky-100 flex items-center justify-center z-20 overflow-hidden p-1 lg:p-1.5">
                                    <img src={thyroidImg} alt="Thyroid" className="w-full rounded-xl h-full object-contain" />
                                </div>
                                <div className="orbit-item-2 absolute w-[84px] h-[64px] lg:w-[130px] lg:h-[96px] bg-white rounded-xl lg:rounded-2xl shadow-lg border border-sky-100 flex items-center justify-center z-20 overflow-hidden p-1 lg:p-1.5">
                                    <img src={boneImg} alt="Bone" className="w-full rounded-xl h-full object-contain" />
                                </div>
                                <div className="orbit-item-3 absolute w-[84px] h-[64px] lg:w-[130px] lg:h-[96px] bg-white rounded-xl lg:rounded-2xl shadow-lg border border-sky-100 flex items-center justify-center z-20 overflow-hidden p-1 lg:p-1.5">
                                    <img src={breastImg} alt="Breast" className="w-full rounded-xl h-full object-contain" />
                                </div>
                                <div className="orbit-item-4 absolute w-[84px] h-[64px] lg:w-[130px] lg:h-[96px] bg-white rounded-xl lg:rounded-2xl shadow-lg border border-sky-100 flex items-center justify-center z-20 overflow-hidden p-1 lg:p-1.5">
                                    <img src={prostateImg} alt="Prostate" className="w-full rounded-xl h-full object-contain" />
                                </div>
                                <div className="orbit-item-5 absolute w-[84px] h-[64px] lg:w-[130px] lg:h-[96px] bg-white rounded-xl lg:rounded-2xl shadow-lg border border-sky-100 flex items-center justify-center z-20 overflow-hidden p-1 lg:p-1.5">
                                    <img src={renalImg} alt="Renal" className="w-full rounded-xl h-full object-contain" />
                                </div>
                                <div className="orbit-item-6 absolute w-[84px] h-[64px] lg:w-[130px] lg:h-[96px] bg-white rounded-xl lg:rounded-2xl shadow-lg border border-sky-100 flex items-center justify-center z-20 overflow-hidden p-1 lg:p-1.5">
                                    <img src={liverImg} alt="Liver" className="w-full rounded-xl h-full object-contain" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Section */}
            <section id="biopsy-products-section" className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Our Biopsy Simulators
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Explore our comprehensive range of specialized procedure models built for high-fidelity clinical training.
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {biopsyProducts.map((product) => (
                            <Card
                                key={product.id}
                                id={product.id}
                                image={product.image}
                                name={product.name}
                                description={product.description}
                                link={routeMap[product.id] || "/coming-soon"}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why BIOPSIM Section */}
            <section className="py-20 bg-gradient-to-r from-[#e0f2fe]/50 via-[#f0f9ff]/50 to-[#e0f2fe]/50 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Info Column */}
                        <div className="lg:col-span-6 space-y-6 text-left">
                            <span className="text-[#0284c7] text-xs font-bold uppercase tracking-wider block">
                                Why BIOPSIM
                            </span>
                            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                                The Complete Biopsy
                                <span className="block mt-2 bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] bg-clip-text text-transparent">
                                    Training Ecosystem
                                </span>
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                                BIOPSIM brings together anatomic fidelity, haptic precision, and procedure-specific design into a single training platform — built with one purpose: clinician confidence when it matters most.
                            </p>
                        </div>

                        {/* Right Checklist Box */}
                        <div className="lg:col-span-6">
                            <div className="bg-[#0b1224] rounded-3xl p-8 lg:p-10 text-white shadow-xl space-y-5 text-left">
                                {[
                                    "Realistic Ultrasound-Guided Practice",
                                    "Realistic Anatomy",
                                    "Needle Guidance",
                                    "Multiple Pathology Scenarios",
                                    "Reusable and Durable Design",
                                    "Safe, Repeatable Training Environment"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full bg-[#0ea5e9]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <svg className="w-4 h-4 text-[#0ea5e9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-gray-200 font-semibold text-base lg:text-lg">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Designed For Section */}
            <section className="pt-16 pb-0 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-gradient-to-r from-[#0a0f1d] via-[#11192e] to-[#0a0f1d] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
                        {/* Ambient glows inside dark box */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-[#0284c7]/10 rounded-full blur-3xl -z-10" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0ea5e9]/10 rounded-full blur-3xl -z-10" />

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                            {/* Left text info */}
                            <div className="lg:col-span-6 space-y-6 text-left">
                                <span className="text-[#0ea5e9] text-xs font-bold uppercase tracking-wider block">
                                    Who can use
                                </span>
                                <h2 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                                    Built for the clinicians{" "}
                                    <span className="block mt-2 bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8] bg-clip-text text-transparent">
                                        mastering biopsies.
                                    </span>
                                </h2>
                                <p className="text-gray-400 text-base lg:text-lg max-w-md">
                                    Whether you're training future clinicians or enhancing procedural expertise, BIOPSIM adapts to your educational and clinical training needs.
                                </p>
                            </div>

                            {/* Right badges list */}
                            <div className="lg:col-span-6 flex flex-wrap gap-3 justify-start lg:justify-end">
                                {[
                                    "Interventional Radiologists",
                                    "Surgeons & Specialists",
                                    "Diagnostic Physicians",
                                    "Medical Residents",
                                    "Simulation Centres",
                                    "Medical Universities",
                                    "Teaching Hospitals"
                                ].map((badge, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-full text-white text-sm lg:text-base font-semibold hover:bg-white/10 transition-colors duration-300"
                                    >
                                        <svg className="w-4 h-4 text-[#0ea5e9] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{badge}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Talk to Us Section */}
            <section className="pt-16 pb-16 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-white border border-gray-100 shadow-2xl rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                        {/* Left column */}
                        <div className="lg:col-span-5 bg-gradient-to-br from-[#0284c7] to-[#0369a1] p-6 sm:p-8 lg:p-12 flex flex-col justify-between text-left text-white relative overflow-hidden">
                            {/* Subtle background circles */}
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />

                            <div className="space-y-3 z-10">
                                <span className="text-white/60 text-xs font-bold uppercase tracking-wider block">
                                    One Simulation
                                </span>
                                <h3 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
                                    BIOPSIM™
                                    <span className="block text-2xl lg:text-3xl text-sky-300 mt-1 font-semibold">
                                        Clinical Series
                                    </span>
                                </h3>
                            </div>

                            <p className="text-white/80 text-base lg:text-lg leading-relaxed mt-8 lg:mt-0 font-medium z-10">
                                Master Biopsy Procedures Through Realistic Simulation
                            </p>
                        </div>

                        {/* Right white column */}
                        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 text-left space-y-6 flex flex-col justify-start lg:justify-between">
                            <div className="space-y-2">
                                <span className="text-[#0284c7] text-xs font-bold uppercase tracking-wider block">
                                    Contact
                                </span>
                                <h3 className="text-3xl font-extrabold text-gray-900">
                                    Talk to Us
                                </h3>
                                <p className="text-gray-500 text-sm lg:text-base">
                                    We'll help you scope hardware, licenses, and faculty rollout for your lab.
                                </p>
                            </div>

                            {/* Contact Information Details */}
                            <div className="space-y-4">
                                {/* Website */}
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className="text-xs text-gray-400 block font-semibold uppercase">Website</span>
                                        <a href="https://www.onesimulation.co.in" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base font-bold text-gray-700 hover:text-[#0284c7] transition-colors block break-all">
                                            www.onesimulation.co.in
                                        </a>
                                    </div>
                                </div>

                                {/* Sales */}
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className="text-xs text-gray-400 block font-semibold uppercase">Sales</span>
                                        <a href="mailto:Sales@onesimulation.co.in" className="text-sm sm:text-base font-bold text-gray-700 hover:text-[#0284c7] transition-colors block break-all">
                                            Sales@onesimulation.co.in
                                        </a>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className="text-xs text-gray-400 block font-semibold uppercase">Phone</span>
                                        <a href="tel:+919958284449" className="text-sm sm:text-base font-bold text-gray-700 hover:text-[#0284c7] transition-colors block break-all">
                                            +91 99582 84449
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    to="/book-a-demo"
                                    className="bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-bold px-8 py-3.5 rounded-full shadow-lg shadow-sky-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] text-center cursor-pointer"
                                >
                                    Submit Enquiry
                                </Link>
                                <Link
                                    to="/download-brochure?productId=12&productName=Biopsy%20Simulators"
                                    className="inline-flex items-center justify-center bg-white border border-gray-200 hover:border-[#0284c7] hover:text-[#0284c7] text-gray-700 font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all duration-300 transform hover:scale-[1.02] text-center"
                                >
                                    Download Brochure
                                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BiopsyLandingPage;
