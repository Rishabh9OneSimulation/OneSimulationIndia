import React from "react";
import { useNavigate, Link } from 'react-router-dom';
import bullsEyeImage from "../assets/BullsEye/accurateanatomy__1_-removebg-preview (1).webp";
import bullsEyeFrontImage from "../assets/BullsEye/FrontImage-1.webp";

const BullsEye = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-18 pb-12">
      {/* Hero Section */}
      <div className="relative bg-[#031885] text-white py-10 lg:py-16 overflow-hidden">
        {/* Background Gradients & Shapes */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#031d9b]"></div>

        {/* Large sweeping curve on left */}
        <div className="absolute -top-[30%] -left-[30%] w-[90%] lg:w-[65%] h-[160%] bg-gradient-to-br from-[#1a51f5] to-[#0e36ce] rounded-[50%] shadow-[10px_0_30px_rgba(0,0,0,0.1)] pointer-events-none"></div>

        {/* Darker curve at the bottom left */}
        <div className="absolute -bottom-[50%] -left-[20%] w-[70%] lg:w-[50%] h-[80%] bg-[#061d9a] rounded-[50%] pointer-events-none shadow-[inset_-10px_10px_30px_rgba(0,0,0,0.1)]"></div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Top Left Outline Circle */}
          <div className="absolute top-[5%] left-[5%] w-32 h-32 lg:w-48 lg:h-48 border-[1.5px] border-white/20 rounded-full"></div>

          {/* Dotted Grid (Top Right) */}
          <div className="absolute top-[15%] right-[8%] grid grid-cols-4 gap-3 opacity-80">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_4px_rgba(255,255,255,0.6)]"></div>
            ))}
          </div>

          {/* Diamond (Bottom Left) */}
          <div className="absolute bottom-[15%] left-[10%] w-8 h-8 border-[1.5px] border-white/30 transform rotate-45"></div>

          {/* Partial Circle (Bottom Right) */}
          <div className="absolute -bottom-[20%] -right-[5%] w-64 h-64 border-[1.5px] border-white/10 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="w-full lg:w-7/12 text-white lg:pr-8 shrink-0 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-wide drop-shadow-md font-sans text-white uppercase leading-tight">
              BULL’S EYE
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white font-medium mb-4 sm:mb-6 drop-shadow-sm">
              Precision in every shot
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-white/90 mb-6 sm:mb-8 leading-relaxed font-light max-w-xl mx-auto lg:mx-0">
              Designed for realistic training and enhanced needle control, Build confidence, Improve accuracy, Achieve excellence.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 mb-6 sm:mb-8">
              <Link
                to="/book-a-demo"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#8344ff] to-[#6821ed] hover:from-[#7232ec] hover:to-[#5710d8] rounded-xl shadow-lg hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                Submit Enquiry
              </Link>
              <Link
                to="/download-brochure?productId=1&productName=Bull%27s%20Eye%20Simulator"
                className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-white/10 hover:bg-white hover:text-[#031885] border-2 border-white/80 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 backdrop-blur-sm transition-all duration-300"
              >
                <svg className="w-5 h-5 mr-2 text-white group-hover:text-[#031885] transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Brochure
              </Link>
            </div>
          </div>

          {/* Right Image with 3D Pedestal */}
          <div className="w-full lg:w-5/12 flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative w-full max-w-[400px] flex flex-col items-center pb-8 lg:pb-12">
              {/* 3D Pedestal */}
              <div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[120%] max-w-[480px] aspect-[10/3] rounded-[50%] z-0"
                style={{
                  backgroundColor: '#1b4cf5',
                  boxShadow: '0 24px 0 #0f33ab, 0 40px 50px rgba(0,0,0,0.6)',
                  border: '1px solid #4d76ff'
                }}
              ></div>
              {/* Image */}
              <img
                src={bullsEyeImage}
                alt="Bull's Eye Simulator"
                className="relative z-10 w-full max-w-[280px] sm:max-w-[340px] lg:max-h-[220px] h-auto object-contain translate-y-2 sm:translate-y-4 lg:translate-y-6 scale-110 hover:scale-[1.15] transition-transform duration-500"
                style={{ filter: 'drop-shadow(0 20px 20px rgba(0,0,0,0.6)) drop-shadow(0 0 35px rgba(255,255,255,0.3))' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="bg-white pt-16 pb-10 lg:pt-20 lg:pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div>
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                WHY — The Need for Precision in Medical Training
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                Invasive medical procedures — especially in fetal medicine and gynecology — demand
                exceptional skill, confidence, and accuracy. Yet, most trainees struggle with:
              </p>

              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Limited real-patient exposure
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Lack of confidence in performing under ultrasound guidance
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Difficulty mastering hand-eye coordination
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Unrealistic simulator making it difficult to replicate real life scenario
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  High Cost of Existing Simulators limiting Hands on exposure
                </li>
              </ul>

              <p className="text-sm text-gray-700 leading-relaxed">
                These challenges create a critical gap between theoretical knowledge and clinical performance.
              </p>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <div className="relative">
                <img
                  src={bullsEyeFrontImage}
                  alt="Medical Training with Ultrasound"
                  className="w-4/5 h-auto rounded-xl shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Card Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Card - What */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                What - The Bull's Eye Simulator
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                Bull's Eye is a high-fidelity, ultrasound-compatible training tool designed to
                simulate real-world invasive procedures in a completely safe, controlled
                environment.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                With accurate anatomical modeling and haptic feel, so trainees can practice
                needle targeting and lesion identification over and over.
              </p>
            </div>

            {/* Right Card - For Whom */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                FOR WHOM — Designed for Future-Ready Healthcare Professionals
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Radiologists and Sonologists
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Fetal Medicine and OB-GYN Specialists
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Medical Colleges & Teaching Institutions
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Simulation Labs and Training Centres
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Residents, Fellows, and PG Students in Diagnostic Imaging
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Quote Section */}
      <div className="py-12 bg-gradient-to-br from-[#01c2cc] to-[#7a2de7]  text-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-lg lg:text-xl font-semibold leading-relaxed">
              "Whether you're a trainee learning needling techniques or an educator
              training the next generation — Bull's Eye helps you target success with
              precision."
            </h2>
          </div>
        </div>
      </div>

      {/* Key Benefits and Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="order-2 lg:order-1">
              <img
                src={bullsEyeFrontImage}
                alt="Medical Professional Training"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            {/* Right Content */}
            <div className="order-1 lg:order-2 space-y-8">
              {/* Key Benefits */}
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                  KEY BENEFITS
                </h2>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Realistic anatomical structure for accurate practice
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Safe, controlled environment for repeated training
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Mastery of needle control & depth judgment
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Enhances ultrasound-guided targeting skills
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Eliminates patient risk while enabling error correction
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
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
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Real & simulated tumors visible in ultrasound imaging
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    10-12 simulated tumors at different depth
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Compatible with real ultrasound probes for live needling
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Provides haptic feedback to mimic real procedure feel
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 lg:pb-24 pt-12">
        <div className="bg-gradient-to-r from-[#60a5fa] to-[#1d4ed8] rounded-3xl p-8 lg:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Master Ultrasound-Guided Interventions
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Discover how the complete Bull's Eye simulator series bridges the gap between theory and hands-on clinical practice across multiple medical disciplines.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
            <button
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3 bg-[#1e40af] hover:bg-[#172554] text-white font-medium rounded shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              Contact Us
            </button>
            <button
              onClick={() => navigate('/book-a-demo')}
              className="w-full sm:w-auto px-8 py-3 bg-white text-[#1d4ed8] hover:bg-gray-50 font-medium rounded shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              Book Demo
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default BullsEye;
