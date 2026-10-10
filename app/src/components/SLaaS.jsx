import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import slaasHero from '../assets/SLaaS/SLaaS1.png';
import slaasDiagram from '../assets/SLaaS/SLaaS2.png';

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

const SLaaS = () => {
  const navigate = useNavigate();

  const products = [
    { id: 1, title: "Bull's Eye Simulator" },
    { id: 2, title: "Fetal Therapy Skill Lab" },
    { id: 3, title: "Radiation-Free CT Simulator" },
    { id: 4, title: "Suture MIMIX" },
    { id: 5, title: "CVSMIMIX Simulator" },
    { id: 6, title: "IUTMIMIX Simulator" },
    { id: 7, title: "AMNIOMIMIX Simulator" },
    { id: 8, title: "MSK Inject Series UPPER LIMB SIMULATOR" },
    { id: 9, title: "B.R.E.V.A Simulator" },
    { id: 10, title: "SLaaS" },
    { id: 11, title: "Fetal Therapy Simulator" },
    { id: 12, title: "BIOPSIM Biopsy Simulator" },
    { id: 13, title: "RFA MIMIX Simulator" },
    { id: 14, title: "Shunt MIMIX Simulator" }
  ];

  const handleDownloadBrochure = (productId) => {
    // Navigate to brochure download page with product info
    navigate(`/download-brochure?productId=${productId}&productName=${encodeURIComponent(products[productId - 1].title)}`);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[linear-gradient(165deg,#ebdff7_0%,#f3eef9_38%,#f7f5fc_100%)] pt-20 pb-0 selection:bg-violet-200/40 selection:text-slate-900">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden pb-20 pt-3 sm:pb-28 lg:pb-32">
        <div className={`${gradientOrb} -left-32 top-0 h-72 w-72 bg-violet-400/35`} aria-hidden />
        <div className={`${gradientOrb} -right-20 top-24 h-96 w-96 bg-cyan-400/25`} aria-hidden />
        <div className={`${gradientOrb} bottom-0 left-1/3 h-64 w-64 bg-fuchsia-400/20`} aria-hidden />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Content */}
            <div className="mx-auto max-w-xl space-y-8 lg:mx-0 lg:max-w-none">
              <div className="space-y-6">
                <span className={pill}>Simulation Skill Lab-As-A-Service</span>
                <h1 className="font-bold leading-[1.1] tracking-tight text-slate-900">
                  <span className="block text-4xl sm:text-5xl lg:text-[3.25rem]">
                    The future of
                  </span>
                  <span className="block text-4xl sm:text-5xl lg:text-[3.25rem]">
                    medical education is
                  </span>
                  <span className="mt-3 block bg-gradient-to-r from-violet-700 via-[#7a2de7] to-cyan-600 bg-clip-text text-5xl text-transparent sm:text-6xl lg:text-[4.25rem]">
                    SLaaS
                  </span>
                </h1>
                <p className="text-lg font-bold text-violet-700 tracking-wide">
                  (SIMULATION SKILL LAB-AS-A-SERVICE)
                </p>
                <p className="text-lg leading-relaxed text-slate-650 max-w-lg">
                  SLaaS™ delivers a fully-managed, continuously upgraded simulation ecosystem for medical colleges, radiology departments and hospital academies — without the capex, obsolescence or downtime.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  to="/book-a-demo?product=SLaaS"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#8344ff] to-[#6821ed] hover:from-[#7232ec] hover:to-[#5710d8] rounded-xl shadow-md hover:shadow-purple-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  Submit Enquiry
                </Link>
                <button
                  onClick={() => handleDownloadBrochure(10)}
                  className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#8344ff] bg-purple-50/80 border-2 border-[#8344ff] hover:bg-[#8344ff] hover:text-white rounded-xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
                >
                  <svg className="w-5 h-5 mr-2 text-[#8344ff] group-hover:text-white transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Brochure
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative lg:pl-4">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-violet-400/25 via-fuchsia-400/10 to-cyan-400/20 blur-2xl" aria-hidden />
              <div className={`relative ${imgFrame} ${cardLift}`}>
                <img
                  src={slaasHero}
                  alt="SLaaS Simulation Suite MYRAsim MRI Simulator"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[440px] object-cover rounded-3xl"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent px-6 py-5 sm:py-6">
                  <p className="text-[13px] font-medium leading-snug text-white/95 sm:text-sm">
                    Fully operational high-fidelity diagnostic simulation suite.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className={`border-y border-white/70 bg-white/75 backdrop-blur-md ${sectionWrap}`}>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          {/* Header */}
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className={`${eyebrow} mb-3`}>Ecosystem</p>
            <h2 className={sectionTitle}>The Interconnected SLaaS Hub</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-650">
              ONE Simulation delivers all major simulation models in one continuous upgrade subscription. Scale clinical excellence seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
            {/* Left 4 Cards Grid */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {[
                {
                  title: "SIMTOM™",
                  subtitle: "Advanced CT Simulator",
                  badge: "CT",
                  icon: (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V6a2 2 0 012-2h2M3 12h18M4 16v2a2 2 0 002 2h2m8-16h2a2 2 0 012 2v2m-4 12h2a2 2 0 002-2v-2" />
                    </svg>
                  )
                },
                {
                  title: "ASKUS™",
                  subtitle: "Ultrasound Skill Trainer",
                  badge: "Ultrasound",
                  icon: (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a6 6 0 0112 0m-8 0a2 2 0 014 0" />
                    </svg>
                  )
                },
                {
                  title: "XAVA™",
                  subtitle: "Imaging Learning Platform",
                  badge: "X-RAY",
                  icon: (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  )
                },
                {
                  title: "MYRASIM™",
                  subtitle: "Advanced MRI Simulator",
                  badge: "MRI",
                  icon: (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  )
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.015)] transition duration-300 hover:shadow-md hover:border-violet-200 flex flex-col justify-between min-h-[220px]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/10">
                        {card.icon}
                      </div>
                      <span className="rounded-full bg-violet-100/70 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-700">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 mt-6">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-relaxed text-slate-500 mt-2">
                    {card.subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Diagram */}
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-violet-400/10 to-fuchsia-400/10 blur-2xl" aria-hidden />
              <div className="relative flex items-center justify-center p-6 bg-white rounded-3xl shadow-[0_20px_50px_rgba(91,33,182,0.08)] ring-1 ring-slate-900/[0.05] overflow-hidden">
                <img
                  src={slaasDiagram}
                  alt="SLaaS Simulation Ecosystem Hub - SIMTOM, MYRASIM, XAVA, ASKUS"
                  className="w-full max-w-md h-auto object-contain scale-[1.18] transition-transform duration-500 hover:scale-[1.24]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Pillars & Benefits */}
          <div className="mt-20 border-t border-slate-200/60 pt-16">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {[
                {
                  title: "Zero Capital Expenditure (Capex)",
                  desc: "Skip heavy budget approvals. Get fully functional simulator hardware, software, and mannequin assets as a managed subscription service."
                },
                {
                  title: "Zero Obsolescence Risk",
                  desc: "Simulators get outdated, but SLaaS ensures you always run the latest clinical releases, software versions, and hardware modules automatically."
                },
                {
                  title: "Completely Managed Support",
                  desc: "From installation, continuous calibration, to instant parts replacements — our team ensures 99%+ simulation uptime."
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="flex-shrink-0 mt-1.5 w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-bold text-xs">
                    ✓
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-lg">{item.title}</h3>
                    <p className="text-slate-600 mt-2 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className={sectionWrap}>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className={`${eyebrow} mb-3`}>Key Advantages</p>
            <h2 className={sectionTitle}>Why Choose SLaaS?</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-650">
              Modern medical simulation infrastructure, scaled effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
            {[
              {
                title: "Curated Content Library",
                body: "Access standardized patient scenarios, step-by-step clinical protocols, and real-time visualization tools tailored for modern training curricula.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                ),
              },
              {
                title: "Live Cohort Monitoring",
                body: "Track simulation session completions, score competencies, and benchmark batch performance through our integrated learning dashboards.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                ),
              },
              {
                title: "Tailored to Your Capacity",
                body: "Whether starting a basic diagnostics center or a full multi-modal hospital simulation floor, SLaaS models are customized to your exact room size and footprint.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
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

      {/* CTA Section */}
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
                  <p className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-[2.5rem]">SLaaS™</p>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-violet-100/92">
                    Managed simulation suites tailored for medical colleges, universities, and training institutes.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center bg-gradient-to-b from-white to-slate-50/30 px-8 py-12 sm:px-12 lg:py-16">
                <p className={`${eyebrow} mb-2`}>Enquiries</p>
                <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Establish a Lab</h2>
                <p className="mb-10 max-w-md text-sm text-slate-500">
                  Connect with us to design a custom layout and scope licensing options for your organization.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-4 rounded-xl border border-slate-150/80 bg-white p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Sales</h4>
                      <a href="mailto:Sales@onesimulation.co.in" className="text-sm font-semibold text-violet-700 hover:underline break-all">
                        Sales@onesimulation.co.in
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 rounded-xl border border-slate-150/80 bg-white p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Call Us</h4>
                      <a href="tel:+919958284449" className="text-sm font-semibold text-violet-700 hover:underline">
                        +91 99582 84449
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    to="/book-a-demo?product=SLaaS"
                    className="inline-flex w-full min-h-[46px] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-[#7a2de7] px-8 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(109,40,217,0.4)] transition hover:from-violet-700 hover:to-violet-800 hover:shadow-lg active:scale-[0.98] sm:w-auto"
                  >
                    Submit Enquiry
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SLaaS;
