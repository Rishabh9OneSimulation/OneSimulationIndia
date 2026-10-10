import React from "react";
import sutureImg1 from "../assets/SuturePadPage/supture-img1.webp";
import sutureImg2 from "../assets/SuturePadPage/supture-img2.webp";
import sutureImg3 from "../assets/SuturePadPage/supture-img3.webp";
import counsellingImg from "../assets/SuturePadPage/Patient-Counselling.webp";

const SuturePad = () => {
  return (
    <div className="min-h-screen pt-18 pb-12 bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 min-h-[500px] flex items-center">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          {/* Wave Pattern */}
          <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path 
              fill="rgba(255,255,255,0.1)" 
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,149.3C960,160,1056,160,1152,138.7C1248,117,1344,75,1392,53.3L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
          
          {/* Decorative Elements */}
          <div className="absolute top-20 right-20 w-4 h-4 bg-white opacity-30 rounded-full"></div>
          <div className="absolute top-32 right-32 w-6 h-6 bg-white opacity-20 rounded-full"></div>
          <div className="absolute top-40 right-48 w-8 h-8 bg-white opacity-10 rounded-full"></div>
          
          {/* Dots Pattern */}
          <div className="absolute bottom-20 right-16">
            <div className="grid grid-cols-6 gap-2">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="w-2 h-2 bg-white opacity-20 rounded-full"></div>
              ))}
            </div>
          </div>
          
          {/* Diagonal Lines */}
          <div className="absolute top-16 right-8">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className="w-16 h-0.5 bg-white opacity-30 mb-2 transform rotate-45"
                style={{ marginLeft: `${i * 4}px` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              SUTURE MIMIX
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 font-light">
              "Precision in Every Stich, Confidence in every Suture"
            </p>
          </div>

          {/* Right Content - Circular Images */}
          <div className="relative">
            {/* Large Circle - Bottom Right */}
            <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full border-4 border-white overflow-hidden">
              <img 
                src={sutureImg1}
                alt="Suture Practice"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Medium Circle - Top Center */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-48 rounded-full border-4 border-white overflow-hidden">
              <img 
                src={sutureImg2}
                alt="Medical Training"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Small Circle - Left */}
            <div className="absolute top-20 left-0 w-32 h-32 rounded-full border-4 border-white overflow-hidden">
              <img 
                src={sutureImg3}
                alt="Surgery Training"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Content */}
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 leading-tight">
                Transforming Homes, Defining Lifestyles
              </h2>
              
              {/* Feature 1 - Realistic Feel */}
              <div className="flex items-start space-x-5 mb-6">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-cyan-600">00</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-600 mb-3">
                    Realistic Feel
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    Mimics human tissue with layered, skin-like texture, giving you the closest experience to 
                    actual surgery.
                  </p>
                </div>
              </div>

              {/* Feature 2 - Durable & Reusable */}
              <div className="flex items-start space-x-5 mb-6">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-cyan-600">00</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-600 mb-3">
                    Durable & Reusable
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    Crafted from high-quality materials that can withstand multiple suturing sessions, saving you 
                    time and money.
                  </p>
                </div>
              </div>

              {/* Feature 3 - Enhanced Learning Experience */}
              <div className="flex items-start space-x-5">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-cyan-600">00</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-600 mb-3">
                    Enhanced Learning Experience
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    With realistic tactile feedback and ease of use, our suturing pad allows for a faster learning 
                    curve, helping you perfect your skills before performing on real patients.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-end">
              <div className="relative">
                <img 
                  src={sutureImg1}
                  alt="Suture Pad Training" 
                  className="w-full max-w-md h-auto object-cover rounded-3xl shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Advanced Training Technology Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
            Advanced Training Technology
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - Microwave Ablation Friendly */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="bg-gray-100 rounded-xl p-4 mb-6">
                <img 
                  src={sutureImg1}
                  alt="Biomedical Stapler"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center">
                Microwave Ablation Friendly
              </h3>
            </div>

            {/* Card 2 - Cautery Friendly */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="bg-gray-100 rounded-xl p-4 mb-6">
                <img 
                  src={sutureImg2}
                  alt="Microwave Ablation"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center">
                Cautery Friendly
              </h3>
            </div>

            {/* Card 3 - Biomedical Stapler Friendly */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="bg-gray-100 rounded-xl p-4 mb-6">
                <img 
                  src={sutureImg3}
                  alt="Cautery"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center">
                Biomedical Stapler Friendly
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
            Benefits of the Simulator
          </h2>
          
          <div className="space-y-6">
            {/* Benefit 1 - Reduces Patient Risk */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Reduces Patient Risk
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Practice in a simulated environment.
              </p>
            </div>

            {/* Benefit 2 - Enhances Procedural Accuracy */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Enhances Procedural Accuracy
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Confidence before real-life applications.
              </p>
            </div>

            {/* Benefit 3 - Supports Medical Education Programs */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Supports Medical Education Programs
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Hands-on Practical's.
              </p>
            </div>

            {/* Benefit 4 - Ideal for Student and Residency Training */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Ideal for Student and Residency Training
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Simulate real-life surgical scenarios with our suturing pad – the ideal tool for students and 
                residents to perfect their skills before stepping into the operating room.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Target Users Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="order-2 lg:order-1">
              <img
                src={counsellingImg}
                alt="Medical Professional"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            {/* Right Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12">
                Target Users
              </h2>

              <div className="space-y-8">
                {/* Target User 1 - Medical Students & Residents */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Medical Students & Residents
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Gain practical experience.
                    </p>
                  </div>
                </div>

                {/* Target User 2 - Nursing Student */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Nursing Student
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Enhance skills and confidence.
                    </p>
                  </div>
                </div>

                {/* Target User 3 - Healthcare Training Institutions */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Healthcare Training Institutions
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Improve training programs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default SuturePad;
