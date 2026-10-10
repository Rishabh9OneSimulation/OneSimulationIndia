import React from 'react';
import { Link } from 'react-router-dom';
import xavaImg from '../assets/Xava/Xava.png';

const Xava = () => {
    return (
        <div className="font-sans text-gray-900 bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f7fd] to-[#eaeff9] pt-24 pb-20 px-6 sm:px-12 lg:px-24 z-0 min-h-[calc(100vh-4rem)] flex items-center">
                {/* Ambient background decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#38c4cd]/10 to-[#8344ff]/10 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse duration-[8000ms]" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-100/40 rounded-full blur-2xl -z-10 pointer-events-none" />

                {/* SVG Patterns definition for Xava */}
                <svg className="absolute w-0 h-0" width="0" height="0">
                    <defs>
                        <pattern id="stripes-light-xava" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#38c4cd" strokeWidth="2.5" />
                        </pattern>
                        <pattern id="stripes-dark-xava" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#8344ff" strokeWidth="2.5" />
                        </pattern>
                    </defs>
                </svg>

                {/* Striped Background Circles Spread Across Hero */}
                <svg className="absolute top-[15%] left-[2%] lg:left-[5%] w-16 h-16 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-xava)" />
                </svg>
                <svg className="absolute bottom-[20%] left-[10%] lg:left-[20%] w-24 h-24 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-xava)" />
                </svg>
                <svg className="absolute top-[5%] left-[45%] w-12 h-12 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-xava)" />
                </svg>
                <svg className="absolute bottom-[10%] left-[40%] lg:left-[50%] w-20 h-20 opacity-20 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-xava)" />
                </svg>
                <svg className="absolute top-[25%] right-[5%] lg:right-[15%] w-20 h-20 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-xava)" />
                </svg>
                <svg className="absolute bottom-[15%] right-[2%] lg:right-[5%] w-14 h-14 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-xava)" />
                </svg>

                {/* Additional Center Area Stickers */}
                <svg className="absolute top-[40%] left-[30%] lg:left-[35%] w-14 h-14 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-xava)" />
                </svg>
                <svg className="absolute top-[35%] right-[30%] lg:right-[35%] w-20 h-20 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-xava)" />
                </svg>
                <svg className="absolute top-[60%] left-[40%] lg:left-[50%] w-16 h-16 opacity-20 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-xava)" />
                </svg>
                <svg className="absolute bottom-[30%] right-[35%] lg:right-[45%] w-10 h-10 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-xava)" />
                </svg>

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <div className="max-w-2xl">
                        <div className="inline-block border border-[#38c4cd] text-[#38c4cd] rounded-full px-5 py-1.5 text-sm font-medium tracking-wide mb-8 bg-white/50">
                            AI Powered Medical Education
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
                            <span className="bg-gradient-to-b font-bold text-5xl  from-[#38c4cd] to-[#8344ff] bg-clip-text text-transparent">XAVA</span>— Learn X-Ray Positioning Like Never Before
                        </h1>
                        <p className="text-lg text-gray-700 mb-10 leading-relaxed max-w-xl">
                            Experience a complete X-ray learning environment with realistic patient positioning, exposure workflows, anatomy visualization, image acquisition, and AI-assisted guidance. Practice every stage of radiography in a safe, interactive platform designed to improve accuracy, confidence, and clinical readiness.
                        </p>
                        <Link to="/book-a-demo" className="inline-block text-center bg-[#8344ff] hover:bg-[#7232ec] text-white font-medium px-8 py-3.5 rounded-lg transition-colors">
                            Submit Enquiry
                        </Link>
                    </div>
                    <div className="relative transform lg:translate-x-4">
                        <div className="bg-white p-2 lg:p-2.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white flex flex-col items-center">
                            <img
                                src={xavaImg}
                                alt="XAVA Platform Interface"
                                className="w-full h-auto rounded-2xl object-cover shadow-sm mb-3 lg:mb-4"
                            />
                            <p className="text-gray-500 font-medium tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm mb-1 lg:mb-1 text-center">
                                Position with precision. Learn in minutes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 border-b border-gray-100 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900 tracking-tight">About XAVA™</h2>
                    <p className="text-gray-600 text-base sm:text-lg leading-relaxed mx-auto">
                        XAVA™ is an advanced AI-powered X-ray simulation platform developed to transform radiology education through immersive,
                        hands-on learning. It enables students and healthcare professionals to practice patient positioning, equipment handling, exposure
                        techniques, and radiographic workflows in a safe, radiation-free virtual environment.
                    </p>
                </div>
            </section>

            {/* Why XAVA Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-[#fafbfc]">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16">
                        <p className="text-[#38c4cd] font-semibold text-sm uppercase tracking-wider mb-3">Why XAVA</p>
                        <h2 className="text-4xl font-bold mb-4">A new standard for radiology education</h2>
                        <p className="text-gray-600 text-lg">
                            Six reasons why leading institutions choose XAVA to train the next generation of radiographers.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#17b4c6] to-[#713be6] flex items-center justify-center mb-6 text-white shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">AI Assisted Learning</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Adaptive AI guides every student through positioning, technique and image evaluation in real time.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#17b4c6] to-[#713be6] flex items-center justify-center mb-6 text-white shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><polyline points="16 11 18 13 22 9" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">Realistic Patient Positioning</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Hyper-real 3D mannequins and live anatomy overlays make every projection true-to-clinic.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#17b4c6] to-[#713be6] flex items-center justify-center mb-6 text-white shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">Exposure Simulation</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Practice kVp, mAs and collimation with instant visual feedback — no radiation involved.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#17b4c6] to-[#713be6] flex items-center justify-center mb-6 text-white shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 6a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 1 5 0v12a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 1-5 0v-12z" transform="rotate(45 12 12)" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">Anatomy Understanding</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Layer-by-layer radiographic anatomy with skeletal and soft-tissue overlays.
                            </p>
                        </div>

                        {/* Card 5 */}
                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#17b4c6] to-[#713be6] flex items-center justify-center mb-6 text-white shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">Instant Performance Analysis</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Get a quantitative score for every attempt with clear, actionable insight.
                            </p>
                        </div>

                        {/* Card 6 */}
                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#17b4c6] to-[#713be6] flex items-center justify-center mb-6 text-white shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">Self-paced Practice</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Unlimited retries, anytime — build muscle memory without classroom constraints.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Learning Modules Banner */}
            <section className="py-16 px-6 sm:px-12 lg:px-24">
                <div className="max-w-6xl mx-auto bg-gradient-to-r from-[#21c7cb] via-[#5277e9] to-[#8344ff] rounded-[3rem] py-10 px-8 lg:px-16 text-center text-white shadow-xl">
                    <p className="text-sm font-medium mb-2 opacity-90 uppercase tracking-wide">Learning Modules</p>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 max-w-3xl mx-auto leading-tight">
                        50+ radiographic positions across every system
                    </h2>
                    <p className="text-base sm:text-lg opacity-90 max-w-4xl mx-auto">
                        Curated, exam-ready learning paths covering every anatomical region and clinical context.
                    </p>
                </div>
            </section>

            {/* Platform Features Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white border-t border-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12">
                        <p className="text-[#38c4cd] font-semibold text-sm uppercase tracking-wider mb-3">Platform Features</p>
                        <h2 className="text-4xl font-bold">Everything you need, beautifully unified</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Feature 1 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <span className="font-semibold text-sm">Unlimited Practice</span>
                        </div>

                        {/* Feature 2 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </div>
                            <span className="font-semibold text-sm">Realistic Positioning</span>
                        </div>

                        {/* Feature 3 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center text-cyan-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg>
                            </div>
                            <span className="font-semibold text-sm">Equipment Simulation</span>
                        </div>

                        {/* Feature 4 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                            </div>
                            <span className="font-semibold text-sm">Radiographic Anatomy</span>
                        </div>

                        {/* Feature 5 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                            </div>
                            <span className="font-semibold text-sm">Exposure Workflow</span>
                        </div>

                        {/* Feature 6 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                            </div>
                            <span className="font-semibold text-sm">AI Performance Tracking</span>
                        </div>

                        {/* Feature 7 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-violet-50 flex items-center justify-center text-violet-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg>
                            </div>
                            <span className="font-semibold text-sm">Faculty Dashboard</span>
                        </div>

                        {/* Feature 8 */}
                        <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            </div>
                            <span className="font-semibold text-sm">Student Analytics</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who Uses XAVA Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-[#fafbfc]">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12">
                        <p className="text-[#38c4cd] font-semibold text-sm uppercase tracking-wider mb-3">Who Uses XAVA</p>
                        <h2 className="text-4xl font-bold">Built for every modern medical institution</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-blue-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                            </div>
                            <h3 className="text-lg font-bold mb-1">Medical Colleges</h3>
                            <p className="text-gray-500 text-sm">Train cohorts at scale</p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center mb-4 text-cyan-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                            </div>
                            <h3 className="text-lg font-bold mb-1">Hospitals</h3>
                            <p className="text-gray-500 text-sm">Upskill in-house teams</p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-4 text-indigo-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                            </div>
                            <h3 className="text-lg font-bold mb-1">Radiology Institutes</h3>
                            <p className="text-gray-500 text-sm">Specialized curricula</p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center mb-4 text-purple-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                            </div>
                            <h3 className="text-lg font-bold mb-1">Universities</h3>
                            <p className="text-gray-500 text-sm">Integrate with degree programs</p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-blue-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                            </div>
                            <h3 className="text-lg font-bold mb-1">Simulation Centres</h3>
                            <p className="text-gray-500 text-sm">Centralised training labs</p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center mb-4 text-violet-500">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <h3 className="text-lg font-bold mb-1">Healthcare Academies</h3>
                            <p className="text-gray-500 text-sm">Continuous professional learning</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Numbers Section */}
            <section className="pt-20 pb-8 px-6 sm:px-12 lg:px-24 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12">
                        <p className="text-[#38c4cd] font-semibold text-sm uppercase tracking-wider mb-3">Why Institutions Choose XAVA</p>
                        <h2 className="text-4xl font-bold">The numbers speak for themselves</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-50 text-center flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300">
                            <h3 className="text-5xl font-bold text-blue-500 mb-2">50+</h3>
                            <p className="text-gray-500 text-sm">Radiographic Positions</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-50 text-center flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300">
                            <h3 className="text-5xl font-bold text-[#38c4cd] mb-2">100+</h3>
                            <p className="text-gray-500 text-sm">Learning Activities</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-50 text-center flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300">
                            <h3 className="text-5xl font-bold text-blue-500 mb-2">∞</h3>
                            <p className="text-gray-500 text-sm">Practice Sessions</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-50 text-center flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300">
                            <h3 className="text-5xl font-bold text-[#8344ff] mb-2">0</h3>
                            <p className="text-gray-500 text-sm">Radiation Exposure</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA Banner */}
            <section className="pt-8 pb-20 px-6 sm:px-12 lg:px-24">
                <div className="max-w-6xl mx-auto bg-gradient-to-r from-[#17b4c6] to-[#713be6] rounded-[3rem] p-10 lg:p-14 text-white shadow-2xl relative overflow-hidden">
                    {/* Sparse floating particles */}
                    <div className="absolute top-10 left-[20%] w-1.5 h-1.5 bg-white rounded-full blur-[1px] opacity-60"></div>
                    <div className="absolute top-[40%] right-[10%] w-2.5 h-2.5 bg-white rounded-full blur-[1px] opacity-40"></div>
                    <div className="absolute bottom-20 left-[40%] w-2 h-2 bg-white rounded-full blur-[1px] opacity-80"></div>
                    <div className="absolute top-20 right-[30%] w-1.5 h-1.5 bg-white rounded-full opacity-50"></div>
                    <div className="absolute bottom-[30%] right-[20%] w-1 h-1 bg-white rounded-full opacity-70"></div>
                    <div className="absolute top-[60%] left-[10%] w-2 h-2 bg-white rounded-full blur-[2px] opacity-30"></div>

                    <div className="grid lg:grid-cols-5 gap-10 items-start relative z-10">
                        <div className="lg:col-span-3">
                            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-white/30 backdrop-blur-sm">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                Premium for institutions
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold mb-4 leading-tight tracking-tight">
                                Transform X-Ray Education<br className="hidden sm:block" /> with AI-Powered Simulation
                            </h2>
                            <p className="text-base lg:text-lg opacity-90 mb-8 max-w-lg leading-relaxed">
                                Empower students with realistic, radiation-free, hands-on learning designed for modern medical education.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link to="/book-a-demo" className="inline-block text-center bg-white text-[#713be6] font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 transition-colors shadow-lg">
                                    Book a Live Demo
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-2 flex flex-col gap-4 items-center sm:items-start lg:items-end justify-start mt-8 lg:mt-0 w-full">
                            <div className="bg-white/15 border border-white/20 backdrop-blur-md px-5 py-2.5 rounded-full flex items-center gap-3 w-48 lg:w-56 shadow-lg">
                                <svg className="opacity-80" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg>
                                <span className="font-semibold text-sm lg:text-base">50+ Positions</span>
                            </div>

                            <div className="bg-white/15 border border-white/20 backdrop-blur-md px-5 py-2.5 rounded-full flex items-center gap-3 w-48 lg:w-56 shadow-lg">
                                <svg className="opacity-80" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                                <span className="font-semibold text-sm lg:text-base">AI Scoring</span>
                            </div>

                            <div className="bg-white/15 border border-white/20 backdrop-blur-md px-5 py-2.5 rounded-full flex items-center gap-3 w-48 lg:w-56 shadow-lg">
                                <svg className="opacity-80" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                                <span className="font-semibold text-sm lg:text-base">Live Heatmaps</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Xava;
