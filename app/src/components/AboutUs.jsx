import React from 'react';
import { useNavigate } from 'react-router-dom';
import aboutUs from "../assets/About-us/about-us.webp";
import aboutUsBackground from "../assets/About-us/background.png";
import aboutUsImage1 from "../assets/About-us/Image1.png";
import aboutUsImage2 from "../assets/About-us/Image2.png";
import aboutUsImage3 from "../assets/About-us/Image3.png";

// Import executive images
import executiveCEO from "../assets/ExecutiveImages/CEO.jpeg";
import executiveCTO from "../assets/ExecutiveImages/CTO.png";

// Import core team images
import coreSales from "../assets/Core Team/Sales Manager.jpeg";
import coreIT from "../assets/Core Team/it-manager-manu-kumar.webp";
import coreAI from "../assets/Core Team/Gen AI Engineer.png";
import coreArtist from "../assets/Core Team/Artist.jpeg";
import coreTeamPic from "../assets/Core Team/IMG_5148 2.jpg";
import coreProductManager from "../assets/Core Team/product-manager-ayush-srivastava.webp";
import coreDevops from "../assets/Core Team/devops-engineer-ritik.JPG";
import coreCadDesigner from "../assets/Core Team/cad-designer.webp";
import coreProductDesigner from "../assets/Core Team/product-designer-abdul.jpeg";
import coreSoftwareDeveloper from "../assets/Core Team/software-developer-asad-abbas.webp";
import coreAppliedAIEngineer from "../assets/Core Team/Ai_Applied_Engineer.jpg";
import coreAiProductEngineer from "../assets/Core Team/Ai_Product_Engineer.PNG";
import coreSoftwareDeveloper2 from "../assets/Core Team/SDE.jpg";
import coreUiUxDesigner from "../assets/Core Team/UI.jpeg";
import CADDesigner1 from "../assets/Core Team/Azamul.png";


// Import advisors images 
import advisorCardiac from "../assets/AdvisiorsImages/Cardiac Surgery.png";
import advisorFetal from "../assets/AdvisiorsImages/Fetal THerapy 2.png";
import advisorFinance from "../assets/AdvisiorsImages/Financial Strategy and Planning.jpeg";
import advisorRadiology from "../assets/AdvisiorsImages/Radiology.jpeg";
import advisorRadiology3 from "../assets/AdvisiorsImages/Radiology3.jpeg";
import advisorFetal2 from "../assets/AdvisiorsImages/Fetal Therapy.jpg";
import advisorAshokKhurana from "../assets/AdvisiorsImages/Ashok_Khurana.JPG";
import advisorReemaBhatt from "../assets/AdvisiorsImages/Dr_Reema_Bhatt.JPG";
import advisorChaitaliPrakash from "../assets/AdvisiorsImages/Dr_Chaitali_Prakash.JPG";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <div className="relative pt-24 pb-12 md:pt-28 md:pb-14 bg-gray-900 text-white overflow-hidden">
        {/* Background Image with Figma-Style Blue/Purple Tinted Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={aboutUsBackground}
            alt="About ONE Simulation Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d2e4e]/85 via-[#23245d]/85 to-[#421666]/85 backdrop-blur-[1px]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center px-4 py-1 rounded-full border border-white/40 bg-white/10 backdrop-blur-md text-xs font-semibold tracking-widest text-white uppercase mb-6 shadow-sm">
              PIONEERING MEDICAL TRAINING
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 drop-shadow-md">
              About ONE Simulation
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-gray-100 leading-relaxed font-normal mb-8 max-w-2xl">
              We build high-fidelity surgical simulation hardware and smart virtual environments, empowering the next generation of healthcare professionals to master procedures without patient risk.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => navigate('/product-list')}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#a855f7] hover:from-[#4f46e5] hover:to-[#9333ea] text-white font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Explore Products
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.location.pathname === '/') {
                    const el = document.getElementById('strategic-partners');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    navigate('/');
                    setTimeout(() => {
                      const el = document.getElementById('strategic-partners');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                  }
                }}
                className="w-full sm:w-auto px-7 py-3 rounded-xl border border-white/70 bg-white/5 hover:bg-white/15 text-white font-medium backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Our Partnerships
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Who We Are / About Us Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Column: Pill Badge, Title, & Paragraphs */}
            <div className="lg:col-span-6 flex flex-col items-start">
              {/* WHO WE ARE Pill Badge */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-400/80 bg-blue-50/50 text-blue-600 text-xs font-semibold tracking-wider uppercase mb-6">
                WHO WE ARE
              </div>

              {/* Section Heading */}
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 tracking-tight">
                About Us
              </h2>

              {/* 3 Paragraphs Copy */}
              <div className="space-y-6 text-gray-600 text-base md:text-lg leading-relaxed font-normal">
                <p>
                  We are a start-up focusing to create a healthcare ecosystem, where our simulators contribute not only to the competence but also to the compassion and dedication of those entrusted with patient wellbeing. We take pride in crafting immersive learning experiences that bridges the gap between theory and practice.
                </p>
                <p>
                  We set out to create immersive learning experiences that would bridge this gap, allowing healthcare professionals to develop essential skills in a safe, controlled environment before working with actual patients. Today, we're proud to be at the forefront of medical simulation technology, providing cutting-edge solutions to institutions across India and beyond.
                </p>
                <p>
                  Our journey is driven by a commitment to excellence and innovation, constantly pushing the boundaries of what's possible in healthcare education.
                </p>
              </div>
            </div>

            {/* Right Column: 3-Image Composite Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Left Tall Image (Image1.png) */}
              <div className="h-[280px] sm:h-[420px] lg:h-[520px]">
                <img
                  src={aboutUsImage1}
                  alt="ONE Simulation CT Skill Lab"
                  className="w-full h-full object-cover rounded-2xl md:rounded-3xl shadow-sm"
                />
              </div>

              {/* Right Stacked Column (Image2.png top, Image3.png bottom) */}
              <div className="flex flex-col gap-4 h-[280px] sm:h-[420px] lg:h-[520px]">
                <div className="flex-1 h-1/2 overflow-hidden">
                  <img
                    src={aboutUsImage2}
                    alt="ONE Simulation Team Presentation"
                    className="w-full h-full object-cover rounded-2xl md:rounded-3xl shadow-sm"
                  />
                </div>
                <div className="flex-1 h-1/2 overflow-hidden">
                  <img
                    src={aboutUsImage3}
                    alt="ONE Simulation Models Showcase"
                    className="w-full h-full object-cover rounded-2xl md:rounded-3xl shadow-sm"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Our Mission & Vision Section */}
      <div className="py-20 bg-[#f4f7fb]">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Our Mission & Vision
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Card 1: Our Mission */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-slate-100/80 flex flex-col justify-between transition-all duration-300 hover:shadow-md">
              <div>
                {/* Header row with Icon & Number Watermark */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-blue-50/80 flex items-center justify-center text-blue-600">
                    {/* Bullseye / Target Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <circle cx="12" cy="12" r="9" strokeWidth="2" />
                      <circle cx="12" cy="12" r="5" strokeWidth="2" />
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                  <span className="text-4xl md:text-5xl font-black text-indigo-100 tracking-wider select-none">
                    01
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-2xl font-bold text-[#0f172a] mb-4">
                  Our Mission
                </h3>

                {/* Card Content */}
                <p className="text-gray-500 text-base md:text-lg leading-relaxed font-normal">
                  To provide global simulation excellence that is Accessible, Affordable, and Astounding quality.
                </p>
              </div>
            </div>

            {/* Card 2: Our Vision */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-slate-100/80 flex flex-col justify-between transition-all duration-300 hover:shadow-md">
              <div>
                {/* Header row with Icon & Number Watermark */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-purple-50/80 flex items-center justify-center text-purple-600">
                    {/* Eye / Vision Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <span className="text-4xl md:text-5xl font-black text-purple-100 tracking-wider select-none">
                    02
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-2xl font-bold text-[#0f172a] mb-4">
                  Our Vision
                </h3>

                {/* Card Content */}
                <p className="text-gray-500 text-base md:text-lg leading-relaxed font-normal">
                  Bringing realistic simulators to every hospital and health professional's training facility worldwide.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Our Core Values Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          {/* Section Header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] tracking-tight mb-3">
              Our Core Values
            </h2>
            <div className="w-12 h-1 bg-[#2563eb] rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600 text-base md:text-lg">
              Our foundation is built on{" "}
              <span className="text-[#2563eb] font-extrabold tracking-wider text-xl md:text-2xl">
                TRUST
              </span>
            </p>
          </div>

          {/* Core Values Cards List */}
          <div className="space-y-4">

            {/* T - Technology Driven */}
            <div className="flex flex-col sm:flex-row items-stretch bg-[#f0f6ff] hover:bg-[#e6f0ff] rounded-2xl overflow-hidden border border-blue-100/80 shadow-sm transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5">
              <div className="bg-[#1d6bf3] text-white p-5 sm:w-24 md:w-28 flex items-center justify-center flex-shrink-0">
                <span className="text-3xl md:text-4xl font-extrabold tracking-tight">T</span>
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#0f172a] mb-1.5">
                  Technology Driven
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed font-normal">
                  We leverage cutting-edge technologies to create immersive medical simulations that push the boundaries of what's possible in healthcare education.
                </p>
              </div>
            </div>

            {/* R - Realism Centered */}
            <div className="flex flex-col sm:flex-row items-stretch bg-[#f0f6ff] hover:bg-[#e6f0ff] rounded-2xl overflow-hidden border border-blue-100/80 shadow-sm transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5">
              <div className="bg-[#1d6bf3] text-white p-5 sm:w-24 md:w-28 flex items-center justify-center flex-shrink-0">
                <span className="text-3xl md:text-4xl font-extrabold tracking-tight">R</span>
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#0f172a] mb-1.5">
                  Realism Centered
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed font-normal">
                  We create simulations that accurately reflect real-world medical scenarios, providing healthcare professionals with authentic experiences that translate to improved care.
                </p>
              </div>
            </div>

            {/* U - User Focused */}
            <div className="flex flex-col sm:flex-row items-stretch bg-[#f0f6ff] hover:bg-[#e6f0ff] rounded-2xl overflow-hidden border border-blue-100/80 shadow-sm transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5">
              <div className="bg-[#1d6bf3] text-white p-5 sm:w-24 md:w-28 flex items-center justify-center flex-shrink-0">
                <span className="text-3xl md:text-4xl font-extrabold tracking-tight">U</span>
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#0f172a] mb-1.5">
                  User Focused
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed font-normal">
                  We design with the user in mind, creating intuitive simulation experiences that adapt to individual learning styles and provide meaningful feedback.
                </p>
              </div>
            </div>

            {/* S - Speed & Precision */}
            <div className="flex flex-col sm:flex-row items-stretch bg-[#f0f6ff] hover:bg-[#e6f0ff] rounded-2xl overflow-hidden border border-blue-100/80 shadow-sm transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5">
              <div className="bg-[#1d6bf3] text-white p-5 sm:w-24 md:w-28 flex items-center justify-center flex-shrink-0">
                <span className="text-3xl md:text-4xl font-extrabold tracking-tight">S</span>
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#0f172a] mb-1.5">
                  Speed & Precision
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed font-normal">
                  We develop simulations that help professionals build the quick thinking and precise technical skills required in critical medical situations.
                </p>
              </div>
            </div>

            {/* T - Transformative */}
            <div className="flex flex-col sm:flex-row items-stretch bg-[#f0f6ff] hover:bg-[#e6f0ff] rounded-2xl overflow-hidden border border-blue-100/80 shadow-sm transition-all duration-300 hover:shadow-md transform hover:-translate-y-0.5">
              <div className="bg-[#1d6bf3] text-white p-5 sm:w-24 md:w-28 flex items-center justify-center flex-shrink-0">
                <span className="text-3xl md:text-4xl font-extrabold tracking-tight">T</span>
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#0f172a] mb-1.5">
                  Transformative
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed font-normal">
                  We aim to fundamentally transform healthcare education and patient outcomes through innovative solutions that enable paradigm shifts in medical practice.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>


      {/* Our Team Section */}
      <div className="pb-12 bg-gray-50">
        {/* Full-width Banner: The Driving Force Behind ONE Simulation */}
        <div className="w-full bg-gradient-to-r from-[#4b70f5] via-[#7b4de8] to-[#a344ca] py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-12 text-center text-white mb-10 sm:mb-12 shadow-md">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight mb-3">
              The Driving Force Behind ONE Simulation
            </h2>
            <p className="text-white/90 text-xs sm:text-sm md:text-base leading-relaxed font-normal max-w-3xl mx-auto">
              Aligning decades of surgical expertise, advanced mechanical engineering, and digital twin technology to cultivate surgical competence globally.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          {/* ONE Executive Team Sub-Section */}
          <div>
            {/* Top Pill Badge & Title */}
            <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-400/80 bg-blue-50/80 text-blue-600 text-xs font-semibold tracking-wider uppercase mb-4">
                LEADERSHIP FORCE
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                ONE Executive Team
              </h3>
            </div>

            {/* Executive Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">

              {/* Executive Member 1: Ankur Srivastava */}
              <div className="p-[1px] rounded-2xl bg-gradient-to-r from-[#01c2cc] via-[#6366f1] to-[#a855f7] shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5">
                <div className="bg-white rounded-[15px] p-5 sm:p-7 h-full flex flex-row items-center gap-4 sm:gap-6">
                  <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
                    <img
                      src={executiveCEO}
                      alt="Ankur Srivastava"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center min-w-0 flex-1">
                    <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0f172a] tracking-tight sm:whitespace-nowrap truncate">
                      Ankur Srivastava
                    </h4>
                    <p className="text-blue-600 font-semibold text-sm sm:text-base lg:text-lg mb-1.5">
                      CEO
                    </p>
                    <div>
                      <a
                        href="https://www.linkedin.com/in/ankursrivastavaai/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-100 text-slate-500 hover:bg-blue-600 hover:text-white transition-colors duration-300 shadow-xs"
                        aria-label="Ankur Srivastava LinkedIn Profile"
                      >
                        <svg className="w-4 h-4 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Executive Member 2: Khushboo Srivastava */}
              <div className="p-[1px] rounded-2xl bg-gradient-to-r from-[#01c2cc] via-[#6366f1] to-[#a855f7] shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5">
                <div className="bg-white rounded-[15px] p-5 sm:p-7 h-full flex flex-row items-center gap-4 sm:gap-6">
                  <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
                    <img
                      src={executiveCTO}
                      alt="Khushboo Srivastava"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center min-w-0 flex-1">
                    <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0f172a] tracking-tight sm:whitespace-nowrap truncate">
                      Khushboo Srivastava
                    </h4>
                    <p className="text-blue-600 font-semibold text-sm sm:text-base lg:text-lg mb-1.5">
                      CTO
                    </p>
                    <div>
                      <a
                        href="https://www.linkedin.com/in/khushboo-srivastava-59753314/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-100 text-slate-500 hover:bg-blue-600 hover:text-white transition-colors duration-300 shadow-xs"
                        aria-label="Khushboo Srivastava LinkedIn Profile"
                      >
                        <svg className="w-4 h-4 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Our Advisors Section */}
      <div className="py-20 bg-[#f4f7fb]">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight mb-4">
              Our Advisors
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Our technology is continuously peer-reviewed and tested by world-class clinicians representing major educational networks.
            </p>
          </div>

          {/* Advisors Grid - 4 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">

            {/* Advisor 1: Dr. Ashok Khurana */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorAshokKhurana}
                  alt="Dr. Ashok Khurana"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Dr. Ashok Khurana
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Radiologist
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Specialist in diagnostic radiology and medical imaging
              </p>
            </div>

            {/* Advisor 2: Dr. Vivek Krishnan */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorFetal2}
                  alt="Dr. Vivek Krishnan"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Dr. Vivek Krishnan
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Fetal Therapy
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Expert in fetal interventions and maternal-fetal medicine
              </p>
            </div>

            {/* Advisor 3: Dr. Khurshid Alam */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorRadiology}
                  alt="Dr. Khurshid Alam"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Dr. Khurshid Alam
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Radiology
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Expert in diagnostic imaging and radiological procedures
              </p>
            </div>

            {/* Advisor 4: Sourish */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorFinance}
                  alt="Sourish"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Sourish
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Financial strategy & Planning
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Expert in financial planning and strategic investments
              </p>
            </div>

            {/* Advisor 5: Dr. Girish Patel */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorFetal}
                  alt="Dr. Girish Patel"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Dr. Girish Patel
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Fetal Therapy
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Specialist in prenatal interventions and fetal medicine
              </p>
            </div>

            {/* Advisor 6: Dr Dhruva Rajgopal */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorRadiology3}
                  alt="Dr Dhruva Rajgopal"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Dr Dhruva Rajgopal
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Radiology
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Specialist in advanced radiological imaging techniques
              </p>
            </div>

            {/* Advisor 7: Dr. Reema Bhatt */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorReemaBhatt}
                  alt="Dr. Reema Bhatt"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Dr. Reema Bhatt
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Fetal Medicine & Obs/Gynae
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Expert in fetal medicine and obstetrics & gynecology
              </p>
            </div>

            {/* Advisor 8: Dr. Chaitali Parekh */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={advisorChaitaliPrakash}
                  alt="Dr. Chaitali Parekh"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Dr. Chaitali Parekh
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Musculoskeletal Intervention Radiologist
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Specialist in MSK interventions and image-guided procedures
              </p>
            </div>

          </div>
        </div>
      </div>


      {/* Core Team Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight mb-4">
              Core Team
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Dedicated engineers, developers, and designers driving innovation at ONE|Simulation.
            </p>
          </div>

          {/* Core Team Grid - 4 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">

            {/* Member 1: Manu Kumar */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreIT}
                  alt="Manu Kumar"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Manu Kumar
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                IT Manager
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Manages IT infrastructure and technical operations
              </p>
            </div>

            {/* Member 2: Namita Sarin */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreSales}
                  alt="Namita Sarin"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Namita Sarin
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Sales Manager
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Leads sales strategy and client relationships
              </p>
            </div>

            {/* Member 3: Ritik */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreDevops}
                  alt="Ritik"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Ritik
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                DevOps Engineer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Manages deployment pipelines and infrastructure
              </p>
            </div>

            {/* Member 4: Akash */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreCadDesigner}
                  alt="Akash"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Akash
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                CAD Designer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Creates 3D models and technical designs
              </p>
            </div>

            {/* Member 5: Syed Sharique Shakeel */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreTeamPic}
                  alt="Syed Sharique Shakeel"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Syed Sharique Shakeel
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Software Developer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Builds scalable software solutions and applications
              </p>
            </div>

            {/* Member 6: Asad Abbas */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreSoftwareDeveloper}
                  alt="Asad Abbas"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Asad Abbas
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Software Developer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Develops web applications and backend systems
              </p>
            </div>

            {/* Member 7: Md Farhan Naushad */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreAppliedAIEngineer}
                  alt="Md Farhan Naushad"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Md Farhan Naushad
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Medical Imaging AI Engineer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Building AI Powered healthcare solutions
              </p>
            </div>

            {/* Member 8: Mohammad Ubaida */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreAiProductEngineer}
                  alt="Mohammad Ubaida"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Mohammad Ubaida
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                AI Product Engineer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                AI Product Engineer with systems and backend engineering background
              </p>
            </div>

            {/* Member 9: Rishabh Upadhyay */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreSoftwareDeveloper2}
                  alt="Rishabh Upadhyay"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Rishabh Upadhyay
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                Software Engineer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Building scalable software solutions through innovation and problem-solving
              </p>
            </div>

            {/* Member 10: Priyanshu Bharti */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={coreUiUxDesigner}
                  alt="Priyanshu Bharti"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Priyanshu Bharti
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                UI/UX Designer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                Creating meaningful user experiences through thoughtful design and innovation
              </p>
            </div>

            {/* Member 11: Azamul Ansari */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105">
                <img
                  src={CADDesigner1}
                  alt="Azamul Ansari"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-1 tracking-tight">
                Azamul Ansari
              </h3>
              <p className="text-blue-500 text-xs sm:text-sm font-semibold mb-2">
                CAD Design Engineer
              </p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                CAD Design Engineer with background in mechanical design and product development
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
