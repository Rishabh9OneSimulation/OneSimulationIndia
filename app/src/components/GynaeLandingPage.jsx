import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gynaeProducts } from '../productData/Gynae';
import Card from '../productData/Card';
import heroImg from '../assets/ProductPortfolio/Gynae/Hero.png';

const GynaeLandingPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToProducts = () => {
        document.getElementById("gynae-products-section")?.scrollIntoView({ behavior: "smooth" });
    };

    const routeMap = {
        1: "/portfolio/gynae-ssg",
        2: "/portfolio/gynae-scar-ectopic",
        3: "/portfolio/gynae-fibroid-ablation",
        4: "/portfolio/gynae-hysteroscopy-polyp",
        5: "/portfolio/gynae-hysteroscopy-fibroid",
        6: "/portfolio/gynae-cyst-aspiration",
        7: "/portfolio/gynae-adenomyosis-ablation",
        8: "/portfolio/gynae-usg-suction-evacuation",
        9: "/portfolio/gynae-tubo-ovarian-abscess-drainage"
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans selection:bg-[#7a2de7]/30">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-[82px] pb-12 lg:pt-[110px] lg:pb-16 bg-gradient-to-br from-[#eff6ff] via-[#f5f3ff] to-[#faf5ff]">
                {/* Decorative backgrounds */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#8b5cf6]/10 to-[#7a2de7]/5 rounded-full blur-3xl -z-10 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-2xl -z-10 pointer-events-none" />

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

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Hero Left Content */}
                        <div className="space-y-6 lg:space-y-8 text-left z-20">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#8b5cf6]/10 to-[#7a2de7]/10 border border-[#8b5cf6]/20 text-[#7a2de7] text-sm font-semibold shadow-sm">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#7a2de7] animate-pulse" />
                                Gynocraft Series
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight">
                                Master Ultrasound Guided{' '}
                                <span className="bg-gradient-to-r from-[#8b5cf6] to-[#7a2de7] bg-clip-text text-transparent">
                                    Gynecological Interventions
                                </span>
                            </h1>
                            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                                Advanced simulation systems designed to build procedural accuracy, ultrasound guidance skills, and clinical confidence across modern gynecological interventions.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <button
                                    onClick={scrollToProducts}
                                    className="bg-gradient-to-r from-[#8b5cf6] to-[#7a2de7] hover:from-[#7c3aed] hover:to-[#6b21d3] text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-purple-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                                >
                                    View Simulators
                                </button>
                                <Link
                                    to="/book-a-demo"
                                    className="inline-flex items-center justify-center bg-white border border-gray-200 hover:border-[#7a2de7] hover:text-[#7a2de7] text-gray-700 font-bold px-8 py-4 rounded-full shadow-sm hover:shadow transition-all duration-300 transform hover:scale-[1.02]"
                                >
                                    Book a Demo
                                </Link>
                            </div>
                        </div>

                        {/* Hero Right Image */}
                        <div className="relative flex items-center justify-center lg:justify-end z-20">
                            <div className="relative w-4/5 lg:w-[80%] rounded-3xl p-2 bg-white/40 backdrop-blur-sm border border-white shadow-2xl">
                                <img
                                    src={heroImg}
                                    alt="Gynecological Intervention Simulation"
                                    className="w-full max-h-[250px] lg:max-h-[320px] rounded-2xl shadow-sm object-cover object-center"
                                />
                                {/* Decorative elements */}
                                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-[#2dd4bf] to-[#3b82f6] rounded-full blur-2xl opacity-40 -z-10" />
                                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#8b5cf6] to-[#7a2de7] rounded-full blur-2xl opacity-30 -z-10" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Section */}
            <section id="gynae-products-section" className="py-20 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                        <span className="text-[#0ea5e9] text-sm font-bold uppercase tracking-wider">
                            Intervention Series
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Nine Procedures. One Platform.
                        </h2>
                        <p className="text-gray-600">
                            Premium, ultrasound-compatible modules built for the modern gynecology curriculum.
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {gynaeProducts.map((product) => (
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

            {/* Capabilities Section */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                        <span className="text-[#2dd4bf] text-sm font-bold uppercase tracking-wider">
                            Capabilities
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Designed for Realistic Clinical Training
                        </h2>
                        <p className="text-gray-600">
                            Every module is engineered to replicate the tactile, visual, and procedural complexity of real interventions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Capability 1 */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Realistic Tissue Feedback</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Lifelike resistance and haptics that mirror real anatomy.</p>
                        </div>
                        {/* Capability 2 */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Ultrasound Compatible Biomaterials</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Engineered to deliver authentic sonographic windows.</p>
                        </div>
                        {/* Capability 3 */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Reusable Training Modules</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Durable platforms built for high-volume training.</p>
                        </div>
                        {/* Capability 4 */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Real-Time Needle Visualization</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Track instrument trajectory under live ultrasound.</p>
                        </div>
                        {/* Capability 5 */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Faculty Assessment Ready</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Structured for objective evaluation and feedback.</p>
                        </div>
                        {/* Capability 6 */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Competency-Based Learning</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Progress mapped to measurable clinical milestones.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who Should Use Section */}
            <section className="py-20 bg-gradient-to-b from-[#e0f2fe]/30 via-[#f3e8ff]/30 to-white relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                        <span className="text-[#2dd4bf] text-sm font-bold uppercase tracking-wider">
                            Built For
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Who Should Use GYNOCRAFT
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 relative z-10">
                        {/* Card 1 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Gynecologists</span>
                        </div>
                        {/* Card 2 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Reproductive Medicine Specialists</span>
                        </div>
                        {/* Card 3 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Maternal-Fetal Medicine Specialists</span>
                        </div>
                        {/* Card 4 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Residents & Fellows</span>
                        </div>
                        {/* Card 5 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Medical Colleges</span>
                        </div>
                        {/* Card 6 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Teaching Hospitals</span>
                        </div>
                        {/* Card 7 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Fertility Centres</span>
                        </div>
                        {/* Card 8 */}
                        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>
                            </div>
                            <span className="text-gray-800 font-bold text-sm">Simulation Centres</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Measurable Clinical Impact Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                        <span className="text-[#3b82f6] text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-[#3b82f6]" />
                            Training Outcomes
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-normal text-gray-900 tracking-tight">
                            Measurable Clinical Impact
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                        {[
                            { num: "01", text: "Improve Procedural Accuracy" },
                            { num: "02", text: "Enhance Hand-Eye Coordination" },
                            { num: "03", text: "Build Clinical Confidence" },
                            { num: "04", text: "Master Ultrasound Guidance" },
                            { num: "05", text: "Reduce Learning Curve" },
                            { num: "06", text: "Standardize Intervention Training" }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-xl py-4 px-6 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                                <span className="text-2xl font-bold text-[#3b82f6]">{item.num}</span>
                                <span className="text-gray-800 font-bold text-sm lg:text-base">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA Section */}
            <section className="pb-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-gradient-to-r from-[#0ea5e9] via-[#3b82f6] to-[#8b5cf6] rounded-3xl p-10 lg:p-14 text-white shadow-2xl relative overflow-hidden">
                        {/* Decorative circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

                        <div className="relative z-10 space-y-6">
                            <h2 className="text-4xl lg:text-5xl font-medium tracking-tight">
                                Train Before You Treat
                            </h2>
                            <p className="text-lg text-white/90 max-w-2xl leading-relaxed">
                                Empower clinicians with realistic gynecology intervention simulation and improve procedural competency.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <Link
                                    to="/book-a-demo"
                                    className="bg-white text-gray-900 font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center gap-2"
                                >
                                    Book a Demo
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </Link>
                                <Link
                                    to="/contact"
                                    className="border border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3.5 rounded-full backdrop-blur-sm transition-all duration-300 inline-flex items-center"
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GynaeLandingPage;
