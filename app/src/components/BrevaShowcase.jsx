import React from "react";
import { Link } from "react-router-dom";
import brevaFrontImage from "../assets/Breva/Breva1.png";
import brevaHeroImage from "../assets/Breva/Breva2.png";

const BrevaShowcase = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Light Blue-Gray Gradient matching Figma */}
      <div className="relative bg-gradient-to-r from-[#eef5fc] via-[#f6f9fc] to-[#e6eef5] pt-24 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 z-10">
              <h1 className="text-6xl lg:text-7xl font-extrabold tracking-tight text-[#8b48ea]">
                B.R.E.V.A
              </h1>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight text-[#8b48ea]">
                Breast Radiology Education, Visualization & Assessment
              </h2>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  to="/book-a-demo"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#8344ff] to-[#6821ed] hover:from-[#7232ec] hover:to-[#5710d8] rounded-xl shadow-md hover:shadow-purple-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  Submit Enquiry
                </Link>
                <Link
                  to="/download-brochure?productId=9&productName=B.R.E.V.A"
                  className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#8344ff] bg-purple-50/80 border-2 border-[#8344ff] hover:bg-[#8344ff] hover:text-white rounded-xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2 text-[#8344ff] group-hover:text-white transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Brochure
                </Link>
              </div>
            </div>

            {/* Right Image - Breva2.png as requested */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
              <img
                src={brevaHeroImage}
                alt="B.R.E.V.A Simulator Hero"
                className="w-full max-w-lg lg:max-w-xl h-auto rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight">
                WHY — The Need for Better Breast Care Training
              </h2>
              <p className="text-base text-gray-700 leading-relaxed">
                Breast interventions require precision, confidence, and hands-on experience. However, many healthcare professionals face challenges in developing these skills due to limited access to realistic training opportunities.
              </p>
              
              <ul className="space-y-3 text-base text-gray-700">
                <li className="flex items-start">
                  <span className="w-2.5 h-2.5 bg-[#8b48ea] rounded-full mt-2 mr-3.5 flex-shrink-0"></span>
                  <span>Limited exposure to real clinical cases</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2.5 h-2.5 bg-[#8b48ea] rounded-full mt-2 mr-3.5 flex-shrink-0"></span>
                  <span>Difficulty identifying lesions under ultrasound guidance</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2.5 h-2.5 bg-[#8b48ea] rounded-full mt-2 mr-3.5 flex-shrink-0"></span>
                  <span>Lack of confidence during breast and axillary procedures</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2.5 h-2.5 bg-[#8b48ea] rounded-full mt-2 mr-3.5 flex-shrink-0"></span>
                  <span>Limited opportunities for repeated hands-on practice</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2.5 h-2.5 bg-[#8b48ea] rounded-full mt-2 mr-3.5 flex-shrink-0"></span>
                  <span>Risk associated with learning on real patients</span>
                </li>
              </ul>

              <p className="text-base text-gray-700 leading-relaxed pt-2">
                These challenges can impact procedural accuracy, clinical confidence, and patient outcomes.
              </p>
            </div>

            {/* Right Image - Breva1.png */}
            <div className="w-full flex justify-center lg:justify-end">
              <img
                src={brevaFrontImage}
                alt="B.R.E.V.A Simulator Needling Model"
                className="w-full max-w-lg h-[380px] lg:h-[420px] object-cover rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Two Card Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Card - What */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                What - The B.R.E.V.A Simulator
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                B.R.E.V.A is a high-fidelity, ultrasound-compatible training tool designed to 
                simulate real-world invasive procedures in a completely safe, controlled 
                environment.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                With accurate anatomical modeling and haptic feel, so trainees can practice 
                needle targeting and lesion identification over and over.
              </p>
            </div>

            {/* Right Card - For Whom */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                FOR WHOM — Designed for Future-Ready Healthcare Professionals
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Radiologists and Sonologists
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Breast Surgeons and OB-GYN Specialists
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Medical Colleges & Teaching Institutions
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Simulation Labs and Training Centres
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Residents, Fellows, and PG Students in Diagnostic Imaging
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Quote Section */}
      <div className="py-12 bg-gradient-to-br from-[#01c2cc] to-[#7a2de7] text-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-lg lg:text-xl font-semibold leading-relaxed">
              "Master real-time needling, axillary lymph node targeting, and ultrasound-guided biopsy procedures repeatedly with anatomical trust."
            </h2>
          </div>
        </div>
      </div>

      {/* Key Benefits and Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Key Benefits */}
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                  KEY BENEFITS
                </h2>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Realistic anatomical structure for accurate practice
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Safe, controlled environment for repeated training
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Mastery of needle control & depth judgment
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Enhances ultrasound-guided targeting skills
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Eliminates patient risk while enabling error correction
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Boosts confidence before real patient procedures
                  </li>
                </ul>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                  FEATURES
                </h2>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Real & simulated tumors visible in ultrasound imaging
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Multiple acoustic lesions with diverse depth options
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Compatible with real ultrasound probes for live needling
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-[#8b48ea] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Provides haptic feedback to mimic real procedure feel
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Image - Breva1.png as requested */}
            <div className="w-full flex justify-center lg:justify-end">
              <img
                src={brevaFrontImage}
                alt="B.R.E.V.A Simulator Needling Model"
                className="w-full max-w-lg h-[380px] lg:h-[420px] object-cover rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrevaShowcase;
