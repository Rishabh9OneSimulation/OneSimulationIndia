import React from "react";
import { Link } from "react-router-dom";
import { fetalProducts } from "../productData/fetal";
import Card from "../productData/Card";
import heroImg from "../assets/ProductPortfolio/fetal/fetal-hero-image.png";

const FetalLandingPage = () => {
    // Map product IDs to their corresponding routes
    const routeMap = {
        1: "/portfolio/fetal-amnio",
        2: "/portfolio/fetal-cvs",
        3: "/portfolio/fetal-iut",
        4: "/portfolio/fetal-reduction",
        5: "/portfolio/fetal-rfa",
        6: "/portfolio/fetal-seldinger",
        7: "/portfolio/fetal-ttts",
        8: "/portfolio/fetal-shunt",
        9: "/portfolio/fetal-bipolar-cord",
        10: "/portfolio/fetal-meningomylocele"
    };

    const scrollToProducts = () => {
        const element = document.getElementById("fetal-products-section");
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
      `}</style>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-[82px] pb-12 lg:pt-[110px] lg:pb-16 bg-gradient-to-br from-[#f8fafc] via-[#eff6ff] to-[#f5f3ff]">
                {/* Ambient background decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#01c2cc]/15 to-[#7a2de7]/15 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse duration-[8000ms]" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-100/50 rounded-full blur-2xl -z-10 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Hero Left Content */}
                        <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-[#01c2cc]/10 to-[#7a2de7]/10 border border-[#01c2cc]/20 text-[#7a2de7] text-sm font-semibold shadow-sm">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#01c2cc] animate-pulse" />
                                <span>FetoCraft<sup className="text-[0.65em] font-bold ml-0.5">™</sup> Series</span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight">
                                <span className="inline-flex items-start text-3xl sm:text-4xl lg:text-5xl font-extrabold">
                                    <span>
                                        <span className="text-[#00b8d4]">Feto</span>
                                        <span className="text-[#3b82f6]">Craft</span>
                                    </span>
                                    <span className="text-[#3b82f6] text-[0.35em] font-bold leading-none mt-1 ml-0.5">TM</span>
                                </span>
                                <span className="block mt-1 text-black font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight">
                                    Intervention Series
                                </span>
                            </h1>
                            <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl">
                                Experience the pinnacle of prenatal procedure simulation. Designed to recreate realistic clinical scenarios, our models provide hands-on practice for essential fetal interventions, building confidence and precision without patient risk.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <button
                                    onClick={scrollToProducts}
                                    className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] hover:from-[#00b5be] hover:to-[#6d25d1] text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-blue-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                                >
                                    View Simulator Models
                                </button>
                                <Link
                                    to="/download-brochure?productId=11&productName=Fetal%20Intervention%20Simulators"
                                    className="inline-flex items-center justify-center bg-white border border-gray-200 hover:border-blue-600 hover:text-blue-600 text-gray-700 font-bold px-8 py-4 rounded-full shadow-sm hover:shadow transition-all duration-300 transform hover:scale-[1.02]"
                                >
                                    Download Brochure
                                </Link>
                            </div>
                        </div>

                        {/* Hero Right Image */}
                        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[320px] lg:min-h-[420px] overflow-visible">
                            {/* SVG Patterns definition */}
                            <svg className="absolute w-0 h-0" width="0" height="0">
                                <defs>
                                    <pattern id="stripes-cyan" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                                        <line x1="0" y1="0" x2="0" y2="12" stroke="#01c2cc" strokeWidth="2.5" />
                                    </pattern>
                                    <pattern id="stripes-purple" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                                        <line x1="0" y1="0" x2="0" y2="12" stroke="#7a2de7" strokeWidth="2.5" />
                                    </pattern>
                                </defs>
                            </svg>

                            {/* Solid Purple Center Circle */}
                            <div className="absolute w-[280px] h-[280px] lg:w-[350px] lg:h-[350px] bg-[#7a2de7] rounded-full z-0" />

                            {/* Bottom Left Cyan Circle */}
                            <div className="absolute bottom-[-30px] left-[-20px] w-40 h-40 rounded-full bg-[#01c2cc] z-0" />

                            {/* Bottom Right Cyan Circle */}
                            <div className="absolute bottom-[-30px] right-[-20px] w-40 h-40 rounded-full bg-[#01c2cc] z-0" />

                            {/* Striped Circles */}
                            {/* Top Left (Cyan) */}
                            <svg className="absolute top-[10%] left-[-20px] lg:left-[-40px] w-16 h-16 z-0" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="48" fill="url(#stripes-cyan)" />
                            </svg>

                            {/* Top Right (Purple) */}
                            <svg className="absolute top-[-25px] right-[20px] lg:right-[40px] w-20 h-20 z-0" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="48" fill="url(#stripes-purple)" />
                            </svg>

                            {/* Middle Left (Cyan) */}
                            <svg className="absolute bottom-[20%] left-[-10px] w-14 h-14 z-10" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="48" fill="url(#stripes-cyan)" />
                            </svg>

                            {/* Middle Right (Cyan) */}
                            <svg className="absolute top-[25%] right-[-10px] w-16 h-16 z-10" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="48" fill="url(#stripes-cyan)" />
                            </svg>

                            {/* Far Right (Purple) */}
                            <svg className="absolute top-[35%] right-[-50px] lg:right-[-70px] w-20 h-20 z-0" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="48" fill="url(#stripes-purple)" />
                            </svg>

                            <img
                                src={heroImg}
                                alt="Fetal Intervention Hero"
                                className="w-full max-w-[280px] lg:max-w-sm h-auto object-contain transition-all duration-700 ease-in-out transform hover:scale-[1.02] animate-float-hero z-10 relative"
                                priority="true"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Section */}
            <section id="fetal-products-section" className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
                            Our Fetal Intervention Simulators
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Explore our comprehensive range of 10 specialized procedure models built for high-fidelity clinical training.
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {fetalProducts.map((product) => (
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

            {/* Why FetoCraft Section */}
            <section className="py-20 bg-gradient-to-r from-[#eef2ff]/50 via-[#f5f3ff]/50 to-[#f0fdfa]/50 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Info Column */}
                        <div className="lg:col-span-6 space-y-6 text-left">
                            <span className="text-[#7a2de7] text-xs font-bold uppercase tracking-wider block">
                                Why FetoCraft
                            </span>
                            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                                The Complete Fetal Intervention
                                <span className="block mt-2 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent">
                                    Training Ecosystem
                                </span>
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                                FetoCraft brings together anatomic fidelity, haptic precision, and procedure-specific design into a single training platform — built with one purpose: clinician confidence when it matters most.
                            </p>
                        </div>

                        {/* Right Checklist Box */}
                        <div className="lg:col-span-6">
                            <div className="bg-[#0b1224] rounded-3xl p-8 lg:p-10 text-white shadow-xl space-y-5 text-left">
                                {[
                                    "Realistic Ultrasound-Guided Practice",
                                    "Anatomically Accurate Fetal Models",
                                    "Needle Guidance",
                                    "Procedure-Specific Modules",
                                    "Reusable and Durable Design",
                                    "Safe, Repeatable Training Environment"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full bg-[#01c2cc]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <svg className="w-4 h-4 text-[#01c2cc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                        <div className="absolute top-0 right-0 w-80 h-80 bg-[#7a2de7]/10 rounded-full blur-3xl -z-10" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#01c2cc]/10 rounded-full blur-3xl -z-10" />

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                            {/* Left text info */}
                            <div className="lg:col-span-6 space-y-6 text-left">
                                <span className="text-[#01c2cc] text-xs font-bold uppercase tracking-wider block">
                                    Designed For
                                </span>
                                <h2 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                                    Built for the clinicians{" "}
                                    <span className="block mt-2 bg-gradient-to-r from-[#01c2cc] to-[#9055ff] bg-clip-text text-transparent">
                                        shaping fetal medicine.
                                    </span>
                                </h2>
                                <p className="text-gray-400 text-base lg:text-lg max-w-md">
                                    Whether you're training the next generation or refining personal expertise, FetoCraft scales to your program.
                                </p>
                            </div>

                            {/* Right badges list */}
                            <div className="lg:col-span-6 flex flex-wrap gap-3 justify-start lg:justify-end">
                                {[
                                    "Fetal Medicine Specialists",
                                    "MFM Fellows",
                                    "Obstetricians & Gynecologists",
                                    "Radiologists",
                                    "Simulation Centres",
                                    "Medical Universities",
                                    "Teaching Hospitals"
                                ].map((badge, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-full text-white text-sm lg:text-base font-semibold hover:bg-white/10 transition-colors duration-300"
                                    >
                                        <svg className="w-4 h-4 text-[#01c2cc] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                        {/* Left purple column */}
                        <div className="lg:col-span-5 bg-gradient-to-br from-[#7a2de7] to-[#4c129e] p-6 sm:p-8 lg:p-12 flex flex-col justify-between text-left text-white relative overflow-hidden">
                            {/* Subtle background circles */}
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />

                            <div className="space-y-3 z-10">
                                <span className="text-white/60 text-xs font-bold uppercase tracking-wider block">
                                    One Simulation
                                </span>
                                <h3 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
                                    FetoCraft™
                                    <span className="block text-2xl lg:text-3xl text-cyan-300 mt-1 font-semibold">
                                        Intervention Series
                                    </span>
                                </h3>
                            </div>

                            <p className="text-white/80 text-base lg:text-lg leading-relaxed mt-8 lg:mt-0 font-medium z-10">
                                Master Advanced Fetal Procedures Through Realistic Simulation
                            </p>
                        </div>

                        {/* Right white column */}
                        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 text-left space-y-6 flex flex-col justify-start lg:justify-between">
                            <div className="space-y-2">
                                <span className="text-[#7a2de7] text-xs font-bold uppercase tracking-wider block">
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
                                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-[#7a2de7] group-hover:bg-[#7a2de7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className="text-xs text-gray-400 block font-semibold uppercase">Website</span>
                                        <a href="https://www.onesimulation.co.in" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base font-bold text-gray-700 hover:text-[#7a2de7] transition-colors block break-all">
                                            www.onesimulation.co.in
                                        </a>
                                    </div>
                                </div>

                                {/* Sales */}
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-[#7a2de7] group-hover:bg-[#7a2de7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className="text-xs text-gray-400 block font-semibold uppercase">Sales</span>
                                        <a href="mailto:Sales@onesimulation.co.in" className="text-sm sm:text-base font-bold text-gray-700 hover:text-[#7a2de7] transition-colors block break-all">
                                            Sales@onesimulation.co.in
                                        </a>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-[#7a2de7] group-hover:bg-[#7a2de7] group-hover:text-white transition-all duration-300 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className="text-xs text-gray-400 block font-semibold uppercase">Phone</span>
                                        <a href="tel:+919958284449" className="text-sm sm:text-base font-bold text-gray-700 hover:text-[#7a2de7] transition-colors block break-all">
                                            +91 99582 84449
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    to="/book-a-demo"
                                    className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] hover:from-[#00b5be] hover:to-[#6d25d1] text-white font-bold px-8 py-3.5 rounded-full shadow-lg shadow-blue-500/10 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] text-center cursor-pointer"
                                >
                                    Submit Enquiry
                                </Link>
                                <Link
                                    to="/download-brochure?productId=11&productName=Fetal%20Intervention%20Simulators"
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

export default FetalLandingPage;
