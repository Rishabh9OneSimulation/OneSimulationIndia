import React from "react";
import { Link } from "react-router-dom";

// MSK Images
import mskShoulder from "../assets/MSK_Intervention_Inject/MSK_Shoulder.jpeg";
import mskShoulder2 from "../assets/MSK_Intervention_Inject/MSK_Shoulder2.jpeg";
import elbow2 from "../assets/MSK_Intervention_Inject/elbow2.jpeg";
import wrist2 from "../assets/MSK_Intervention_Inject/wrist2.jpeg";

const MSKInterventionSimulator = () => {

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      {/* Hero Section */}
      <div className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-block bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-4 py-2 rounded-full text-sm font-semibold">
                MSK Inject Series
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                UPPER LIMB SIMULATOR
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#01c2cc] to-[#7a2de7]">Redefining MSK Injection Mastery</span>
              </h1>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  The MSK Inject Series – Upper Limb Simulator is a <strong>next-generation musculoskeletal ultrasound injection trainer</strong> designed to elevate competency in ultrasound-guided and landmark based procedures.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Engineered with <strong>high-fidelity biomaterials, anatomically accurate structures, and enhanced ultrasound visualization</strong>, it enables medical learners to master shoulder, elbow, wrist injections with confidence and precision.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  to="/book-a-demo"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#8344ff] to-[#6821ed] hover:from-[#7232ec] hover:to-[#5710d8] rounded-xl shadow-md hover:shadow-purple-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  Submit Enquiry
                </Link>
                <Link
                  to="/download-brochure?productId=8&productName=MSK%20Inject%20Series%20UPPER%20LIMB%20SIMULATOR"
                  className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#8344ff] bg-purple-50/80 border-2 border-[#8344ff] hover:bg-[#8344ff] hover:text-white rounded-xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2 text-[#8344ff] group-hover:text-white transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Brochure
                </Link>
              </div>

            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                <img 
                  src={mskShoulder2} 
                  alt="MSK Upper Limb Simulator" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Procedures Covered Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              PROCEDURES COVERED
            </h2>
            <p className="text-xl text-cyan-100">
              10+ Ultrasound Interventions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Shoulder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20">
              <div className="bg-white/5 p-4">
                <img 
                  src={mskShoulder} 
                  alt="Shoulder Simulator" 
                  className="w-full h-48 object-contain rounded-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">Shoulder</h3>
                <ul className="space-y-3 text-cyan-100">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>AC Joint Injection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Glenohumeral Joint Injection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Subacromial Bursa Injection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Biceps Tendon Sheath Injection</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Elbow */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20">
              <div className="bg-white/5 p-4">
                <img 
                  src={elbow2} 
                  alt="Elbow Simulator" 
                  className="w-full h-48 object-contain rounded-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">Elbow</h3>
                <ul className="space-y-3 text-cyan-100">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Elbow Intra-articular Injection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Lateral Epicondyle Injection (Tennis Elbow)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Wrist */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20">
              <div className="bg-white/5 p-4">
                <img 
                  src={wrist2} 
                  alt="Wrist Simulator" 
                  className="w-full h-48 object-contain rounded-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">Wrist</h3>
                <ul className="space-y-3 text-cyan-100">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Wrist Intra-articular Injection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Median Nerve Hydrodissection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>CMC Joint Injection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></div>
                    <span>De Quervain's Injection</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-center text-cyan-100 mt-8 text-lg">
            Each region features clearly defined sonographic landmarks, accurate bone contours, and injection-ready tissue planes.
          </p>
        </div>
      </div>

      {/* Key Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Realistic Ultrasound Imaging */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Realistic Ultrasound Imaging
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Nerves, tendons, tendon sheaths, bursal planes, and joint spaces appear with <strong>authentic echogenicity</strong> for in-plane and out-of-plane practice.
              </p>
            </div>

            {/* True-to-Life Needle Feel */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                True-to-Life Needle Feel
              </h3>
              <p className="text-gray-700 mb-4">
                Multi-layer biomaterial construction provides:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                  <span>Skin pop</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                  <span>Fascia resistance</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                  <span>Tendon sheath entry</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                  <span>Joint space confirmation</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                  <span>Smooth hydrodissecting</span>
                </li>
              </ul>
            </div>

            {/* Anatomically Accurate Upper Limb Model */}
            <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Anatomically Accurate Upper Limb Model
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Shoulder, elbow, wrist included in one <strong>durable, compact model</strong>. Perfect for comprehensive upper limb injection training.
              </p>
            </div>

            {/* Self-Healing, Long-Life Design */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Self-Healing, Long-Life Design
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Withstands <strong>hundreds of injections</strong> with minimal degradation, optimized for repeated workshop use.
              </p>
            </div>
          </div>

          {/* MSK Injection Manual */}
          <div className="mt-8 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Includes MSK Injection Manual
            </h3>
            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Comprehensive manual with <strong>recommended approaches, probe positioning, and safety tips</strong> for all procedures.
            </p>
          </div>
        </div>
      </div>

      {/* Who is this for Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Who is this for?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🏫", title: "Medical colleges & universities" },
              { icon: "🎓", title: "MSK ultrasound fellowship programs" },
              { icon: "🏥", title: "Pain management centers" },
              { icon: "🦴", title: "Orthopedic training institutes" },
              { icon: "⚽", title: "Physiotherapy & sports clinics" },
              { icon: "🔬", title: "Simulation & skill labs" },
              { icon: "📋", title: "Hands-on CME workshop organizers" },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow flex items-center gap-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-gray-800 font-medium">{item.title}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-700 mt-8 text-lg max-w-3xl mx-auto">
            This simulator is designed to <strong>strengthen procedural confidence</strong> while reducing training risks on real patients.
          </p>
        </div>
      </div>

      {/* Why Choose ONE Simulation Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose ONE SIMULATION?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Made in India</h3>
                <p className="text-gray-700">Advanced medical simulators designed and manufactured in India.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Biomechanically Optimized Materials</h3>
                <p className="text-gray-700">High-quality materials that replicate real tissue feel and response.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Rapid Support & Custom Design</h3>
                <p className="text-gray-700">Quick support and custom design options tailored to your needs.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted by Professionals</h3>
                <p className="text-gray-700">Trusted by doctors, hospitals, and skill labs across the country.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-purple-600 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Realistic. Repeatable. Reliable.
          </h2>
          <p className="text-xl text-white/90 leading-relaxed">
            Elevate your MSK injection training with the Upper Limb Simulator. Perfect for medical education, fellowship programs, and hands-on workshops.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MSKInterventionSimulator;
