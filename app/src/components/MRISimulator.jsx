import React from "react";
import { Link } from "react-router-dom";

import myraHeroOne from "../assets/MRI_Simulator/myra-hero-1.png";
import myraHeroTwo from "../assets/MRI_Simulator/myra-hero-2.png";
import mriSlicingConsole from "../assets/MRI_Simulator/mri-slicing-console.png";
import lmsImage from "../assets/GIFs/lms.webp";

const pill =
  "inline-flex items-center rounded-full border border-violet-200/90 bg-white/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-700 shadow-[0_2px_12px_-2px_rgba(91,33,182,0.15)] backdrop-blur-sm";

const sectionTitle =
  "text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.35rem] lg:leading-[1.12]";

const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.28em] text-violet-600/88";

const imgFrame =
  "overflow-hidden rounded-3xl bg-white shadow-[0_28px_64px_-16px_rgba(91,33,182,0.22)] ring-1 ring-slate-900/[0.07]";

const gradientOrb = "pointer-events-none absolute rounded-full blur-3xl";

const sectionWrap = "relative py-20 sm:py-28";

const cardLift =
  "transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-12px_rgba(91,33,182,0.14)]";

/** Served from `app/public/mri_brochure.pdf` */
const MRI_BROCHURE_HREF = "/mri_brochure.pdf";

const MRISimulator = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[linear-gradient(165deg,#faf8ff_0%,#f3eef9_38%,#f7f5fc_100%)] pt-14 pb-0 selection:bg-violet-200/40 selection:text-slate-900">
      {/* Hero */}
      <section className="relative isolate overflow-hidden pb-20 pt-6 sm:pb-28 lg:pb-32">
        <div className={`${gradientOrb} -left-32 top-0 h-72 w-72 bg-violet-400/35`} aria-hidden />
        <div className={`${gradientOrb} -right-20 top-24 h-96 w-96 bg-cyan-400/25`} aria-hidden />
        <div className={`${gradientOrb} bottom-0 left-1/3 h-64 w-64 bg-fuchsia-400/20`} aria-hidden />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="mx-auto max-w-xl space-y-8 lg:mx-0 lg:max-w-none">
              <div className="space-y-5">
                <span className={pill}>MRI Simulator Series</span>
                <h1 className="font-bold leading-[1.1] tracking-tight text-slate-900">
                  <span className="block text-3xl sm:text-4xl lg:text-[2.65rem]">
                    MYRAsim™ MRI Simulator
                  </span>
                  <span className="mt-3 block bg-gradient-to-r from-violet-700 via-[#7a2de7] to-cyan-600 bg-clip-text text-2xl text-transparent sm:text-3xl lg:text-[2rem]">
                    India&apos;s Indigenous MRI Learning Platform
                  </span>
                </h1>
                <p className="text-base font-medium text-violet-800/90 sm:text-lg">
                  (Magnetic Yield Radiology Assistant)
                </p>
              </div>

              <ul className="space-y-5">
                {[
                  <>
                    Experience <strong className="font-semibold text-slate-800">MYRAsim™</strong> — advanced MRI
                    simulation for radiology residents, technicians, and training institutes, without requiring a live
                    MRI scanner.
                  </>,
                  <>
                    Practice protocol setup, pulse sequences, and troubleshooting on a vendor-neutral console with
                    high-fidelity mannequin-based training.
                  </>,
                  <>
                    Train anytime, anywhere — <strong className="font-semibold text-slate-800">immerse, practice, perfect!</strong>
                  </>,
                ].map((copy, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 shadow-sm ring-2 ring-white" />
                    <p className="text-lg leading-relaxed text-slate-600">{copy}</p>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/book-a-demo?product=MYRAsim%20MRI%20Simulator"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-[#7a2de7] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(109,40,217,0.45)] transition hover:from-violet-700 hover:to-violet-800 hover:shadow-[0_12px_36px_-8px_rgba(109,40,217,0.5)] active:scale-[0.98]"
                >
                  Submit Enquiry
                </Link>
                <a
                  href={MRI_BROCHURE_HREF}
                  download="MYRAsim-MRI-Simulator-brochure.pdf"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-violet-300 bg-white/90 px-8 py-3.5 text-sm font-semibold text-violet-800 shadow-sm transition hover:border-violet-400 hover:bg-violet-50 active:scale-[0.98]"
                >
                  Download brochure
                </a>
              </div>
            </div>

            <div className="relative lg:pl-2">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet-400/25 via-fuchsia-400/10 to-cyan-400/20 blur-2xl" aria-hidden />
              <div className={`relative ${imgFrame}`}>
                <div className="grid grid-cols-1 gap-2 bg-slate-900 p-2 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={myraHeroOne}
                      alt="MYRA MRI simulator hero view one"
                      className="h-[220px] w-full object-cover object-center sm:h-[260px] lg:h-[300px]"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={myraHeroTwo}
                      alt="MYRA MRI simulator hero view two"
                      className="h-[220px] w-full object-cover object-center sm:h-[260px] lg:h-[300px]"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent px-6 py-5 sm:py-6">
                  <p className="text-[13px] font-medium leading-snug text-white/95 sm:text-sm">
                    Clinical-grade simulation environment — zero magnet required.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Console & planning */}
      <section className={`border-y border-white/70 bg-white/75 backdrop-blur-md ${sectionWrap}`}>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className="space-y-10">
              <div>
                <p className={`${eyebrow} mb-3`}>Capability</p>
                <h2 className={sectionTitle}>Real MRI Console &amp; Slice Planning</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                  Console fidelity and slice planning tools that mirror clinical workflows — without booking magnet time.
                </p>
              </div>

              {[
                {
                  n: "01",
                  t: "Real MRI Console Experience",
                  d: "Vendor-neutral interface inspired by leading OEM workflows — complete protocol setup and direct control over TR, TE, and flip angle for authentic scanning practice.",
                },
                {
                  n: "02",
                  t: "Patient Positioning & Slice Planning",
                  d: "3D anatomical models with axial, coronal, and sagittal planning plus real-time visualization so learners build spatial confidence before they touch a live system.",
                },
                {
                  n: "03",
                  t: "Safe, Repeatable Practice",
                  d: "No dependency on real MRI magnet time — unlimited drills with a high-fidelity mannequin in a completely risk-free environment.",
                },
              ].map((item) => (
                <div
                  key={item.n}
                  className="group flex gap-5 rounded-2xl border border-transparent p-1 transition-colors hover:border-violet-100 hover:bg-violet-50/40 sm:-mx-1 sm:p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-600 text-sm font-bold text-white shadow-md shadow-violet-500/25 ring-2 ring-white">
                    {item.n}
                  </div>
                  <div className="space-y-2 border-l border-slate-100 pl-4 transition-colors group-hover:border-violet-200/80">
                    <h3 className="text-lg font-semibold text-violet-900">{item.t}</h3>
                    <p className="leading-relaxed text-slate-600">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex w-full flex-col justify-center lg:max-w-none">
              <div className="mx-auto w-full max-w-2xl lg:mx-0">
                <p className={`${eyebrow} mb-2`}>Operator console</p>
                <p className="mb-5 text-base font-semibold text-slate-800">Brain protocol &amp; slice planning</p>
                <div className={`${imgFrame} ${cardLift} shadow-[0_28px_70px_-18px_rgba(91,33,182,0.28)]`}>
                  <img
                    src={mriSlicingConsole}
                    alt="MRI operator console showing sagittal, axial, and coronal scouts with planned slice block and sequence list"
                    className="h-auto w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LMS */}
      <section className={`relative ${sectionWrap}`}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-100/30 to-transparent" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className="space-y-7">
              <div>
                <p className={`${eyebrow} mb-3`}>Learning stack</p>
                <h2 className={sectionTitle}>LMS, Pulse Sequences &amp; Performance</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                  From curriculum to cohort analytics — one stack for teaching and measurement.
                </p>
              </div>

              {[
                {
                  t: "Integrated LMS",
                  d: "Exclusive learning management support for standardized curricula across institutions — assign modules, track cohorts, and scale MRI education without adding scanner load.",
                },
                {
                  t: "Pulse Sequence Training",
                  d: "Train on T1, T2, FLAIR, STIR, DWI and more with instant image-style feedback driven by your parameter choices — learn how pulse choices shape contrast and diagnosis.",
                },
                {
                  t: "Performance Tracking",
                  d: "Skill assessment, structured error feedback, and progress dashboards help faculty coach objectively and help residents see measurable improvement over time.",
                },
              ].map((block) => (
                <div
                  key={block.t}
                  className="rounded-2xl border border-slate-200/80 bg-white/95 p-6 sm:p-7 shadow-[0_4px_24px_-4px_rgba(91,33,182,0.06)] ring-1 ring-slate-900/[0.03] transition hover:border-violet-200 hover:shadow-[0_16px_48px_-12px_rgba(91,33,182,0.12)]"
                >
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">{block.t}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{block.d}</p>
                </div>
              ))}
            </div>

            <div className="flex w-full items-center justify-center lg:py-2">
              <div className={`w-full max-w-xl ${imgFrame} ${cardLift} hover:ring-violet-300/30`}>
                <img src={lmsImage} alt="LMS Interface" className="h-auto w-full object-cover object-top" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artifacts */}
      <section className={`border-y border-white/70 bg-white/85 backdrop-blur-md ${sectionWrap}`}>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className="space-y-10">
              <div>
                <p className={`${eyebrow} mb-3`}>Robustness</p>
                <h2 className={sectionTitle}>Artifact &amp; Error Simulation</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                  Deliberate imperfections — so learners recognize and fix them before the clinic.
                </p>
              </div>

              {[
                {
                  n: "01",
                  t: "Motion & Physics Artifacts",
                  d: "Practice recognizing motion artifacts, noise, and distortion — build troubleshooting instincts that transfer directly to the clinical bore.",
                },
                {
                  n: "02",
                  t: "Real-World Scenarios",
                  d: "Structured scenarios mirror common acquisition mistakes so learners correct workflow issues before they affect patients or scan quality.",
                },
                {
                  n: "03",
                  t: "Cost-Effective at Scale",
                  d: "One standardized platform for medical colleges, radiology departments, simulation labs, workshops, and conferences — predictable training costs without magnet downtime.",
                },
              ].map((item) => (
                <div key={item.n} className="flex gap-5 rounded-2xl p-1 transition-colors hover:bg-violet-50/50 sm:-mx-1 sm:p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-700 to-violet-800 text-sm font-bold text-white shadow-lg shadow-slate-900/20 ring-2 ring-white">
                    {item.n}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-violet-900">{item.t}</h3>
                    <p className="leading-relaxed text-slate-600">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative flex min-h-80 items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-violet-950 to-slate-950 p-10 shadow-[0_28px_80px_-24px_rgba(49,46,129,0.55)] ring-1 ring-white/10 lg:min-h-96">
              <div className="pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" aria-hidden />
              <div className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-violet-500/30 blur-3xl" aria-hidden />
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.55) 1px, transparent 0)",
                  backgroundSize: "28px 28px",
                }}
                aria-hidden
              />
              <div className="relative z-10 max-w-md">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-300/95">
                  Simulation fidelity
                </p>
                <p className="mt-5 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                  Train acquisition mistakes here — not at the magnet.
                </p>
                <p className="mt-5 text-sm leading-relaxed text-violet-100/85">
                  Artifact drills and scenario playback give learners muscle memory for troubleshooting before they touch
                  live scan time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className={sectionWrap}>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className={`${eyebrow} mb-3`}>Why it works</p>
            <h2 className={sectionTitle}>Built for Modern MRI Education</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Hardware, visualization, and analytics — aligned for serious teaching programs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
            {[
              {
                title: "Powerful Workstation",
                body: "Run rich MRI simulation software with responsive controls and faithful console workflows — optimized for teaching labs and dedicated training rooms.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                  />
                ),
              },
              {
                title: "Large-Format Visualization",
                body: "Crisp multi-planar-style presentation so trainees read protocols, anatomy, and sequence behavior with clarity during debriefs and instructor-led sessions.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                ),
              },
              {
                title: "Measurable Progress",
                body: 'Objective scoring and dashboards turn subjective "scanner feel" into trackable competencies your program can document and improve.',
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                ),
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-8 text-center shadow-[0_8px_32px_-12px_rgba(15,23,42,0.1)] ring-1 ring-slate-900/[0.04] transition duration-300 hover:-translate-y-1.5 hover:border-violet-200/80 hover:shadow-[0_24px_56px_-16px_rgba(91,33,182,0.18)]"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 opacity-95" />
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-cyan-50 text-violet-700 shadow-inner shadow-white/50 transition group-hover:from-violet-600 group-hover:to-cyan-600 group-hover:text-white group-hover:shadow-lg">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {card.icon}
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                <p className="mt-4 text-left text-sm leading-relaxed text-slate-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/60 bg-gradient-to-b from-violet-50/50 to-[#f0ecf7] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mb-14 text-center">
            <p className={`${eyebrow} mb-3`}>Audience</p>
            <h2 className={sectionTitle}>Who Is It For?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Programs that need repeatable MRI fundamentals — from residency to simulation centres.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
            {[
              {
                t: "Clinical Learners",
                d: "Radiology residents and MRI technicians building confidence in protocols, safety, and image quality before clinical rotations.",
              },
              {
                t: "Institutions & Labs",
                d: "Medical colleges, simulation labs, and radiology departments standardizing MRI fundamentals across batches.",
              },
              {
                t: "Events",
                d: "Workshops and conferences needing repeatable, high-throughput hands-on MRI stations without a live magnet.",
              },
              {
                t: "Faculty & Programs",
                d: "Directors who want LMS-linked assignments, objective metrics, and fewer scheduling conflicts around real scanner access.",
              },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-2xl border border-white/90 bg-white/95 p-7 shadow-[0_4px_24px_-8px_rgba(91,33,182,0.1)] ring-1 ring-slate-900/[0.04] backdrop-blur-sm transition hover:border-violet-200/90 hover:shadow-[0_16px_40px_-12px_rgba(91,33,182,0.12)]"
              >
                <h3 className="text-lg font-bold tracking-tight text-slate-900">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="pb-24 pt-6 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/95 shadow-[0_32px_100px_-28px_rgba(91,33,182,0.28)] ring-1 ring-slate-900/[0.05] backdrop-blur-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative flex min-h-[300px] flex-col justify-center overflow-hidden bg-gradient-to-br from-violet-700 via-[#5b21b6] to-slate-900 px-10 py-16 lg:min-h-full lg:px-12">
                <div className="pointer-events-none absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden />
                <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" aria-hidden />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,transparent_50%)]" aria-hidden />
                <div className="relative z-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-violet-200/95">ONE Simulation</p>
                  <p className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-[2.5rem]">MYRAsim™</p>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-violet-100/92">
                    Indigenous MRI simulation for colleges, hospitals, and skill labs — engineered in India.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center bg-gradient-to-b from-white to-slate-50/30 px-8 py-12 sm:px-12 lg:py-16">
                <p className={`${eyebrow} mb-2`}>Contact</p>
                <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Talk to Us</h2>
                <p className="mb-10 max-w-md text-sm text-slate-500">
                  We&apos;ll help you scope hardware, licenses, and faculty rollout for your lab.
                </p>

                <div className="space-y-5 sm:space-y-6">
                  {[
                    {
                      label: "Website",
                      content: (
                        <a
                          href="https://www.onesimulation.co.in"
                          className="font-semibold text-violet-700 transition hover:text-violet-900"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          www.onesimulation.co.in
                        </a>
                      ),
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                        />
                      ),
                    },
                    {
                      label: "Sales",
                      content: (
                        <a href="mailto:Sales@onesimulation.co.in" className="font-semibold text-violet-700 hover:text-violet-900">
                          Sales@onesimulation.co.in
                        </a>
                      ),
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      ),
                    },
                    {
                      label: "Phone",
                      content: (
                        <a href="tel:+919958284449" className="font-semibold text-violet-700 hover:text-violet-900">
                          +91 99582 84449
                        </a>
                      ),
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      ),
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex gap-4 rounded-2xl border border-slate-100/80 bg-white/80 p-4 transition hover:border-violet-200/60 hover:shadow-sm"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-violet-50 text-violet-700 ring-1 ring-violet-200/50">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {row.icon}
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{row.label}</h3>
                        <p className="mt-1.5 break-words text-base font-medium text-slate-800 sm:text-lg">{row.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    to="/book-a-demo?product=MYRAsim%20MRI%20Simulator"
                    className="inline-flex w-full min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-[#7a2de7] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(109,40,217,0.4)] transition hover:from-violet-700 hover:to-violet-800 hover:shadow-lg active:scale-[0.98] sm:w-auto"
                  >
                    Submit Enquiry
                  </Link>
                  <a
                    href={MRI_BROCHURE_HREF}
                    download="MYRAsim-MRI-Simulator-brochure.pdf"
                    className="inline-flex w-full min-h-[48px] items-center justify-center rounded-xl border-2 border-violet-300 bg-white px-8 py-3.5 text-sm font-semibold text-violet-800 shadow-sm transition hover:border-violet-400 hover:bg-violet-50 active:scale-[0.98] sm:w-auto"
                  >
                    Download brochure
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MRISimulator;
