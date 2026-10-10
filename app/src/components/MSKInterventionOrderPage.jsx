import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// MSK Images
import mskShoulder from "../assets/MSK_Intervention_Inject/MSK_Shoulder.jpeg"
import mskShoulder2 from "../assets/MSK_Intervention_Inject/MSK_Shoulder2.jpeg"
import elbow2 from "../assets/MSK_Intervention_Inject/elbow2.jpeg"
import wrist2 from "../assets/MSK_Intervention_Inject/wrist2.jpeg"

const MSKInterventionOrderPage = () => {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expandedSections, setExpandedSections] = useState({
    procedures: false,
    features: false,
    needleFeel: false,
    idealFor: false,
    whyChoose: false,
    warranty: false
  })

  // Product slides with actual images
  const slides = [
    {
      id: 1,
      image: mskShoulder,
      title: 'Shoulder'
    },
    {
      id: 2,
      image: mskShoulder2,
      title: 'Upper Limb Model'
    },
    {
      id: 3,
      image: elbow2,
      title: 'Elbow'
    },
    {
      id: 4,
      image: wrist2,
      title: 'Wrist'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="w-full mt-10 py-16 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Back Button */}
        <div className="mb-8">
          <button 
            onClick={() => {
              navigate('/')
              setTimeout(() => {
                const content0Section = document.querySelector('#content0-section')
                if (content0Section) {
                  content0Section.scrollIntoView({ behavior: 'smooth' })
                }
              }, 100)
            }}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors font-semibold"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Products
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Carousel */}
          <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">
            {/* Main Carousel */}
            <div className="bg-white rounded-lg overflow-hidden shadow-xl relative">
              <div className="relative">
                <img 
                  src={slides[currentSlide].image} 
                  alt={slides[currentSlide].title}
                  className="w-full h-72 object-contain"
                />
                
                {/* Navigation Arrows */}
                <button 
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                  </svg>
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        currentSlide === index ? 'bg-purple-600' : 'bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="grid grid-cols-4 gap-3">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-all ${
                    currentSlide === index 
                      ? 'border-purple-500' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={slide.image} 
                    alt={slide.title}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div className="space-y-8 min-h-screen">
            {/* Product Title */}
            <div>
              <div className="inline-block bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-3 py-1 rounded-full text-sm font-semibold mb-3">
                MSK Inject Series
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                Upper Limb Simulator
              </h1>
              <p className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] font-bold">
                Redefining MSK Injection Mastery
              </p>
            </div>

            {/* Product Description */}
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-gray-700">
                The MSK Inject Series – Upper Limb Simulator is a <strong>next-generation musculoskeletal ultrasound injection trainer</strong> designed to elevate competency in ultrasound-guided and landmark based procedures.
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Engineered with <strong>high-fidelity biomaterials, anatomically accurate structures, and enhanced ultrasound visualization</strong>, it enables medical learners to master shoulder, elbow, wrist injections with confidence and precision.
              </p>
            </div>

            {/* Order & Brochure Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/msk-intervention-checkout')}
                className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
              >
                Order Now
              </button>
              <button 
                onClick={() => navigate('/download-brochure?productId=8&productName=MSK%20Inject%20Series%20UPPER%20LIMB%20SIMULATOR')}
                className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-300 text-lg"
              >
                Download Brochure
              </button>
            </div>

            {/* Collapsible Sections */}
            <div className="space-y-4">
              {/* Procedures Covered */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, procedures: !prev.procedures}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Procedures Covered (10+ Ultrasound Interventions)
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.procedures ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.procedures && (
                  <div className="px-4 pb-4 space-y-4 text-gray-700">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">🦴 Shoulder</h4>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>AC Joint Injection</li>
                        <li>Glenohumeral Joint Injection</li>
                        <li>Subacromial Bursa Injection</li>
                        <li>Biceps Tendon Sheath Injection</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">💪 Elbow</h4>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Elbow Intra-articular Injection</li>
                        <li>Lateral Epicondyle Injection (Tennis Elbow)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">✋ Wrist</h4>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Wrist Intra-articular Injection</li>
                        <li>Median Nerve Hydrodissection</li>
                        <li>CMC Joint Injection</li>
                        <li>De Quervain's Injection</li>
                      </ul>
                    </div>
                    <p className="text-sm text-gray-600 italic mt-3">
                      Each region features clearly defined sonographic landmarks, accurate bone contours, and injection-ready tissue planes.
                    </p>
                  </div>
                )}
              </div>

              {/* Key Features */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, features: !prev.features}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Key Features
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.features ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.features && (
                  <div className="px-4 pb-4 space-y-4 text-gray-700">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Realistic Ultrasound Imaging</h4>
                      <p>Nerves, tendons, tendon sheaths, bursal planes, and joint spaces appear with authentic echogenicity for in-plane and out-of-plane practice.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Anatomically Accurate Upper Limb Model</h4>
                      <p>Shoulder, elbow, wrist included in one durable, compact model.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Self-Healing, Long-Life Design</h4>
                      <p>Withstands hundreds of injections with minimal degradation, optimized for repeated workshop use.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Includes MSK Injection Manual</h4>
                      <p>Comprehensive manual with recommended approaches, probe positioning, and safety tips.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* True-to-Life Needle Feel */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, needleFeel: !prev.needleFeel}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    True-to-Life Needle Feel
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.needleFeel ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.needleFeel && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <p>Multi-layer biomaterial construction provides:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Skin pop</li>
                      <li>Fascia resistance</li>
                      <li>Tendon sheath entry</li>
                      <li>Joint space confirmation</li>
                      <li>Smooth hydrodissecting</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Ideal For */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, idealFor: !prev.idealFor}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Who is this for?
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.idealFor ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.idealFor && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Medical colleges & universities</li>
                      <li>MSK ultrasound fellowship programs</li>
                      <li>Pain management centers</li>
                      <li>Orthopedic training institutes</li>
                      <li>Physiotherapy & sports clinics</li>
                      <li>Simulation & skill labs</li>
                      <li>Hands-on CME workshop organizers</li>
                    </ul>
                    <p className="text-sm text-gray-600 italic mt-3">
                      This simulator is designed to strengthen procedural confidence while reducing training risks on real patients.
                    </p>
                  </div>
                )}
              </div>

              {/* Why Choose ONE SIMULATION */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, whyChoose: !prev.whyChoose}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Why Choose ONE SIMULATION?
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.whyChoose ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.whyChoose && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong>Made in India</strong> – Advanced medical simulators designed and manufactured locally</li>
                      <li><strong>Biomechanically Optimized Materials</strong> – High-quality materials that replicate real tissue feel</li>
                      <li><strong>Rapid Support & Custom Design Options</strong> – Quick support tailored to your needs</li>
                      <li><strong>Trusted by Professionals</strong> – Used by doctors, hospitals, and skill labs across the country</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Warranty */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, warranty: !prev.warranty}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Warranty
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.warranty ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.warranty && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <p>
                      Our MSK Inject Series Upper Limb Simulator comes with a comprehensive warranty package:
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>12 months manufacturer warranty</li>
                    </ul>
                    <p className='text-red-500 text-sm mt-3'>
                      *Warranty excludes physical damage such as cuts, punctures, or misuse. Please handle the product as per care guidelines to ensure durability and performance.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Tagline */}
            <div className="bg-gradient-to-r from-cyan-50 to-purple-50 rounded-xl p-6 text-center">
              <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#01c2cc] to-[#7a2de7]">
                Realistic. Repeatable. Reliable.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Enquire now Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => navigate('/contact')}
          className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Enquire now
        </button>
      </div>
    </section>
  )
}

export default MSKInterventionOrderPage
