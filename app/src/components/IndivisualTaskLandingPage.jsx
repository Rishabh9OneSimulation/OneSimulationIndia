import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { individualTaskSeriesProducts } from '../productData/IndividualTask';
import Card from '../productData/Card';

import hero1 from '../assets/ProductPortfolio/Individual Task series/Hero1.png';
import hero2 from '../assets/ProductPortfolio/Individual Task series/Hero2.png';
import hero3 from '../assets/ProductPortfolio/Individual Task series/Hero3.png';
import hero4 from '../assets/ProductPortfolio/Individual Task series/Hero4.png';

const IndivisualTaskLandingPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToProducts = () => {
        document.getElementById("individual-products-section")?.scrollIntoView({ behavior: "smooth" });
    };

    const routeMap = {
        1: "/portfolio/bulls-eye",
        2: "/portfolio/bulls-eye-gyn",
        3: "/portfolio/bulls-eye-msk",
        4: "/portfolio/bulls-eye-breast"
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans selection:bg-indigo-500/30">
            <style>{`
                @keyframes float-hero-1 {
                    0%, 100% { transform: translateY(0) rotate(-2deg); }
                    50% { transform: translateY(-15px) rotate(1deg); }
                }
                @keyframes float-hero-2 {
                    0%, 100% { transform: translateY(0) rotate(2deg); }
                    50% { transform: translateY(-10px) rotate(-1deg); }
                }
                @keyframes float-hero-3 {
                    0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
                    50% { transform: translateY(-12px) rotate(-2deg) scale(1.02); }
                }
                @keyframes float-hero-4 {
                    0%, 100% { transform: translateY(0) rotate(-1deg) scale(1); }
                    50% { transform: translateY(-8px) rotate(2deg) scale(1.01); }
                }
                .animate-float-hero-1 { animation: float-hero-1 6s ease-in-out infinite; }
                .animate-float-hero-2 { animation: float-hero-2 7s ease-in-out infinite 0.5s; }
                .animate-float-hero-3 { animation: float-hero-3 5.5s ease-in-out infinite 1s; }
                .animate-float-hero-4 { animation: float-hero-4 6.5s ease-in-out infinite 1.5s; }
            `}</style>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-[82px] pb-12 lg:pt-[110px] lg:pb-16 bg-gradient-to-br from-[#f8fafc] via-[#eff6ff] to-[#f0f9ff]">
                {/* Ambient background decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#4f46e5]/10 to-[#8b5cf6]/10 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse duration-[8000ms]" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-100/40 rounded-full blur-2xl -z-10 pointer-events-none" />

                {/* SVG Patterns definition */}
                <svg className="absolute w-0 h-0" width="0" height="0">
                    <defs>
                        <pattern id="stripes-light" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#8b5cf6" strokeWidth="2.5" />
                        </pattern>
                        <pattern id="stripes-dark" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#4f46e5" strokeWidth="2.5" />
                        </pattern>
                    </defs>
                </svg>

                {/* Striped Background Circles Spread Across Hero */}
                <svg className="absolute top-[15%] left-[2%] lg:left-[5%] w-16 h-16 opacity-60 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light)" />
                </svg>
                <svg className="absolute bottom-[20%] left-[10%] lg:left-[20%] w-24 h-24 opacity-40 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark)" />
                </svg>
                <svg className="absolute top-[5%] left-[45%] w-12 h-12 opacity-50 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark)" />
                </svg>
                <svg className="absolute bottom-[10%] left-[40%] lg:left-[50%] w-20 h-20 opacity-30 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light)" />
                </svg>
                <svg className="absolute top-[25%] right-[5%] lg:right-[15%] w-20 h-20 opacity-60 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark)" />
                </svg>
                <svg className="absolute bottom-[15%] right-[2%] lg:right-[5%] w-14 h-14 opacity-50 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light)" />
                </svg>

                {/* Additional Center Area Stickers */}
                <svg className="absolute top-[40%] left-[30%] lg:left-[35%] w-14 h-14 opacity-50 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light)" />
                </svg>
                <svg className="absolute top-[35%] right-[30%] lg:right-[35%] w-20 h-20 opacity-40 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark)" />
                </svg>
                <svg className="absolute top-[60%] left-[40%] lg:left-[50%] w-16 h-16 opacity-30 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark)" />
                </svg>
                <svg className="absolute bottom-[30%] right-[35%] lg:right-[45%] w-10 h-10 opacity-60 z-0 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light)" />
                </svg>

                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Hero Left Content */}
                        <div className="lg:col-span-6 space-y-6 lg:space-y-8 text-left z-20">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#4f46e5]/10 to-[#8b5cf6]/10 border border-[#4f46e5]/20 text-[#4f46e5] text-sm font-semibold shadow-sm">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#4f46e5] animate-pulse" />
                                Individual Task Series
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight">
                                Bull's Eye
                                <span className="block mt-2 bg-gradient-to-r from-[#4f46e5] to-[#8b5cf6] bg-clip-text text-transparent">
                                    Needle Guidance
                                </span>
                            </h1>
                            <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl">
                                Master fundamental clinical tasks with the Bull's Eye simulator series. Designed to build precision and confidence in ultrasound-guided needle interventions across multiple specialties.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <button
                                    onClick={scrollToProducts}
                                    className="bg-gradient-to-r from-[#4f46e5] to-[#8b5cf6] hover:from-[#4338ca] hover:to-[#7c3aed] text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-indigo-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                                >
                                    View Simulators
                                </button>
                                <Link
                                    to="/download-brochure?productId=18&productName=Individual%20Task%20Series"
                                    className="inline-flex items-center justify-center bg-white border border-gray-200 hover:border-[#4f46e5] hover:text-[#4f46e5] text-gray-700 font-bold px-8 py-4 rounded-full shadow-sm hover:shadow transition-all duration-300 transform hover:scale-[1.02]"
                                >
                                    Download Brochure
                                </Link>
                            </div>
                        </div>

                        {/* Hero Right Images */}
                        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
                            <div className="grid grid-cols-2 gap-4 sm:gap-6 w-[85%] max-w-md relative z-10 p-4">
                                {/* Image 1 */}
                                <img
                                    src={hero1}
                                    alt="Bull's Eye Training 1"
                                    className="w-full aspect-square rounded-2xl shadow-xl shadow-indigo-900/10 object-cover animate-float-hero-1"
                                />
                                {/* Image 2 */}
                                <img
                                    src={hero2}
                                    alt="Bull's Eye Training 2"
                                    className="w-full aspect-square rounded-2xl shadow-xl shadow-indigo-900/10 object-cover animate-float-hero-2"
                                />
                                {/* Image 3 */}
                                <img
                                    src={hero3}
                                    alt="Bull's Eye Training 3"
                                    className="w-full aspect-square rounded-2xl shadow-xl shadow-indigo-900/10 object-cover animate-float-hero-3"
                                />
                                {/* Image 4 */}
                                <img
                                    src={hero4}
                                    alt="Bull's Eye Training 4"
                                    className="w-full aspect-square rounded-2xl shadow-xl shadow-indigo-900/10 object-cover animate-float-hero-4"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Section */}
            <section id="individual-products-section" className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Our Bull's Eye Simulators
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Explore our comprehensive range of specialized procedure models built for high-fidelity clinical training.
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {individualTaskSeriesProducts.map((product) => (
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

            {/* Built for Focused Skill Training Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 text-center mb-12">
                        Built for Focused Skill Training
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Card 1 */}
                        <div className="bg-[#f0fdfa]/80 rounded-2xl border border-teal-100/80 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="9" strokeWidth="2" />
                                    <circle cx="12" cy="12" r="5" strokeWidth="2" />
                                    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                                </svg>
                            </div>
                            <span className="text-gray-900 font-bold text-sm lg:text-base leading-snug text-left">Realistic Anatomy</span>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-slate-50/80 rounded-2xl border border-slate-200/60 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12h3l3-8 4 16 3-10 2 4h3" />
                                </svg>
                            </div>
                            <span className="text-gray-900 font-bold text-sm lg:text-base leading-snug text-left">Ultrasound Compatible Materials</span>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-[#faf5ff]/80 rounded-2xl border border-purple-100/80 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="text-gray-900 font-bold text-sm lg:text-base leading-snug text-left">Reusable Simulator</span>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-[#fdf4ff]/80 rounded-2xl border border-fuchsia-100/80 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v6.5" />
                                </svg>
                            </div>
                            <span className="text-gray-900 font-bold text-sm lg:text-base leading-snug text-left">Needle Control & Depth Judgment</span>
                        </div>

                        {/* Card 5 - Col 2 on LG */}
                        <div className="lg:col-start-2 bg-[#f0fdfa]/80 rounded-2xl border border-teal-100/80 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v5l-3-2-3 2v-5M12 15a5 5 0 100-10 5 5 0 000 10z" />
                                </svg>
                            </div>
                            <span className="text-gray-900 font-bold text-sm lg:text-base leading-snug text-left">Faculty Assessment Ready</span>
                        </div>

                        {/* Card 6 - Col 3 on LG */}
                        <div className="lg:col-start-3 bg-[#eff6ff]/80 rounded-2xl border border-blue-100/80 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-tr from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <span className="text-gray-900 font-bold text-sm lg:text-base leading-snug text-left">Safe & Controlled Training</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who Should Use Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#f5f3ff] rounded-3xl p-8 lg:p-12 border border-slate-200/60 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 rounded-full blur-3xl -z-0" />

                        <div className="relative z-10 mb-8">
                            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight text-left">
                                Who <span className="bg-gradient-to-r from-[#0284c7] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">Should Use It?</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
                            {/* Card 1 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">Obstetricians</span>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h3l3-8 4 16 3-10 2 4h3" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">Gynecologists</span>
                            </div>

                            {/* Card 3 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">Radiologists</span>
                            </div>

                            {/* Card 4 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="9" strokeWidth="2" />
                                        <circle cx="12" cy="12" r="5" strokeWidth="2" />
                                        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">Breast Imaging Specialists</span>
                            </div>

                            {/* Card 5 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">MSK Specialists</span>
                            </div>

                            {/* Card 6 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">Residents & Fellows</span>
                            </div>

                            {/* Card 7 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">Medical Colleges</span>
                            </div>

                            {/* Card 8 */}
                            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                                <div className="w-11 h-11 rounded-full bg-[#e0f2fe] flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-bold text-sm lg:text-base leading-snug text-left">Simulation Centres</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Talk to Us Section */}
            <section className="pt-16 pb-16 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-white border border-gray-100 shadow-2xl rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                        {/* Left purple gradient column */}
                        <div className="lg:col-span-5 bg-gradient-to-br from-[#0284c7] via-[#2563eb] to-[#7c3aed] p-8 lg:p-12 flex flex-col justify-between text-left text-white relative overflow-hidden">
                            {/* Subtle background glow circles */}
                            <div className="absolute -top-12 -left-12 w-48 h-48 bg-cyan-400/20 rounded-full blur-2xl" />
                            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-purple-400/20 rounded-full blur-2xl" />

                            <div className="space-y-4 z-10">
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                                    <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" />
                                    Bull's Eye Task Series
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                                    Accelerate Procedural Competency
                                </h3>
                                <p className="text-blue-100 text-sm lg:text-base leading-relaxed font-normal pt-1">
                                    Elevate interventional training with ONE Simulation’s high-precision task trainers—engineered for realistic needle feel, clear ultrasound guidance, and rapid skill mastery.
                                </p>
                            </div>

                            {/* Micro-feature glassmorphic cards */}
                            <div className="space-y-3.5 my-6 z-10">
                                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 flex items-center gap-3.5 shadow-sm transition-all hover:bg-white/15">
                                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-cyan-300 flex-shrink-0 font-bold">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    </div>
                                    <div className="text-left">
                                        <span className="text-white font-bold text-xs lg:text-sm block">Ultra-Realistic Haptic Response</span>
                                        <span className="text-blue-200 text-xs block">Authentic tissue resistance & needle entry feedback</span>
                                    </div>
                                </div>

                                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 flex items-center gap-3.5 shadow-sm transition-all hover:bg-white/15">
                                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-cyan-300 flex-shrink-0 font-bold">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    </div>
                                    <div className="text-left">
                                        <span className="text-white font-bold text-xs lg:text-sm block">Echo-Compatible Imaging</span>
                                        <span className="text-blue-200 text-xs block">High acoustic clarity under ultrasound visualization</span>
                                    </div>
                                </div>

                                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 flex items-center gap-3.5 shadow-sm transition-all hover:bg-white/15">
                                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-cyan-300 flex-shrink-0 font-bold">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z" /></svg>
                                    </div>
                                    <div className="text-left">
                                        <span className="text-white font-bold text-xs lg:text-sm block">Faculty-Ready Assessment</span>
                                        <span className="text-blue-200 text-xs block">Standardized metric tracking for clinical training</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right white column */}
                        <div className="lg:col-span-7 p-8 lg:p-12 text-left flex flex-col justify-between space-y-6">
                            <div className="space-y-3">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0284c7] text-xs font-bold uppercase tracking-wider">
                                    <span className="w-2 h-2 rounded-full bg-[#0284c7]" />
                                    Direct Contact & Support
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
                                    Talk to Our Experts
                                </h3>
                                <p className="text-gray-600 text-sm lg:text-base leading-relaxed max-w-xl">
                                    Have questions about equipment specs, lab configurations, or institutional deployment? Connect directly with our clinical engineering team.
                                </p>
                            </div>

                            {/* Contact Information Details - 2x2 Grid of Styled Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
                                {/* Website Card */}
                                <a href="https://www.onesimulation.co.in" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all duration-300 flex items-center gap-3.5 group">
                                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m-9 9a9 9 0 019-9" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider block">Official Portal</span>
                                        <span className="text-sm font-bold text-gray-800 group-hover:text-[#0284c7] transition-colors truncate block">onesimulation.co.in</span>
                                    </div>
                                </a>

                                {/* Email Card */}
                                <a href="mailto:Sales@onesimulation.co.in" className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all duration-300 flex items-center gap-3.5 group">
                                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider block">Email Inquiries</span>
                                        <span className="text-sm font-bold text-gray-800 group-hover:text-[#0284c7] transition-colors truncate block">Sales@onesimulation.co.in</span>
                                    </div>
                                </a>

                                {/* Phone Card */}
                                <a href="tel:+919958284449" className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all duration-300 flex items-center gap-3.5 group">
                                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider block">Phone & WhatsApp</span>
                                        <span className="text-sm font-bold text-gray-800 group-hover:text-[#0284c7] transition-colors truncate block">+91 99582 84449</span>
                                    </div>
                                </a>

                                {/* Global Hubs Card */}
                                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0284c7] flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 text-left">
                                        <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider block">Global Hubs</span>
                                        <span className="text-sm font-bold text-gray-800 truncate block">Noida (HQ) & Cardiff, UK</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action CTA Buttons */}
                            <div className="flex flex-wrap items-center gap-4 pt-2">
                                <Link
                                    to="/book-a-demo"
                                    className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] hover:from-[#00b5be] hover:to-[#6d25d1] text-white font-bold px-8 py-3.5 rounded-full shadow-lg shadow-blue-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] text-center cursor-pointer"
                                >
                                    Submit Enquiry
                                </Link>
                                <Link
                                    to="/download-brochure?productId=18&productName=Individual%20Task%20Series"
                                    className="inline-flex items-center justify-center bg-white border border-gray-200 hover:border-[#7a2de7] hover:text-[#7a2de7] text-gray-700 font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all duration-300 transform hover:scale-[1.02] text-center"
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

export default IndivisualTaskLandingPage;
