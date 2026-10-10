import React from "react";
import { Link } from "react-router-dom";
import brevaFrontImage from "../assets/Breva/Breva1.png";

const Breva = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-linear-to-b from-slate-50 via-white to-stone-100 text-slate-900 border-t border-slate-100/50"
      aria-labelledby="breva-spotlight-heading"
    >
      {/* Smooth, premium visual dividers at the boundaries */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />

      {/* Background Lighting Gradients & Geometry */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft glowing lighting highlights */}
        <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#01c2cc]/[0.05] blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#7a2de7]/[0.05] blur-3xl" />

        {/* Circular wireframe contours on the left to mirror Bulls Eye's right contours */}
        <div
          className="absolute left-[12%] top-[18%] h-[min(55vw,380px)] w-[min(55vw,380px)] rounded-full border border-slate-200/70"
          aria-hidden
        />
        <div
          className="absolute left-[18%] top-[26%] h-[min(38vw,260px)] w-[min(38vw,260px)] rounded-full border border-slate-300/40"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto max-w-screen-xl px-4 pt-8 md:pt-10 lg:pt-12 pb-16 md:pb-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column - Product Image (Mirror of BullsEye right image placement) */}
          <div className="relative lg:col-span-6 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rounded-3xl bg-linear-to-br from-[#01c2cc]/12 via-transparent to-[#7a2de7]/10 blur-2xl md:-inset-5" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_24px_60px_rgba(15,23,42,0.12),0_0_1px_rgba(15,23,42,0.08)] md:p-4 animate-fade-in">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200/60">
                  <img
                    src={brevaFrontImage}
                    alt="B.R.E.V.A Simulator — Breast Radiology Education, Visualization & Assessment"
                    className="h-full w-full object-cover object-center transform hover:scale-102 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
                  Train with intent. Order in minutes.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Marketing Content */}
          <div className="lg:col-span-6 lg:pl-8 order-1 lg:order-2">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0a6b71] shadow-sm backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#01c2cc] animate-pulse" />
              Featured simulator
            </div>

            <h2
              id="breva-spotlight-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              B.R.E.V.A
              <span className="mt-1 block bg-linear-to-r from-[#008a92] via-[#01c2cc] to-[#6b3dd4] bg-clip-text text-transparent">
                Breast Radiology Education, Visualization & Assessment
              </span>
            </h2>

            {/* Key benefits list with bold terms */}
            <div className="mt-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Hit the Target</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Ultrasound-guided lesion targeting and needle guidance training for precise breast intervention procedures.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Axilla</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Realistic axillary anatomy simulation for lymph node localization, biopsy, and intervention skill development.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Ultrasound-Guided Biopsy</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Develop confidence in lesion identification, needle visualization, and biopsy procedures using realistic ultrasound-compatible models.
                </p>
              </div>
            </div>

            {/* Summary bullet lists with gradient bullet points */}
            <ul className="mt-8 space-y-3 text-sm text-slate-600 md:text-base">
              {[
                "Realistic breast and axillary anatomy",
                "Biopsy and needle guidance practice",
                "Trusted by programs that need repeatable, high-quality training",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-linear-to-br from-[#01c2cc] to-[#7a2de7]"
                    aria-hidden
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/brava-order"
                className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-[#01c2cc] to-[#7a2de7] px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-slate-400/25 transition hover:from-[#00b1ba] hover:to-[#6a22dd] hover:shadow-xl"
              >
                Order B.R.E.V.A
              </Link>
              <Link
                to="/portfolio/breve"
                className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-8 py-3.5 text-center text-base font-semibold text-slate-800 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
              >
                Explore the product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Breva;
