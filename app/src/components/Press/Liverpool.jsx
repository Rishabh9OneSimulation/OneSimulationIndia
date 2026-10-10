import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../SEO";
import liverpoolImg from "./Liverpool.png";
import imgA from "./Liverpool/A.jpg";
import imgB from "./Liverpool/B.jpg";
import imgC from "./Liverpool/C.jpg";

const Liverpool = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f5fb] text-slate-900 pt-20 pb-24">
      <SEO
        title="ONE Simulation Deployment at Liverpool Women's Hospital | Press Release"
        description="ONE Simulation successfully completed its first UK deployment of the Fetal Therapy Skills Lab at Liverpool Women's Hospital."
        keywords={[
          "Liverpool Women's Hospital",
          "Fetal Therapy Skill Lab",
          "ONE Simulation UK",
          "Medical Simulator",
          "Clinical Training"
        ]}
      />

      {/* Main Page Container */}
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

          {/* Subtitle / Metadata */}
          <div className="text-slate-600 font-semibold text-sm sm:text-base tracking-wide font-sans">
            Liverpool, United Kingdom | August 2026
          </div>

          {/* Article Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#191a35] leading-tight">
            ONE Simulation First UK Deployment at Liverpool Women’s Hospital
          </h1>

          {/* Intro Paragraph */}
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            ONE Simulation, a medical simulation technology company focused on advancing hands-on clinical training, has successfully completed its first deployment in the United Kingdom at Liverpool Women’s Hospital.
          </p>

          {/* Featured Image 1 */}
          <div className="rounded-2xl overflow-hidden shadow-sm my-6 border border-slate-100">
            <img
              src={liverpoolImg}
              alt="ONE Simulation First UK Deployment at Liverpool Women's Hospital"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Paragraphs Set 2 */}
          <div className="space-y-5 text-slate-600 text-base sm:text-lg leading-relaxed">
            <p>
              This milestone represents an important step in ONE Simulation’s international expansion and reflects its commitment to making advanced medical simulation solutions accessible to healthcare education and training institutions worldwide.
            </p>
            <p>
              The deployment at Liverpool Women’s Hospital, part of Liverpool Women’s NHS Foundation Trust, brings ONE Simulation’s advanced simulation solutions into a leading UK healthcare environment.
            </p>
          </div>

          {/* 3-Image Collage (A.jpg on left, stacked B.jpg & C.jpg on right) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 my-8">
            {/* Left Image: A.jpg */}
            <div className="sm:col-span-6 rounded-2xl overflow-hidden shadow-sm border border-slate-100 h-full min-h-[220px]">
              <img
                src={imgA}
                alt="Liverpool Women's Hospital Main Reception"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Column Stack: B.jpg & C.jpg */}
            <div className="sm:col-span-6 flex flex-col gap-3 sm:gap-4 h-full justify-between">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex-1 min-h-[105px]">
                <img
                  src={imgB}
                  alt="Liverpool Women's Hospital Display Screen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex-1 min-h-[105px]">
                <img
                  src={imgC}
                  alt="ONE Simulation Model Kit"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Paragraphs Set 3 */}
          <div className="space-y-5 text-slate-600 text-base sm:text-lg leading-relaxed pt-2">
            <p>
              The deployed simulation systems are designed to support practical, hands-on training, enabling healthcare professionals and learners to develop and refine procedural skills in a controlled simulation environment.
            </p>

            {/* Subheading */}
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 pt-3">
              Innovation Beyond Borders
            </h2>

            <p>
              The UK deployment marks a significant milestone for ONE Simulation as it continues to expand beyond India and build a growing international presence in medical simulation.
            </p>
            <p>
              By combining realistic procedural models with structured simulation-based learning, ONE Simulation aims to contribute to the development of safer, more confident, and better-prepared healthcare professionals.
            </p>
          </div>

          {/* Embedded Video (Standard Widescreen 16:9 Format) */}
          <div className="pt-6 pb-2 flex justify-center">
            <div className="w-full max-w-2xl aspect-video rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-black">
              <iframe
                src="https://www.youtube.com/embed/7hy5fO13fhc"
                title="ONE Simulation Liverpool Deployment Video"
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

export default Liverpool;
