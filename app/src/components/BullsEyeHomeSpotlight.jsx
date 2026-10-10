import React from "react";
import { Link } from "react-router-dom";
import bullsEyeFrontImage from "../assets/BullsEye/FrontImage-1.webp";

const BullsEyeHomeSpotlight = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-linear-to-b from-stone-100 via-white to-slate-50 text-slate-900"
      aria-labelledby="bulls-eye-spotlight-heading"
    >
      {/* Clear break from dark hero — brand accent bar + soft lift */}
      <div
        className="h-1 w-full bg-linear-to-r from-[#01c2cc] via-[#4a9ae8] to-[#7a2de7]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-[#01c2cc]/[0.07] blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#7a2de7]/[0.06] blur-3xl" />
        <div
          className="absolute right-[12%] top-[18%] h-[min(55vw,380px)] w-[min(55vw,380px)] rounded-full border border-slate-200/80"
          aria-hidden
        />
        <div
          className="absolute right-[18%] top-[26%] h-[min(38vw,260px)] w-[min(38vw,260px)] rounded-full border border-slate-300/50"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto max-w-screen-xl px-4 pt-16 md:pt-20 lg:pt-24 pb-8 md:pb-10 lg:pb-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 lg:pr-4">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0a6b71] shadow-sm backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#01c2cc]" />
              Featured simulator
            </div>

            <h2
              id="bulls-eye-spotlight-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              Bull&apos;s Eye
              <span className="mt-1 block bg-linear-to-r from-[#008a92] via-[#01c2cc] to-[#6b3dd4] bg-clip-text text-transparent">
                Precision needling practice
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
              Whether you&apos;re a trainee learning needling techniques or an
              educator training the next generation —{" "}
              <span className="font-semibold text-slate-900">Bull&apos;s Eye</span>{" "}
              helps you target success with precision.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-slate-600 md:text-base">
              {[
                "Realistic anatomy and tactile feedback for confident needle placement",
                "Built for OB/GYN, fetal medicine, and procedural skills labs",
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
                to="/bull-eye-order"
                className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-[#01c2cc] to-[#7a2de7] px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-slate-400/25 transition hover:from-[#00b1ba] hover:to-[#6a22dd] hover:shadow-xl"
              >
                Order Bull&apos;s Eye
              </Link>
              <Link
                to="/portfolio/bulls-eye"
                className="inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-8 py-3.5 text-center text-base font-semibold text-slate-800 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
              >
                Explore the product
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rounded-3xl bg-linear-to-br from-[#01c2cc]/15 via-transparent to-[#7a2de7]/12 blur-2xl md:-inset-5" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_24px_60px_rgba(15,23,42,0.12),0_0_1px_rgba(15,23,42,0.08)] md:p-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200/80">
                  <img
                    src={bullsEyeFrontImage}
                    alt="Bull's Eye Simulator — precision needling trainer"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
                  Train with intent. Order in minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BullsEyeHomeSpotlight;
