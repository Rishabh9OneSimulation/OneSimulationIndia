import React from 'react';
import { Link } from 'react-router-dom';
import askusImg from '../assets/AsKus/AsKus.png';

// Icon Components using inline SVGs
const IconCheckCircle = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
);
const IconCheckCircleFilled = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" fill="currentColor" stroke="none"></path><path d="m9 12 2 2 4-4" stroke="#fff"></path></svg>
);
const IconActivity = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
);
const IconLayers = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg>
);
const IconTarget = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
);
const IconHeart = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
);
const IconStethoscope = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path><circle cx="20" cy="10" r="2"></circle></svg>
);
const IconShield = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);
const IconGitBranch = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>
);
const IconRefreshCw = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
);
const IconCrosshair = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="22" y1="12" x2="18" y2="12"></line><line x1="6" y1="12" x2="2" y2="12"></line><line x1="12" y1="6" x2="12" y2="2"></line><line x1="12" y1="22" x2="12" y2="18"></line></svg>
);
const IconSyringe = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 2 22 6"></polyline><polyline points="14 4 18 8"></polyline><polyline points="6 14 10 18"></polyline><path d="M22 2l-7 7L3 21l-1-1 3-5L17 5l5-3z"></path></svg>
);
const IconGraduationCap = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
);
const IconSparkles = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
);
const IconMonitorPlay = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line><polygon points="10 8 15 10 10 12 10 8"></polygon></svg>
);
const IconArrowRight = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);

const AsKus = () => {
    return (
        <div className="font-sans text-gray-900 bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#f0f4ff] to-[#e6ebfa] pt-24 pb-20 px-6 sm:px-12 lg:px-24 z-0 min-h-[calc(100vh-4rem)] flex items-center">
                {/* Ambient background decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#38c4cd]/10 to-[#8344ff]/10 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse duration-[8000ms]" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-100/40 rounded-full blur-2xl -z-10 pointer-events-none" />

                {/* SVG Patterns definition for AsKus */}
                <svg className="absolute w-0 h-0" width="0" height="0">
                    <defs>
                        <pattern id="stripes-light-askus" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#38c4cd" strokeWidth="2.5" />
                        </pattern>
                        <pattern id="stripes-dark-askus" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#8344ff" strokeWidth="2.5" />
                        </pattern>
                    </defs>
                </svg>

                {/* Striped Background Circles Spread Across Hero */}
                <svg className="absolute top-[15%] left-[2%] lg:left-[5%] w-16 h-16 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-askus)" />
                </svg>
                <svg className="absolute bottom-[20%] left-[10%] lg:left-[20%] w-24 h-24 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-askus)" />
                </svg>
                <svg className="absolute top-[5%] left-[45%] w-12 h-12 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-askus)" />
                </svg>
                <svg className="absolute bottom-[10%] left-[40%] lg:left-[50%] w-20 h-20 opacity-20 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-askus)" />
                </svg>
                <svg className="absolute top-[25%] right-[5%] lg:right-[15%] w-20 h-20 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-askus)" />
                </svg>
                <svg className="absolute bottom-[15%] right-[2%] lg:right-[5%] w-14 h-14 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-askus)" />
                </svg>

                {/* Additional Center Area Stickers */}
                <svg className="absolute top-[40%] left-[30%] lg:left-[35%] w-14 h-14 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-askus)" />
                </svg>
                <svg className="absolute top-[35%] right-[30%] lg:right-[35%] w-20 h-20 opacity-30 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-askus)" />
                </svg>
                <svg className="absolute top-[60%] left-[40%] lg:left-[50%] w-16 h-16 opacity-20 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-dark-askus)" />
                </svg>
                <svg className="absolute bottom-[30%] right-[35%] lg:right-[45%] w-10 h-10 opacity-40 -z-10 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="url(#stripes-light-askus)" />
                </svg>

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
                    <div className="max-w-2xl">
                        <div className="inline-block border border-[#38c4cd] text-[#38c4cd] rounded-full px-5 py-1.5 text-sm font-medium tracking-wide mb-8 bg-white/50">
                            Next-generation medical simulation
                        </div>
                        <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                            <span className="text-[#5f65f0]">AsKus</span> — Ultrasound Simulation for <span className="text-[#5f65f0]">Confident Clinical Training</span>
                        </h1>
                        <p className="text-lg text-gray-700 mb-10 leading-relaxed max-w-xl">
                            A realistic ultrasound-guided simulation platform designed to help learners practice scanning, probe handling, anatomy recognition, and procedure-based training in a safe learning environment.
                        </p>
                        <Link to="/book-a-demo" className="inline-block text-center bg-[#8344ff] hover:bg-[#7232ec] text-white font-medium px-8 py-3.5 rounded-lg transition-colors">
                            Submit Enquiry
                        </Link>
                    </div>
                    <div className="relative transform lg:translate-x-4">
                        <div className="bg-white p-2 lg:p-2.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white flex flex-col items-center">
                            <img
                                src={askusImg}
                                alt="AsKus Ultrasound Simulation"
                                className="w-full h-auto rounded-2xl object-cover shadow-sm mb-3 lg:mb-4"
                            />
                            <p className="text-gray-500 font-medium tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm mb-1 lg:mb-1 text-center uppercase">
                                Position with precision. Learn in minutes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-block bg-[#eaf8f9] text-[#38c4cd] rounded-full px-4 py-1 text-xs font-bold tracking-widest mb-6 uppercase">
                            • ABOUT ASKUS
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900 leading-tight">
                            Hands-on ultrasound training, reimagined for modern medical education.
                        </h2>
                        <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
                            AsKus is an ultrasound simulation system designed for hands-on medical training. It supports learners in understanding ultrasound anatomy, scanning workflow, and guided clinical procedures through repeated practice and real-time visual learning.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                                <IconCheckCircle className="w-5 h-5 text-[#38c4cd]" /> Realistic probe handling
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                                <IconCheckCircle className="w-5 h-5 text-[#38c4cd]" /> Live anatomy feedback
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                                <IconCheckCircle className="w-5 h-5 text-[#38c4cd]" /> Procedure simulation
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                                <IconCheckCircle className="w-5 h-5 text-[#38c4cd]" /> Repeatable workflows
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg transition-shadow">
                            <div className="w-10 h-10 rounded-full bg-[#eaf8f9] flex items-center justify-center mb-4">
                                <IconActivity className="w-5 h-5 text-[#38c4cd]" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Real-time scan</h3>
                            <p className="text-sm text-gray-500">Designed for repeatable, structured learning.</p>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg transition-shadow">
                            <div className="w-10 h-10 rounded-full bg-[#f4efff] flex items-center justify-center mb-4">
                                <IconLayers className="w-5 h-5 text-[#8344ff]" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Anatomy layers</h3>
                            <p className="text-sm text-gray-500">Designed for repeatable, structured learning.</p>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg transition-shadow">
                            <div className="w-10 h-10 rounded-full bg-[#eaf8f9] flex items-center justify-center mb-4">
                                <IconTarget className="w-5 h-5 text-[#38c4cd]" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Probe accuracy</h3>
                            <p className="text-sm text-gray-500">Designed for repeatable, structured learning.</p>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg transition-shadow">
                            <div className="w-10 h-10 rounded-full bg-[#f4efff] flex items-center justify-center mb-4">
                                <IconHeart className="w-5 h-5 text-[#8344ff]" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Clinical confidence</h3>
                            <p className="text-sm text-gray-500">Designed for repeatable, structured learning.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why AsKus Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-[#fafbfc]">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <div className="inline-block bg-[#eaf8f9] text-[#38c4cd] rounded-full px-4 py-1 text-xs font-bold tracking-widest mb-4 uppercase">
                        • WHY ASKUS
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Built for learners. Trusted by educators.</h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Everything trainees need to develop confident ultrasound skills before stepping into the clinic.
                    </p>
                </div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 rounded-full bg-[#38c4cd] flex items-center justify-center mb-6">
                            <IconStethoscope className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Realistic Ultrasound Training</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">True-to-life scan imagery and probe response that mirror real clinical practice.</p>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 rounded-full bg-[#38c4cd] flex items-center justify-center mb-6">
                            <IconShield className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Safe Practice Environment</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">Learners build skills without any risk to patients — practice freely, fail safely.</p>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 rounded-full bg-[#38c4cd] flex items-center justify-center mb-6">
                            <IconGitBranch className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Procedure-Based Learning</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">Step-through workflows for guided procedures, from preparation to completion.</p>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 rounded-full bg-[#38c4cd] flex items-center justify-center mb-6">
                            <IconRefreshCw className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Skill Development Through Repetition</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">Unlimited repetitions to build muscle memory, recognition, and confidence.</p>
                    </div>
                </div>
            </section>

            {/* Training Modules Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <div className="inline-block bg-[#eaf8f9] text-[#38c4cd] rounded-full px-4 py-1 text-xs font-bold tracking-widest mb-4 uppercase">
                        • TRAINING MODULES
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">A complete learning library</h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Modules cover the full spectrum of ultrasound education — from anatomy to guided procedures.
                    </p>
                </div>
                <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-4">
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_rgba(0,0,0,0.03)] flex items-center gap-4 w-[calc(100%-1rem)] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)]">
                        <div className="w-10 h-10 rounded-full bg-[#eaf8f9] flex items-center justify-center shrink-0">
                            <IconLayers className="w-5 h-5 text-[#38c4cd]" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm mb-1">Ultrasound Anatomy Learning</h3>
                            <p className="text-xs text-gray-500">Identify structures with guided overlays.</p>
                        </div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_rgba(0,0,0,0.03)] flex items-center gap-4 w-[calc(100%-1rem)] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)]">
                        <div className="w-10 h-10 rounded-full bg-[#eaf8f9] flex items-center justify-center shrink-0">
                            <IconCrosshair className="w-5 h-5 text-[#38c4cd]" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm mb-1">Probe Positioning Practice</h3>
                            <p className="text-xs text-gray-500">Refine angle, pressure and orientation.</p>
                        </div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_rgba(0,0,0,0.03)] flex items-center gap-4 w-[calc(100%-1rem)] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)]">
                        <div className="w-10 h-10 rounded-full bg-[#eaf8f9] flex items-center justify-center shrink-0">
                            <IconSyringe className="w-5 h-5 text-[#38c4cd]" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm mb-1">Needle Guidance Training</h3>
                            <p className="text-xs text-gray-500">Practice in-plane and out-of-plane technique.</p>
                        </div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_rgba(0,0,0,0.03)] flex items-center gap-4 w-[calc(100%-1rem)] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)]">
                        <div className="w-10 h-10 rounded-full bg-[#eaf8f9] flex items-center justify-center shrink-0">
                            <IconGitBranch className="w-5 h-5 text-[#38c4cd]" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm mb-1">Procedure Simulation</h3>
                            <p className="text-xs text-gray-500">Walk through complete procedural workflows.</p>
                        </div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_rgba(0,0,0,0.03)] flex items-center gap-4 w-[calc(100%-1rem)] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)]">
                        <div className="w-10 h-10 rounded-full bg-[#eaf8f9] flex items-center justify-center shrink-0">
                            <IconActivity className="w-5 h-5 text-[#38c4cd]" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm mb-1">Clinical Workflow Training</h3>
                            <p className="text-xs text-gray-500">Mirror real exam patterns and protocols.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features & Benefits Section */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-[#fafbfc]">
                <div className="max-w-7xl mx-auto">
                    {/* Top: Key Features Grid */}
                    <div className="text-center mb-10">
                        <div className="inline-block bg-[#eaf8f9] text-[#38c4cd] rounded-full px-4 py-1 text-xs font-bold tracking-widest mb-4 uppercase">
                            • KEY FEATURES
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-gray-900">Engineered for effective learning</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-24 max-w-5xl mx-auto">
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                            <IconActivity className="w-5 h-5 text-[#8344ff]" />
                            <span className="font-bold text-sm text-gray-900">Real-time ultrasound learning</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                            <IconGitBranch className="w-5 h-5 text-[#8344ff]" />
                            <span className="font-bold text-sm text-gray-900">Interactive training workflow</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                            <IconRefreshCw className="w-5 h-5 text-[#8344ff]" />
                            <span className="font-bold text-sm text-gray-900">Repeatable hands-on practice</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                            <IconGraduationCap className="w-5 h-5 text-[#8344ff]" />
                            <span className="font-bold text-sm text-gray-900">Medical-education focused</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                            <IconSparkles className="w-5 h-5 text-[#8344ff]" />
                            <span className="font-bold text-sm text-gray-900">Easy-to-use interface</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                            <IconMonitorPlay className="w-5 h-5 text-[#8344ff]" />
                            <span className="font-bold text-sm text-gray-900">Designed for simulation labs</span>
                        </div>
                    </div>

                    {/* Bottom: Benefits */}
                    <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                        <div>
                            <div className="inline-block bg-[#eaf8f9] text-[#38c4cd] rounded-full px-4 py-1 text-xs font-bold tracking-widest mb-6 uppercase">
                                • BENEFITS
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900 leading-tight">
                                Outcomes that matter for students and faculty
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                AsKus elevates ultrasound education by making practice safe, structured, and repeatable.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                                <IconCheckCircleFilled className="w-6 h-6 text-[#38c4cd]" />
                                <span className="font-semibold text-sm text-gray-800">Improves learner confidence</span>
                            </div>
                            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                                <IconCheckCircleFilled className="w-6 h-6 text-[#38c4cd]" />
                                <span className="font-semibold text-sm text-gray-800">Reduces dependency on live patients for basic training</span>
                            </div>
                            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                                <IconCheckCircleFilled className="w-6 h-6 text-[#38c4cd]" />
                                <span className="font-semibold text-sm text-gray-800">Supports structured ultrasound education</span>
                            </div>
                            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                                <IconCheckCircleFilled className="w-6 h-6 text-[#38c4cd]" />
                                <span className="font-semibold text-sm text-gray-800">Helps faculty demonstrate procedures clearly</span>
                            </div>
                            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex items-center gap-4">
                                <IconCheckCircleFilled className="w-6 h-6 text-[#38c4cd]" />
                                <span className="font-semibold text-sm text-gray-800">Enables repeated practice before clinical exposure</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA Banner */}
            <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white">
                <div className="max-w-6xl mx-auto bg-gradient-to-r from-[#21c7cb] to-[#8344ff] rounded-[2rem] p-12 lg:p-16 text-center text-white shadow-2xl">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                        Bring Ultrasound Simulation<br className="hidden sm:block" /> Training to Your Institution
                    </h2>
                    <p className="text-base lg:text-lg opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Book a demo and explore how AsKus can support ultrasound education and clinical skill development.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/book-a-demo" className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 transition-colors shadow-lg">
                            Request Demo <IconArrowRight className="w-4 h-4" />
                        </Link>
                        <a href="/contact" className="inline-flex items-center justify-center bg-transparent border border-white text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AsKus;
