import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../SEO";

const UKlaunching = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f5fb] text-slate-900 pt-20 pb-24">
      <SEO
        title="ONE Simulation Establishes New UK Regional Headquarters in Cardiff, Wales"
        description="Official Press Release: ONE Simulation opens its new UK regional headquarters in Cardiff, Wales to support NHS partnerships, clinical training, and technical operations."
        keywords={[
          "ONE Simulation Press Release",
          "UK Regional Headquarters Cardiff",
          "NHS Skill Lab Deployment",
          "Medical Simulation UK",
          "Clinical Training Infrastructure"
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

        {/* Press Release Document Card */}
        <article className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 shadow-sm border border-slate-100/90 space-y-8">

          {/* Press Release Top Flag Header */}
          <div className="border-b border-slate-100 pb-4">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-[#008990] uppercase block">
              PRESS RELEASE
            </span>
          </div>

          {/* Headline & Subheadline */}
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#191a35] leading-tight">
              ONE Simulation Establishes New UK Regional Headquarters in Cardiff, Wales
            </h1>

            <p className="text-slate-600 text-lg sm:text-xl font-medium leading-relaxed">
              New Cardiff hub will support NHS partnerships, clinical training initiatives, technical operations and research collaborations across the UK and Europe.
            </p>
          </div>

          {/* AP-Style Dateline & Lead Paragraph */}
          <div className="space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed border-t border-slate-100 pt-6">
            <p>
              <strong className="text-slate-900 font-semibold">CARDIFF, Wales — July 2026 — </strong>
              ONE Simulation, a medical technology company specializing in high-fidelity clinical procedural simulation, today announced the establishment of its new UK regional headquarters in Cardiff, Wales.
            </p>

            <p>
              The expansion strengthens ONE Simulation's presence in the United Kingdom and provides a dedicated base for supporting clinical partnerships, NHS skill-lab deployments, technical operations and collaborative research initiatives across the UK and Europe.
            </p>
          </div>

          {/* Section 1: Strengthening UK and European Clinical Partnerships */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
              Strengthening UK and European Clinical Partnerships
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The Cardiff office will serve as an operational, technical and clinical support hub for ONE Simulation's growing activities in the region. The local presence will enable closer collaboration with NHS organizations, medical institutions, universities and research partners involved in healthcare education and procedural training.
            </p>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The office will also support technical coordination, logistics, faculty rollout for your lab, and the development of customized simulation platforms aligned with the requirements of clinical training programs.
            </p>
          </div>

          {/* Section 2: Supporting NHS Skill Labs and Procedural Training */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
              Supporting NHS Skill Labs and Procedural Training
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              ONE Simulation will use its UK presence to support the deployment and development of specialized simulation environments, including Fetal Therapy Skill Labs, interventional radiology simulation systems, biopsy training platforms and MSK ultrasound intervention models.
            </p>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              These controlled simulation environments allow healthcare professionals and trainees to practice complex procedures repeatedly, supporting procedural familiarity, technical skill development and confidence before progressing to clinical practice.
            </p>
          </div>

          {/* Section 3: A New Chapter for ONE Simulation */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
              A New Chapter for ONE Simulation
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The establishment of the Cardiff headquarters marks an important step in ONE Simulation's international growth and builds on the company's existing medical simulation deployments and partnerships in Asia and the United Kingdom.
            </p>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The Cardiff office will support clinical demonstrations, faculty development activities and collaborative research initiatives focused on advancing technology-enabled medical education.
            </p>
          </div>

          {/* CEO Executive Quote Block */}
          <div className="my-8 bg-[#f8fafc] p-6 sm:p-8 rounded-2xl border border-slate-200/80 space-y-4">
            <svg className="w-8 h-8 text-[#008990] opacity-40" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="text-slate-700 text-base sm:text-lg italic leading-relaxed">
              "Establishing our UK regional headquarters in Cardiff marks an important step in ONE Simulation's international growth. Our presence in the UK will allow us to work more closely with NHS organizations, universities and clinical partners while supporting the adoption of high-fidelity simulation for procedural training."
            </blockquote>
            <div className="pt-2 font-semibold text-slate-900 font-sans">
              Ankur Srivastava<br />
              <span className="text-sm font-normal text-slate-600">Chief Executive Officer, ONE Simulation</span>
            </div>
          </div>

          {/* Standard Corporate Boilerplate: About ONE Simulation */}
          <div className="pt-8 border-t border-slate-200 space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 font-sans">
                About ONE Simulation
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                ONE Simulation is a medical technology company specializing in high-fidelity procedural simulation, physical anatomical phantoms and AI-enabled simulation platforms for healthcare education and training. The company develops simulation solutions for medical universities, teaching hospitals, healthcare institutions and clinical training programs, supporting hands-on practice in controlled environments.
              </p>
            </div>

            {/* Media & Sales Contact Block */}
            <div className="bg-slate-50 p-6 rounded-2xl text-xs sm:text-sm text-slate-600 space-y-1.5 font-sans border border-slate-100">
              <div className="font-bold text-slate-900 text-base mb-2">Media & Sales Inquiries</div>
              <div><strong className="text-slate-800">ONE Simulation</strong></div>
              <div><strong className="text-slate-800">Sales Email:</strong> <a href="mailto:Sales@onesimulation.co.in" className="text-[#008990] hover:underline">Sales@onesimulation.co.in</a></div>
              <div><strong className="text-slate-800">Location:</strong> Cardiff, Wales, United Kingdom</div>
              <div><strong className="text-slate-800">Website:</strong> <a href="https://www.onesimulation.co.in" className="text-[#008990] hover:underline" target="_blank" rel="noopener noreferrer">www.onesimulation.co.in</a></div>
            </div>

            {/* End of Press Release Mark */}
            <div className="text-center text-slate-400 font-bold tracking-widest text-base pt-2">
              ###
            </div>
          </div>

        </article>
      </div>
    </div>
  );
};

export default UKlaunching;
