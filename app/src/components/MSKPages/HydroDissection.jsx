import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlueSection from './BlueSection';
import BelowComp from './BelowComp';
import heroImg from '../../assets/MSK_Intervention_Inject/HydroDissection/HeroSection.png';
import image2 from '../../assets/MSK_Intervention_Inject/HydroDissection/Image2.png';
import image3 from '../../assets/MSK_Intervention_Inject/HydroDissection/Image3.png';

const HydroDissection = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // SVG Icons matching the design
    const PainIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4m0 4h.01" /></svg>;
    const RegionalIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>;
    const SportsIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" strokeWidth="1.5" /><circle cx="12" cy="12" r="5" strokeWidth="1.5" /><circle cx="12" cy="12" r="1" strokeWidth="2" /></svg>;
    const UsgIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2" strokeWidth="1.5" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 20h8m-4-4v4M9 10h.01M13 10h.01" /></svg>;
    const EduIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>;

    const specialties = [
        { icon: <PainIcon />, title: "Pain Medicine", desc: "Carpal tunnel syndrome, nerve entrapment, chronic wrist pain management." },
        { icon: <RegionalIcon />, title: "Regional Anesthesia", desc: "Peripheral nerve blocks, wrist level median nerve techniques." },
        { icon: <SportsIcon />, title: "Sports Medicine", desc: "Overuse injuries, repetitive strain, and performance recovery protocols." },
        { icon: <UsgIcon />, title: "Ultrasound-Guided Interventions", desc: "Advanced point-of-care ultrasound procedural training." },
    ];

    return (
        <div className="min-h-screen bg-white pt-20 font-sans text-gray-800 overflow-x-hidden">
            {/* Hero Section */}
            <BlueSection
                title="Median Nerve Hydro Dissection Simulator"
                description="A realistic ultrasound-guided MSK simulator for accurate median nerve hydrodissection and carpal tunnel injection training."
                imageSrc={heroImg}
                actions={
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                        <Link
                            to="/book-a-demo"
                            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#1853f3] bg-white hover:bg-white/90 rounded-xl shadow-lg shadow-blue-950/15 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                        >
                            Submit Enquiry
                        </Link>
                        <Link
                            to="/download-brochure?productId=27&productName=Median%20Nerve%20Hydro%20Dissection"
                            className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-white/15 hover:bg-white hover:text-[#1853f3] border-2 border-white rounded-xl backdrop-blur-sm shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                        >
                            <svg className="w-5 h-5 mr-2 text-white group-hover:text-[#1853f3] transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download Brochure
                        </Link>
                    </div>
                }
            />

            {/* Why Learn Section */}
            <section className="pt-10 lg:pt-24 pb-8 lg:pb-12 px-5 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
                    <div className="lg:w-1/2 space-y-5 lg:space-y-6">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                            Why Learn Median Nerve Hydrodissection Procedures?
                        </h2>
                        <p className="text-gray-500 text-[15px] leading-relaxed">
                            Median nerve hydrodissection is a minimally invasive, ultrasound-guided procedure used to relieve nerve entrapment by carefully separating the median nerve from surrounding tissues using fluid injection. It helps reduce pain, restore nerve mobility, and improve function while minimizing the need for surgery.
                        </p>
                        <ul className="text-gray-500 space-y-2.5 mt-6 text-[14px]">
                            <li className="flex items-start gap-3">
                                <span className="w-1 h-1 mt-2 rounded-full bg-gray-500 shrink-0"></span> Relieves median nerve compression and adhesions.
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-1 h-1 mt-2 rounded-full bg-gray-500 shrink-0"></span> Reduces pain, numbness, and tingling.
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-1 h-1 mt-2 rounded-full bg-gray-500 shrink-0"></span> Restores normal nerve gliding and mobility.
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-1 h-1 mt-2 rounded-full bg-gray-500 shrink-0"></span> Provides a minimally invasive alternative to surgery.
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-1 h-1 mt-2 rounded-full bg-gray-500 shrink-0"></span> Improves procedural precision with ultrasound guidance.
                            </li>
                        </ul>
                    </div>
                    <div className="lg:w-1/2 mt-4 lg:mt-0 w-full">
                        <img src={image2} alt="Ultrasound procedure" className="w-full aspect-[4/3] lg:aspect-[3/2] max-h-[300px] lg:max-h-none rounded-2xl shadow-md object-cover" />
                    </div>
                </div>
            </section>

            {/* Designed for every specialty */}
            <section className="py-8 lg:py-10 px-5 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">

                    {/* Left side text and image */}
                    <div className="lg:w-[45%] space-y-5 lg:space-y-6 w-full">
                        <div className="space-y-3">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                                Designed for every specialty
                            </h2>
                            <p className="text-gray-500 text-[15px] leading-relaxed">
                                From fellowship programs to continuing medical education, the simulator adapts to the training needs of diverse interventional disciplines.
                            </p>
                        </div>
                        <img src={image3} alt="Hands on laptop" className="w-full aspect-[16/9] lg:aspect-[4/3] max-h-56 lg:max-h-64 rounded-xl shadow-sm object-cover" />
                    </div>

                    {/* Right side cards grid */}
                    <div className="lg:w-[55%] w-full flex flex-col items-center">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                            {specialties.map((item, idx) => (
                                <div key={idx} className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-[16px] p-5 flex flex-col gap-2.5">
                                    <div className="w-9 h-9 rounded-full bg-[#f4fbff] flex items-center justify-center text-[#2fd7f6] shrink-0">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-[14px] mb-1">{item.title}</h3>
                                        <p className="text-gray-400 text-[12px] leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* 5th Card centered */}
                        <div className="mt-4 sm:w-[calc(50%-0.5rem)] w-full self-center sm:self-start lg:self-center">
                            <div className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-[16px] p-5 flex flex-col gap-2.5">
                                <div className="w-9 h-9 rounded-full bg-[#f4fbff] flex items-center justify-center text-[#2fd7f6] shrink-0">
                                    <EduIcon />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-[14px] mb-1">Medical Education</h3>
                                    <p className="text-gray-400 text-[12px] leading-relaxed">Curriculum integrated simulation for residency and fellowship programs.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <BelowComp
                title="Master Ultrasound-Guided Median Nerve Hydrodissection"
                description="Train with realistic anatomy, ultrasound guidance, and procedural accuracy. Join leading academic medical centers already deploying the simulator."
            />
        </div>
    );
};

export default HydroDissection;
