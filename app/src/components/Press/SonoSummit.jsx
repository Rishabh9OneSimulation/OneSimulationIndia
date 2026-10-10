import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../SEO";
import bannerImg from "./sono.jpeg";

const SonoSummit = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f5fb] text-slate-900 pt-20 pb-24">
      <SEO
        title="ONE Simulation at SONO SUMMIT 2026 | Press Release"
        description="ONE Simulation demonstrated its Fusion Sim platform and interventional radiology simulation solutions at SONO SUMMIT 2026 in Chennai."
        keywords={[
          "SONO SUMMIT 2026",
          "Interventional Radiology",
          "Ultrasound Simulation",
          "Fusion Sim",
          "Biopsy Training",
          "ONE Simulation Chennai"
        ]}
      />

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Top Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 py-6">
          <Link to="/insights/press-release" className="hover:text-[#008990] transition-colors">Home</Link>
          <span>❯</span>
          <Link to="/insights/press-release" className="hover:text-[#008990] font-semibold text-slate-700 transition-colors">
            Press Releases
          </Link>
        </nav>

        {/* Article Card */}
        <article className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 shadow-sm border border-slate-100/90 space-y-6">

          {/* Subtitle / Location & Date */}
          <div className="text-slate-600 font-semibold text-sm sm:text-base tracking-wide font-sans">
            Chennai, India | August 2026
          </div>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#191a35] leading-tight">
            ONE Simulation Showcases Advanced Interventional Radiology & Ultrasound Solutions at SonoSummit 2026
          </h1>

          {/* Intro Paragraph */}
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            ONE Simulation participated in SONO SUMMIT 2026 in Chennai, bringing its medical simulation solutions and technologies to the diagnostic ultrasound and interventional radiology (IR) medical community.
          </p>

          {/* Main Banner Image */}
          <div className="rounded-2xl overflow-hidden shadow-sm my-6 border border-slate-100">
            <img
              src={bannerImg}
              alt="ONE Simulation at SONO SUMMIT 2026 Chennai"
              className="w-full h-auto object-cover max-h-[420px]"
            />
          </div>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            The event provided an invaluable opportunity for healthcare professionals, interventional radiologists, educators, and delegates to experience hands-on simulation-based procedural training and explore the expanding role of simulation in modern medical education.
          </p>

          {/* Section: Hands-On Simulation Experience */}
          <div className="space-y-4 pt-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Hands-On Simulation Experience
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              During the event, ONE Simulation demonstrated its state-of-the-art Fusion Sim platform along with specialized simulation solutions for fetal therapy and ultrasound-guided procedures.
            </p>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Visitors had the opportunity to interact with the simulation systems and understand their clinical applications in procedural training. The live demonstrations highlighted how realistic simulation environments support repeated practice, procedural skill development, and confidence building in a risk-free, controlled setting.
            </p>
          </div>

          {/* Section: Connecting with the Medical Community */}
          <div className="space-y-4 pt-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Connecting with the Medical Community
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              The event brought together clinicians, faculty members, and interventional radiology experts, creating rich opportunities for interaction and discussions around the growing role of simulation in medical residency and clinical training programs.
            </p>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              ONE Simulation’s participation also provided an opportunity to demonstrate how simulation-based learning complements conventional clinical education by allowing learners to practice procedures, refine needle-tracking techniques, and master complex cases before clinical application.
            </p>
          </div>

          {/* Section: Advancing Medical Simulation */}
          <div className="space-y-4 pt-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Advancing Medical Simulation
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Participation in SONO SUMMIT 2026 marks another milestone in ONE Simulation’s continued efforts to advance realistic, practical, and technology-driven medical training.
            </p>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              With solutions spanning ultrasound simulation, fetal therapy, biopsy training, MSK interventions, and medical imaging, ONE Simulation continues to work toward making simulation-based healthcare education more accessible, repeatable, and effective worldwide.
            </p>
          </div>

          {/* Embedded Video (Standard Widescreen 16:9 Format) */}
          <div className="pt-6 pb-2 flex justify-center">
            <div className="w-full max-w-2xl aspect-video rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-black">
              <iframe
                src="https://www.youtube.com/embed/FOr28uBJAXw"
                title="ONE Simulation SonoSummit 2026 Video"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>

        </article>
      </div>
    </div>
  );
};

export default SonoSummit;
