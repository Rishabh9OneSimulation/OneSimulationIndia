import React from "react";
import { Link } from "react-router-dom";
import mriHero from "../assets/MRI_Simulator/myra-hero-1.png";

/**
 * Home spotlight — intentionally different from BullsEyeHomeSpotlight:
 * dark band, image-first column, tag chips instead of bullet list, no white photo frame.
 */
const MRIHomeSpotlight = () => {
  return (
    <section
      className="relative isolate w-full overflow-hidden bg-slate-950 text-white"
      aria-labelledby="mri-spotlight-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-fuchsia-600/25 blur-[100px]" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[90px]" aria-hidden />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-400/50 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 md:py-18 lg:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 lg:gap-x-16">
          {/* Image first = left on desktop — opposite of Bulls Eye text-first */}
          <div className="relative order-2 mx-auto w-full max-w-[460px] lg:order-1 lg:max-w-[520px]">
            <div className="absolute -inset-1 rounded-2xl bg-linear-to-br from-cyan-400/30 via-fuchsia-500/20 to-violet-600/30 opacity-80 blur-md lg:-inset-2" aria-hidden />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40 ring-1 ring-white/5">
              <img
                src={mriHero}
                alt="MYRAsim MRI simulator — clinical training environment"
                className="aspect-4/5 w-full object-cover object-center md:aspect-4/5 lg:aspect-4/5"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/40 to-transparent px-5 pb-5 pt-16">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.35em] text-cyan-300/90">
                  MYRAsim™ · Simulation lab
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 space-y-6 lg:order-2 lg:pl-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-cyan-200">
                New
              </span>
              <span className="text-sm font-medium text-slate-400">MRI simulator series</span>
            </div>

            <h2
              id="mri-spotlight-heading"
              className="text-3xl font-bold leading-[1.15] tracking-tight md:text-4xl lg:text-[2.35rem]"
            >
              <span className="text-white">MYRAsim™</span>
              <span className="mt-2 block text-lg font-normal leading-snug text-slate-300 md:text-xl">
                Indigenous MRI learning — protocols, sequences & safety —{" "}
                <span className="font-semibold text-white">without burning magnet time.</span>
              </span>
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-slate-400 md:text-[1.05rem]">
              Built for radiology programs that want repeatable drills, vendor-neutral console muscle memory,
              and LMS-ready tracking — all in a risk-free lab.
            </p>

            <div className="flex flex-wrap gap-2 md:gap-2.5">
              {["LMS + performance", "Slice & artifact labs", "Train off-hours"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm md:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/portfolio/mri-simulator"
                className="inline-flex items-center justify-center rounded-lg border-2 border-cyan-400/80 bg-cyan-400/10 px-7 py-3 text-center text-base font-semibold text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-400/20"
              >
                Explore MYRAsim
              </Link>
              <Link
                to="/book-a-demo?product=MYRAsim%20MRI%20Simulator"
                className="inline-flex items-center justify-center rounded-lg px-7 py-3 text-center text-base font-semibold text-white/90 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white/60"
              >
                Submit Enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MRIHomeSpotlight;
