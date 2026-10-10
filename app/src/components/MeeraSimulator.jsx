import React, { useState } from "react";
import meeraFront from "../assets/Meera/meera-front.png";
import meeraSide from "../assets/Meera/meera-side.png";
import meeraAngle from "../assets/Meera/meera-angle.png";
import meeraHeroNew from "../assets/Meera/meera-hero-new.png";
import meeraBrochure from "../assets/Meera/meera-brochure-2.pdf";
import { digitsOnlyMax10 } from "../utils/phoneInput";

const apiUrl = import.meta.env.VITE_API_URL;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nameRegex = /^[a-zA-Z][a-zA-Z\s'.-]*$/;
const locationRegex = /^[a-zA-Z][a-zA-Z\s'.-]*$/;

const sectionTitle = "text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.35rem]";
const glassCard =
  "rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45)] backdrop-blur-sm";

const featureList = [
  "Anatomically accurate maternal pelvis and birth canal",
  "Real tissue feel with multi-layered silicone design",
  "Articulated fetus with realistic movement",
  "Sensor-based feedback system",
  "Programmable labor and emergency scenarios",
  "Replaceable modules: cervix, uterus, and perineum",
];

const scenarios = [
  "Normal Vaginal Delivery",
  "Shoulder Dystocia Management",
  "Postpartum Hemorrhage (PPH)",
  "Uterine Atony",
];

const outcomes = [
  "Conduct safe vaginal delivery",
  "Manage shoulder dystocia effectively",
  "Recognize and treat PPH early",
  "Perform uterine massage in atony",
  "Improve team coordination in emergencies",
];

const differentPoints = [
  "Realistic resistance and tactile feedback",
  "Emergency scenario simulation, not static mannequins",
  "Objective skill measurement with sensor feedback",
  "Modular and upgradeable system",
];

const simulatorHighlights = [
  {
    title: "Why This Simulator?",
    tag: "Clinical Value",
    points: [
      "Bridge the gap between theory and real clinical practice.",
      "Build confidence before entering labor room and OT.",
      "Train for high-risk, life-saving scenarios.",
      "Enable objective skill assessment with real-time feedback.",
    ],
  },
  {
    title: "Core Training Scenarios",
    tag: "Hands-On Modules",
    points: scenarios,
  },
  {
    title: "Smart Learning System",
    tag: "Performance Intelligence",
    points: [
      "Tracks traction force and delivery technique.",
      "Measures time-to-intervention.",
      "Monitors clinical decision-making under pressure.",
      "Supports measurable faculty-led skill progression.",
    ],
  },
];

const MeeraSimulator = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");
  const [submitErr, setSubmitErr] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    organization: "",
    location: "",
    message: "",
  });

  const closeModal = () => {
    if (isSubmitting) return;
    setIsModalOpen(false);
    setSubmitErr("");
    setSubmitMsg("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "contactNumber") {
      setFormData((prev) => ({ ...prev, contactNumber: digitsOnlyMax10(value) }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitErr("");
    setSubmitMsg("");
    const name = formData.name.trim();
    const email = formData.email.trim();
    const contactNumber = formData.contactNumber.trim();
    const location = formData.location.trim();

    if (!apiUrl) {
      setSubmitErr("Backend URL missing. Please set VITE_API_URL.");
      return;
    }
    if (!nameRegex.test(name) || name.length < 2) {
      setSubmitErr("Please enter a valid name (letters only).");
      return;
    }
    if (!emailRegex.test(email)) {
      setSubmitErr("Please enter a valid email address.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(contactNumber)) {
      setSubmitErr("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!locationRegex.test(location) || location.length < 2) {
      setSubmitErr("Please enter a valid location.");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`${apiUrl}/api/meera/enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          name,
          email,
          contactNumber,
          location,
          product: "MEERA Simulator",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Could not submit enquiry");
      }
      setSubmitMsg("Thanks! Your enquiry has been submitted successfully.");
      setFormData({
        name: "",
        email: "",
        contactNumber: "",
        organization: "",
        location: "",
        message: "",
      });
    } catch (err) {
      setSubmitErr(err.message || "Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,#dbeafe_0%,#eef5ff_30%,#f8fbff_60%,#ffffff_100%)] pt-16">
      <section className="relative px-6 pb-16 pt-7 sm:px-8 lg:pb-20">
        <div className="pointer-events-none absolute -left-20 top-2 h-64 w-64 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-32 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="mx-auto w-full max-w-[540px] space-y-7">
            <h1 className="text-4xl font-bold leading-[1.03] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem]">
              <span className="bg-linear-to-r from-[#009ad1] via-[#0a6fd8] to-[#5b5bd6] bg-clip-text text-transparent">
                MEERA
              </span>
              <span className="mt-3 block text-base font-semibold uppercase tracking-[0.14em] text-blue-800 sm:text-lg">
                Maternal Emergency & Enhanced Reproductive Assessment
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Premium maternal emergency training platform for real-life delivery scenarios, safe repetition, and
              measurable competency building.
            </p>
            <div className="flex flex-col gap-3 rounded-2xl border border-white/70 bg-white/70 p-3 shadow-[0_20px_40px_-30px_rgba(2,132,199,0.7)] backdrop-blur-sm sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-linear-to-r from-[#0a6fd8] to-[#0057a0] px-8 py-3 text-sm font-semibold text-white shadow-[0_15px_35px_-18px_rgba(3,105,161,0.8)] transition hover:brightness-110"
              >
                Submit Enquiry
              </button>
              <a
                href={meeraBrochure}
                download="meera-brochure-2.pdf"
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-blue-200 bg-white px-8 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
              >
                Download Brochure
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 text-sm">
              <div className={`${glassCard} p-4`}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700">Programs</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">6+</p>
                <p className="mt-1 text-slate-500">core obstetric scenarios</p>
              </div>
              <div className={`${glassCard} p-4`}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700">System</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">Realtime</p>
                <p className="mt-1 text-slate-500">sensor-based feedback</p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[540px]">
            <figure className="relative mx-auto w-full max-w-[500px] overflow-hidden rounded-4xl border border-white/70 bg-white/85 p-3 shadow-[0_35px_80px_-35px_rgba(2,132,199,0.55)] backdrop-blur-sm">
              <div className="pointer-events-none absolute -right-10 top-0 h-28 w-28 rounded-full bg-cyan-300/25 blur-2xl" />
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={meeraHeroNew}
                  alt="MEERA Simulator hero showcase"
                  className="h-[300px] w-full object-cover object-center sm:h-[430px] lg:h-[500px]"
                />
              </div>
              <figcaption className="absolute bottom-7 left-7 rounded-full border border-white/40 bg-slate-900/55 px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] text-white backdrop-blur-sm">
                CLINICAL-GRADE TRAINING ENVIRONMENT
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100/80 bg-white/80 px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-700">Training Stack</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Structured Learning. Measurable Outcomes.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {simulatorHighlights.map((block) => (
              <div
                key={block.title}
                className={`${glassCard} group relative overflow-hidden border border-white/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_55px_-28px_rgba(2,132,199,0.45)]`}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-300/20 blur-2xl" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700">{block.tag}</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900">{block.title}</h3>
                <div className="mt-5 space-y-3">
                  {block.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white/85 px-3.5 py-3 shadow-[0_10px_20px_-18px_rgba(15,23,42,0.65)]"
                    >
                      <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 ring-1 ring-cyan-200">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path
                            fillRule="evenodd"
                            d="M16.704 5.29a1 1 0 010 1.414l-7.01 7.01a1 1 0 01-1.414 0l-3.01-3.01a1 1 0 011.414-1.414l2.303 2.303 6.303-6.303a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:py-22">
        <div className="mx-auto max-w-7xl">
          <div className="relative mb-8 text-center sm:mb-10">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-3xl" />
            <p className="relative">
              <span className="inline-flex items-center rounded-full border border-cyan-200 bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-700 shadow-sm">
                Why MEERA
              </span>
            </p>
            <h2 className={`${sectionTitle} relative mt-3`}>
              <span className="bg-linear-to-r from-[#00a6d6] via-[#0674d9] to-[#5b5bd6] bg-clip-text text-transparent">
                Designed for High-Fidelity Maternal Training
              </span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className={`${glassCard} relative flex h-full flex-col overflow-hidden lg:col-span-5`}>
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-300/20 blur-2xl" />
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">What Makes It Different?</h3>
              <div className="mt-6 space-y-3">
                {differentPoints.map((point, index) => (
                  <div
                    key={point}
                    className="group flex items-start gap-3 rounded-2xl border border-slate-100 bg-white/85 px-4 py-3 shadow-[0_8px_22px_-18px_rgba(15,23,42,0.55)] transition hover:-translate-y-0.5 hover:border-cyan-200/80 hover:shadow-[0_18px_30px_-20px_rgba(6,116,217,0.45)]"
                  >
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 via-blue-500 to-indigo-600 text-xs font-bold text-white shadow-[0_8px_18px_-10px_rgba(6,116,217,0.8)]">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-slate-700 transition group-hover:text-slate-900 sm:text-[15px]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-cyan-100 bg-linear-to-r from-cyan-50 to-blue-50 px-4 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700">Simulation Edge</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Engineered for realistic emergency drills with measurable performance feedback, so each practice cycle
                  directly improves confidence and clinical readiness.
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className={`${glassCard} relative overflow-hidden`}>
                <div className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-blue-300/20 blur-2xl" />
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">Learning Outcomes</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {outcomes.map((outcome, idx) => (
                    <div
                      key={outcome}
                      className="group rounded-2xl border border-slate-100 bg-white/90 px-4 py-3 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.6)] transition hover:-translate-y-0.5 hover:border-blue-200/80 hover:shadow-[0_18px_28px_-18px_rgba(2,132,199,0.45)]"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700">Outcome {idx + 1}</p>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-700 transition group-hover:text-slate-900">
                        {outcome}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${glassCard} relative overflow-hidden`}>
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-cyan-300/20 blur-2xl" />
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">Key Features</h3>
                <div className="mt-5 grid gap-3">
                  {featureList.map((feature) => (
                    <div
                      key={feature}
                      className="group flex items-start gap-3 rounded-2xl border border-slate-100 bg-white/90 px-4 py-3 shadow-[0_8px_22px_-18px_rgba(15,23,42,0.5)] transition hover:border-cyan-200/80 hover:shadow-[0_16px_26px_-18px_rgba(2,132,199,0.45)]"
                    >
                      <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 ring-1 ring-cyan-200">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path
                            fillRule="evenodd"
                            d="M16.704 5.29a1 1 0 010 1.414l-7.01 7.01a1 1 0 01-1.414 0l-3.01-3.01a1 1 0 011.414-1.414l2.303 2.303 6.303-6.303a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700 transition group-hover:text-slate-900 sm:text-[15px]">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] px-6 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-12">
          <div className="relative grid gap-3 rounded-4xl border border-white/70 bg-white/95 p-3 shadow-[0_32px_70px_-40px_rgba(2,132,199,0.65)] sm:grid-cols-2 lg:col-span-7">
            <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-cyan-300/25 blur-2xl" />
            <figure className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-100 shadow-[0_16px_30px_-20px_rgba(15,23,42,0.6)] sm:aspect-4/5">
              <img
                src={meeraFront}
                alt="MEERA simulator front angle"
                className="h-full w-full object-cover object-[58%_36%] transition duration-500 group-hover:scale-[1.02]"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-slate-900/60 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                Front Angle
              </figcaption>
            </figure>
            <figure className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-100 shadow-[0_16px_30px_-20px_rgba(15,23,42,0.6)] sm:aspect-4/5">
              <img
                src={meeraSide}
                alt="MEERA simulator reclined side angle"
                className="h-full w-full object-cover object-[56%_42%] transition duration-500 group-hover:scale-[1.02]"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-slate-900/60 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                Reclined Side
              </figcaption>
            </figure>
          </div>

          <div className={`${glassCard} relative overflow-hidden lg:col-span-5`}>
            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-300/20 blur-2xl" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-700">Deployment Ready</p>
            <h2 className={`${sectionTitle} mt-3`}>
              <span className="bg-linear-to-r from-[#00a6d6] via-[#0674d9] to-[#5b5bd6] bg-clip-text text-transparent">
                Ideal For
              </span>
            </h2>
            <div className="mt-6 grid gap-3 text-slate-700 sm:grid-cols-2">
              {["Hospitals & Skill Labs", "Simulation Training Centers", "Medical Colleges", "Nursing Colleges"].map((group) => (
                <div
                  key={group}
                  className="rounded-xl border border-slate-200 bg-white/85 px-4 py-3 font-medium shadow-[0_10px_22px_-18px_rgba(15,23,42,0.55)] transition hover:-translate-y-0.5 hover:border-cyan-200/80"
                >
                  {group}
                </div>
              ))}
            </div>
            <p className="mt-7 leading-relaxed text-slate-600">
              MEERA is designed for institutions that want safer, repeatable, measurable maternal emergency training in
              a controlled, risk-free environment.
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-8 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-linear-to-r from-[#0a6fd8] to-[#0057a0] px-8 py-3 text-sm font-semibold text-white shadow-[0_15px_35px_-18px_rgba(3,105,161,0.8)] transition hover:brightness-110"
            >
              Submit Enquiry
            </button>
          </div>
        </div>
      </section>

      {isModalOpen ? (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-3xl border border-white/20 bg-white p-6 shadow-2xl sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700">MEERA Enquiry</p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">Submit Your Enquiry</h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  pattern="[a-zA-Z][a-zA-Z\s'.-]*"
                  title="Name should contain letters only"
                  placeholder="Full name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-100"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email address"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-100"
                />
                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  minLength={10}
                  maxLength={10}
                  pattern="[0-9]{10}"
                  inputMode="numeric"
                  title="Enter valid 10-digit mobile number"
                  placeholder="10-digit contact number"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-100"
                />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  minLength={2}
                  pattern="[a-zA-Z][a-zA-Z\s'.-]*"
                  title="Location should contain letters only"
                  placeholder="City / location"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-100"
                />
              </div>

              <input
                type="text"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder="Hospital / institute (optional)"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-100"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                placeholder="Message (optional)"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-100"
              />

              {submitErr ? <p className="text-sm text-red-600">{submitErr}</p> : null}
              {submitMsg ? <p className="text-sm text-emerald-600">{submitMsg}</p> : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-linear-to-r from-[#0a6fd8] to-[#0057a0] px-8 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default MeeraSimulator;
