import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ReactPlayer from 'react-player'
// Import thumbnail image for video
import fetalTherapyThumbnail from '../assets/fetal_thumbnail.png'

const FetalTherapyOrderPage = () => {
  const navigate = useNavigate()
  const [currentTab, setCurrentTab] = useState('core')
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expandedSections, setExpandedSections] = useState({
    amniomimix: false,
    cvsmimix: false,
    iutmimix: false,
    frmimix: false,
    ablationmimix: false,
    warranty: false
  })

  const tabs = [
    { id: 'core', name: 'Core Lab', color: 'bg-cyan-500' },
    { id: 'advance', name: 'Advance Lab Pro', color: 'bg-purple-600' },
    { id: 'elite', name: 'Elite Lab (Expert)', color: 'bg-purple-700' }
  ]

  const slides = [
    {
      id: 1,
      type: 'video',
      // Match Bull's Eye implementation style
      src: "https://vimeo.com/1103147557?autoplay=1&muted=1"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const getProductTitle = () => {
    switch(currentTab) {
      case 'core': return 'Fetocraft Core Lab'
      case 'advance': return 'Fetocraft Advance Lab Pro'
      case 'elite': return 'Fetocraft Elite Lab (Expert)'
      default: return 'Fetocraft Core Lab'
    }
  }

  const getProductDescription = () => {
    switch(currentTab) {
      case 'core':
        return "The Fetocraft by ONE Simulation brings together clinical realism, ultrasound compatibility, and procedure-specific modules to empower OB-GYNs, MFM specialists, and residents with hands-on, guided simulation. Crafted by expert engineers and fetal medicine doctors, every simulator blends biomaterial fidelity with diagnostic & therapeutic objectives for unmatched learning outcomes."
      case 'advance':
        return "The Fetocraft by ONE Simulation brings together clinical realism, ultrasound compatibility, and procedure-specific modules to empower OB-GYNS, MFM specialists, and residents with hands-on, guided simulation. Crafted by expert engineers and fetal medicine doctors, every simulator blends biomaterial fidelity with diagnostic & therapeutic objectives for unmatched learning outcomes."
      case 'elite':
        return "The Fetocraft by ONE Simulation brings together clinical realism, ultrasound compatibility, and procedure-specific modules to empower OB-GYNs, MFM specialists, and residents with hands-on, guided simulation. Crafted by expert engineers and fetal medicine doctors, every simulator blends biomaterial fidelity with diagnostic & therapeutic objectives for unmatched learning outcomes."
      default:
        return "The Fetocraft by ONE Simulation brings together clinical realism, ultrasound compatibility, and procedure-specific modules to empower OB-GYNs, MFM specialists, and residents with hands-on, guided simulation. Crafted by expert engineers and fetal medicine doctors, every simulator blends biomaterial fidelity with diagnostic & therapeutic objectives for unmatched learning outcomes."
    }
  }

  return (
    <section className="w-full pt-20 py-16 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Back Button */}
        <div className="mb-8">
          <button 
            onClick={() => {
              navigate('/')
              // Scroll to Content0 section after navigation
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

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex space-x-2 bg-gray-100 p-2 rounded-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  currentTab === tab.id
                    ? `${tab.color} text-white shadow-lg`
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Carousel */}
          <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">
            {/* Main Carousel */}
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-xl relative">
              <div className="aspect-video relative">
                {slides[currentSlide].type === 'video' ? (
                  <ReactPlayer
                    key={slides[currentSlide].id}
                    className="absolute inset-0"
                    style={{ position: 'absolute', inset: 0 }}
                    url={slides[currentSlide].src}
                    width="100%"
                    height="100%"
                    controls={true}
                    playing={false}
                    config={{
                      vimeo: {
                        playerOptions: {
                          responsive: true,
                          autopause: false,
                          autoplay: false,
                          title: false,
                          byline: false,
                          portrait: false
                        }
                      }
                    }}
                  />
                ) : (
                  <img 
                    src={slides[currentSlide].src} 
                    alt={`Slide ${currentSlide + 1}`}
                    className="w-full h-full object-cover absolute inset-0"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Fetal+Therapy'
                    }}
                  />
                )}
                
                {/* Navigation Arrows */}
                {slides.length > 1 && (
                  <>
                    <button 
                      onClick={prevSlide}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M15.75 19.5L8.25 12l7.5-7.5"/>
                      </svg>
                    </button>
                    <button 
                      onClick={nextSlide}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
                      </svg>
                    </button>
                  </>
                )}

                {/* Slide Indicators */}
                {slides.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                    {slides.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          currentSlide === index ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="grid grid-cols-4 gap-4">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(index)}
                  className={`aspect-video rounded-lg overflow-hidden border-2 transition-all relative ${
                    currentSlide === index 
                      ? 'border-blue-500' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {slide.type === 'video' ? (
                    <>
                      <img 
                        src={fetalTherapyThumbnail} 
                        alt={`Video Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {/* Video Play Icon Overlay */}
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </>
                  ) : (
                    <img 
                      src={slide.src} 
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/150x100/4F46E5/FFFFFF?text=Image'
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div className="space-y-8 min-h-screen">
            {/* Product Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {getProductTitle()}
              </h1>
              <p className="text-xl text-gray-600 font-bold">
                Transforming Fetal Therapy Education
              </p>
            </div>

            {/* Product Description */}
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-gray-700">
                {getProductDescription()}
              </p>
            </div>

            {/* Order Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  const productNames = {
                    'core': 'Fetocraft Core Lab',
                    'advance': 'Fetocraft Advance Lab Pro',
                    'elite': 'Fetocraft Elite Lab (Expert)'
                  }
                  const selectedProduct = productNames[currentTab]
                  navigate(`/fetal-therapy-checkout?product=${encodeURIComponent(selectedProduct)}`)
                }}
                className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
              >
                Order Now
              </button>
              <button 
                onClick={() => navigate('/download-brochure?productId=2&productName=Fetal%20Therapy%20Skill%20Lab')}
                className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-300 text-lg"
              >
                Download Brochure
              </button>
            </div>

            {/* Collapsible Sections */}
            <div className="space-y-4">
              {/* Dynamic sections based on selected tab */}
              {currentTab === 'core' && (
                <>
                  {/* AMNIOMIMIX */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, amniomimix: !prev.amniomimix}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ AMNIOMIMIX - Amniocentesis Training Simulator
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.amniomimix ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.amniomimix && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Advanced Amniocentesis Training</h4>
                            <p className="text-gray-700">
                              Comprehensive simulator for amniocentesis procedures with realistic tissue feel and ultrasound guidance training.
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Clinical Realism</h4>
                            <p className="text-gray-700">
                              Authentic anatomical structures and tissue properties for realistic procedure simulation and skill development.
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Safety Training</h4>
                            <p className="text-gray-700">
                              Risk-free environment for practicing complex fetal procedures before performing on actual patients.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CVSMIMIX */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, cvsmimix: !prev.cvsmimix}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ CVSMIMIX - Chorionic Villus Sampling (CVS) Simulator
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.cvsmimix ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.cvsmimix && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">CVS Procedure Training</h4>
                            <p className="text-gray-700">
                              Specialized simulator for Chorionic Villus Sampling procedures with precise anatomical modeling and guidance systems.
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Ultrasound Integration</h4>
                            <p className="text-gray-700">
                              Real-time ultrasound compatibility for accurate needle guidance and procedure visualization training.
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Expert-Level Training</h4>
                            <p className="text-gray-700">
                              Advanced training modules designed for experienced practitioners to refine their CVS technique and accuracy.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {currentTab === 'advance' && (
                <>
                  {/* IUTMIMIX */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, iutmimix: !prev.iutmimix}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ IUTMIMIX - Intrauterine Transfusion (IUT) Simulator
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.iutmimix ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.iutmimix && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">IUT Procedure Training</h4>
                            <p className="text-gray-700">
                              Advanced simulator for Intrauterine Transfusion procedures with precise needle guidance and fetal monitoring.
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Fetal Monitoring</h4>
                            <p className="text-gray-700">
                              Real-time fetal heart rate monitoring and ultrasound guidance for safe transfusion procedures.
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Expert Training</h4>
                            <p className="text-gray-700">
                              Specialized training for complex fetal therapy procedures requiring high precision and expertise.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {currentTab === 'elite' && (
                <>
                  {/* Fetal Reduction */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, fetalReduction: !prev.fetalReduction}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ Fetal Reduction
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.fetalReduction ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.fetalReduction && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <p>Comprehensive training for selective fetal reduction procedures in multi-fetal pregnancies with precise needle guidance and ultrasound visualization.</p>
                      </div>
                    )}
                  </div>

                  {/* RFA */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, rfa: !prev.rfa}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ RFA (Radiofrequency Ablation)
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.rfa ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.rfa && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <p>Advanced radiofrequency ablation training for cord occlusion procedures with realistic energy delivery simulation and tissue response.</p>
                      </div>
                    )}
                  </div>

                  {/* Seldinger Technique */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, seldinger: !prev.seldinger}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ Seldinger Technique
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.seldinger ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.seldinger && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <p>Master the Seldinger technique for percutaneous access with guidewire insertion, dilator placement, and sheath introduction for fetal interventions.</p>
                      </div>
                    )}
                  </div>

                  {/* TTTS */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, ttts: !prev.ttts}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ TTTS (Twin-Twin Transfusion)
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.ttts ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.ttts && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <p>Specialized training for Twin-Twin Transfusion Syndrome management including fetoscopic laser photocoagulation of placental anastomoses.</p>
                      </div>
                    )}
                  </div>

                  {/* Fetal Shunt */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, fetalShunt: !prev.fetalShunt}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ Fetal Shunt
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.fetalShunt ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.fetalShunt && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <p>Comprehensive fetal shunt placement training for drainage of pleural effusions, ascites, and obstructive uropathy with pigtail catheter deployment.</p>
                      </div>
                    )}
                  </div>

                  {/* Bipolar Cord Coagulation */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, bipolarCord: !prev.bipolarCord}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ Bipolar Cord Coagulation
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.bipolarCord ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.bipolarCord && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <p>Training for bipolar cord coagulation technique for selective cord occlusion in complicated monochorionic twin pregnancies.</p>
                      </div>
                    )}
                  </div>

                  {/* Meningomylocele */}
                  <div className="border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => setExpandedSections(prev => ({...prev, meningomylocele: !prev.meningomylocele}))}
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        ▸ Meningomylocele
                      </h3>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.meningomylocele ? 'rotate-45' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    
                    {expandedSections.meningomylocele && (
                      <div className="px-4 pb-4 space-y-3 text-gray-700">
                        <p>Specialized training for fetal spina bifida repair techniques including open and fetoscopic approaches for neural tube defect correction.</p>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Warranty - Common for all tabs */}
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
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">12 Months</h4>
                      </div>
                      
                      <div>
                        <p className='text-red-500'>*Warranty excludes physical damage such as cuts, punctures, or misuse. Please handle the product as per care guidelines to ensure durability and performance</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Enquire now Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg">
          Enquire now
        </button>
      </div>
    </section>
  )
}

export default FetalTherapyOrderPage 