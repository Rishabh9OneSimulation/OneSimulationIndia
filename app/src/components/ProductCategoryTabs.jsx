import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Import local product images to showcase actual products
import bullsEyeImage from '../assets/BullsEye/FrontImage-1.webp'
import brevaImage from '../assets/Breva/Breva1.png'
import fetalImage from '../assets/fetal_thumbnail.png'
import ctImage from '../assets/CtSimulator/ctsimulatorimage1.png'
import mriImage from '../assets/MRI_Simulator/myra-hero-1.png'
import mskImage from '../assets/MSK_Intervention_Inject/MSK_Shoulder.jpeg'
import sutureImage from '../assets/SuturePadPage/supture-img1.webp'
import meeraImage from '../assets/Meera/meera-front.png'
import fetal2Image from '../assets/fetal2.jpeg'
import meera2Image from '../assets/Meera/meera2.jpeg'
import slaasHero from '../assets/SLaaS/SLaaS2.png'
import xavaImage from '../assets/Xava/Xava.jpeg'
import askusImage from '../assets/AsKus/AsKus1.png'

const ProductCategoryTabs = () => {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('womens-health')

  // Categories list based on manager instructions
  const categories = [
    { id: 'womens-health', label: "Women's Health Lab" },
    { id: 'radiology', label: "Radiology Skill Lab" },
    { id: 'allied-imaging', label: "Allied Health Imaging" },
    { id: 'task-series', label: "Individual Task Series" },
    { id: 'turnkey', label: "Turnkey Projects" }
  ]

  // Product database mapping
  const products = [
    {
      id: 'fetal-therapy',
      title: "Fetal Therapy Skill Lab",
      tag: "Fetal Series",
      description: "Advanced simulation models for prenatal interventional procedures under real-time ultrasound guidance (Amnio, CVS, IUT).",
      image: fetal2Image,
      categories: ['womens-health', 'radiology'],
      primaryLink: '/fetal-therapy-order',
      secondaryLink: '/portfolio/fetal-amnio',
      primaryBtnText: "Order Now"
    },
    {
      id: 'gynae-lab',
      title: "Gynae Intervention Lab",
      tag: "Gynae Series",
      description: "Comprehensive skills lab training setups designed for core gynecological diagnostic and therapeutic procedures.",
      image: meera2Image,
      categories: ['womens-health'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/obstetrics-series',
      primaryBtnText: "Book Demo"
    },
    {
      id: 'breva',
      title: "B.R.E.V.A breast simulator",
      tag: "Breast Series",
      description: "Breast Radiology Education, Visualization & Assessment simulator with ultrasound-compatible biopsy training.",
      image: brevaImage,
      categories: ['womens-health', 'radiology', 'task-series'],
      primaryLink: '/brava-order',
      secondaryLink: '/portfolio/breva',
      primaryBtnText: "Order Now"
    },
    {
      id: 'maternity-series',
      title: "Maternity Series",
      tag: "Maternity / Obs",
      description: "High-fidelity birth, emergency obstetric care, and delivery trainers to perfect patient handling protocols.",
      image: fetalImage,
      categories: [],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/obstetrics-series',
      primaryBtnText: "Inquire Now",
      upcoming: true
    },
    {
      id: 'bulls-eye',
      title: "Bull's Eye Simulator",
      tag: "Task Trainer",
      description: "Ultrasound-compatible needling accuracy trainer configured for OB/GYN, breast, and MSK interventions.",
      image: bullsEyeImage,
      categories: ['radiology', 'task-series'],
      primaryLink: '/bull-eye-order',
      secondaryLink: '/portfolio/bulls-eye',
      primaryBtnText: "Order Now"
    },
    {
      id: 'ct-simulator',
      title: "SIMTOM CT Simulator",
      tag: "Imaging Consoles",
      description: "Radiation-free, AI-based CT positioning and scan console simulator for radiographers and radiologists.",
      image: ctImage,
      categories: ['radiology', 'allied-imaging'],
      primaryLink: '/radiation-free-ct-order',
      secondaryLink: '/portfolio/ct-simulation',
      primaryBtnText: "Order Now"
    },
    {
      id: 'mri-simulator',
      title: "MYRAsim MRI Simulator",
      tag: "Imaging Consoles",
      description: "High-fidelity MRI scanning console simulator for teaching parameters, slice planning, and safety protocols.",
      image: mriImage,
      categories: ['radiology', 'allied-imaging'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/mri-simulator',
      primaryBtnText: "Book Demo"
    },
    {
      id: 'msk-inject',
      title: "MSK Inject Simulator",
      tag: "Task Trainer",
      description: "Musculoskeletal joint and upper limb interventional simulator for precise needle access under ultrasound.",
      image: mskImage,
      categories: ['radiology', 'task-series'],
      primaryLink: '/msk-intervention-order',
      secondaryLink: '/portfolio/msk-intervention',
      primaryBtnText: "Order Now"
    },
    {
      id: 'suture-pad',
      title: "Suture MIMIX",
      tag: "Task Trainer",
      description: "Realistic multi-layered suture pad designed to master surgical skin suturing and knot-tying skills.",
      image: sutureImage,
      categories: ['task-series'],
      primaryLink: '/suture-mimix-order',
      secondaryLink: '/portfolio/suture-pad',
      primaryBtnText: "Order Now"
    },
    {
      id: 'meera-ultrasound',
      title: "MEERA Simulation Platform",
      tag: "Ultrasound Series",
      description: "Multi-specialty ultrasound scanning platform for emergency, abdominal, and point-of-care diagnostics.",
      image: meeraImage,
      categories: ['womens-health'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/meera-simulator',
      primaryBtnText: "Book Demo"
    },
    {
      id: 'xray-console',
      title: "X-ray Scan Console",
      tag: "Imaging Consoles",
      description: "Radiation-free simulated radiography training station for projection and position parameters.",
      image: xavaImage,
      categories: ['allied-imaging'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/xray-simulator',
      primaryBtnText: "Book Demo"
    },
    {
      id: 'askus-module',
      title: "AskUs console guide",
      tag: "Allied Health",
      description: "Real-time protocol tutor and interactive expert console assistant integrated for scanning education.",
      image: askusImage,
      categories: ['allied-imaging'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/usg-simulator',
      primaryBtnText: "Book Demo"
    },
    {
      id: 'turnkey-radiology',
      title: "Radiology Skill Lab Setup",
      tag: "Turnkey Solutions",
      description: "Complete design, custom simulator supply, and curriculum integration for Radiology simulation centers.",
      image: ctImage,
      categories: ['turnkey'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/turnkey-radiology',
      primaryBtnText: "Consult Now"
    },
    {
      id: 'turnkey-womens-health',
      title: "Women's Health Lab Setup",
      tag: "Turnkey Solutions",
      description: "Comprehensive simulation room setup for maternal, obstetric, gynecological, and fetal medicine skills.",
      image: fetalImage,
      categories: ['turnkey'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/turnkey-womens-health',
      primaryBtnText: "Consult Now"
    },
    {
      id: 'turnkey-allied-health',
      title: "Allied Health Imaging Lab",
      tag: "Turnkey Solutions",
      description: "All-in-one console lab setup featuring SIMTOM, MYRAsim, X-ray trainers, and scanning stations.",
      image: mriImage,
      categories: ['turnkey'],
      primaryLink: '/book-a-demo',
      secondaryLink: '/portfolio/turnkey-allied-health',
      primaryBtnText: "Consult Now"
    },
    {
      id: 'slaas',
      title: "Simulation Skill Lab-As-A-Service (SLaaS)",
      tag: "Skill Lab Service",
      description: "A fully-managed, continuously upgraded medical simulation ecosystem for colleges and hospital academies without the capex or downtime.",
      image: slaasHero,
      categories: ['turnkey', 'allied-imaging', 'radiology'],
      primaryLink: '/book-a-demo?product=SLaaS',
      secondaryLink: '/portfolio/slaas',
      primaryBtnText: "Inquire Now"
    }
  ]

  // Filtered products list based on active category
  const filteredProducts = products.filter(p => p.categories.includes(activeCategory))

  return (
    <section id="specialty-catalog-section" className="w-full py-16 bg-slate-50/50">
      <div className="max-w-screen-xl mx-auto px-4">

        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-sm md:text-base tracking-widest font-semibold mb-4" style={{ color: '#23c8d2' }}>
            EXPLORE BY CLINICAL SPECIALTY
          </h2>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 font-bold mb-6 leading-tight">
            Advanced Simulators Formatted For Your Specialty
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Select a medical discipline below to view our specialized simulators, task trainers, and turnkey skills labs.
          </p>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-102 cursor-pointer shadow-sm ${isActive
                  ? 'bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                  }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Filtered Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between hover:border-gray-200 min-h-[440px] relative overflow-hidden"
            >
              {/* Image & Header */}
              <div>
                <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-4 bg-slate-50 border border-slate-100">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover object-center transform hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                  />
                  {product.upcoming && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-xs">
                      <span className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">
                        Coming Soon
                      </span>
                    </div>
                  )}
                  <div className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md backdrop-blur-xs">
                    {product.tag}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2 leading-tight">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100 mt-auto">
                <button
                  onClick={() => navigate(product.primaryLink)}
                  className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white py-3 rounded-xl hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center text-xs font-semibold shadow-sm transform active:scale-98"
                >
                  {product.primaryBtnText}
                </button>
                <button
                  onClick={() => navigate(product.secondaryLink)}
                  className="cursor-pointer border border-gray-200 bg-white text-gray-700 py-3 rounded-xl hover:bg-slate-50 transition-all duration-300 flex items-center justify-center text-xs font-semibold shadow-2xs"
                >
                  Explore Product
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default ProductCategoryTabs
