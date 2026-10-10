import React from 'react'
import { useNavigate } from 'react-router-dom'

const ProductList = () => {
  const navigate = useNavigate()

  const products = [
    {
      id: 1,
      title: "Bull's Eye Simulator",
      description: "Whether you're a trainee learning needling techniques or an educator training the next generation — Bull's Eye helps you target success with precision.",
      color: '#8b48ea'
    },
    {
      id: 2,
      title: "Fetal Therapy Skill Lab",
      description: "Invest in a Fetal Therapy Skill Lab to elevate your center with advanced simulation for safe and effective prenatal intervention training.",
      color: '#8b48ea'
    },
    {
      id: 3,
      title: "Radiation-Free CT Simulator",
      description: "Next-gen AI-based CT simulator for safe, repeatable training without any exposure risk — perfect for radiographers and imaging radiologist.",
      color: '#8b48ea'
    },
    {
      id: 4,
      title: "Suture MIMIX",
      description: "Durable, realistic, and reusable – our Suture Pad is ideal for mastering stitching techniques with precision and confidence in surgical training.",
      color: '#8b48ea'
    },
    {
      id: 5,
      title: "CVSMIMIX Simulator",
      description: "Advanced Chorionic Villus Sampling (CVS) procedure simulator for mastering prenatal diagnostic techniques with realistic anatomical models and ultrasound compatibility.",
      color: '#8b48ea'
    },
    {
      id: 6,
      title: "IUTMIMIX Simulator",
      description: "Intrauterine Transfusion (IUT) procedure simulator designed for healthcare professionals to master lifesaving fetal blood transfusion techniques with precision.",
      color: '#8b48ea'
    },
    {
      id: 7,
      title: "AMNIOMIMIX Simulator",
      description: "Amniocentesis procedure simulator for mastering prenatal diagnostic techniques with realistic anatomical models and ultrasound-guided needle insertion training.",
      color: '#8b48ea'
    },
    {
      id: 8,
      title: "MSK Inject Series UPPER LIMB SIMULATOR",
      description: "Advanced musculoskeletal injection simulator for upper limb procedures, designed to help healthcare professionals master ultrasound-guided injection techniques with precision.",
      color: '#8b48ea'
    },
    {
      id: 9,
      title: "B.R.E.V.A",
      description: "Breast Radiology Education, Visualization & Assessment — Advancing breast care through simulation by empowering clinicians with hands-on training while promoting compassionate, early stage patient care.",
      color: '#8b48ea'
    },
    {
      id: 10,
      title: "SLaaS",
      description: "SLaaS™ delivers a fully-managed, continuously upgraded simulation ecosystem for medical colleges, radiology departments and hospital academies — without the capex, obsolescence or downtime.",
      color: '#8b48ea'
    },
    {
      id: 11,
      title: "Fetal Intervention Simulators",
      description: "Comprehensive clinical training ecosystem for prenatal procedures. Master advanced fetal interventions with biomaterial realism and ultrasound-guided precision.",
      color: '#8b48ea'
    },
    {
      id: 12,
      title: "BIOPSIM Biopsy Simulators",
      description: "Precision ultrasound-guided biopsy training series covering renal, liver, thyroid, breast, bone, and prostate procedures — built for confident, repeatable clinical skill development.",
      color: '#8b48ea'
    },
    {
      id: 13,
      title: "RFA MIMIX Simulator",
      description: "Advanced Radio Frequency Ablation (RFA) procedure simulator for fetal therapy, enabling healthcare professionals to master complex ablation techniques with realistic tissue mimicry and ultrasound guidance.",
      color: '#8b48ea'
    },
    {
      id: 14,
      title: "Shunt MIMIX Simulator",
      description: "Specialized Fetal Shunt technique procedure simulator for fluid management in fetal body cavities, featuring ultrasound-guided precision shunt placement training.",
      color: '#8b48ea'
    },
    {
      id: 15,
      title: "TTTS MIMIX Simulator",
      description: "Twin-to-Twin Transfusion Syndrome (TTTS) procedure simulator for fetoscopic laser photocoagulation training with realistic biomaterial anatomy, fetoscopic & ultrasound guidance, and risk-free skill development.",
      color: '#8b48ea'
    },
    {
      id: 16,
      title: "Seldinger MIMIX Simulator",
      description: "Specialized Seldinger Technique simulator for fetal therapy procedures, enabling healthcare professionals to master catheter insertion, fetal blood sampling, intrauterine transfusions, and amniotic shunt placements with precision guidance.",
      color: '#8b48ea'
    },
    {
      id: 17,
      title: "Bipolar Cord Coagulation MIMIX Simulator",
      description: "Specialized procedure simulator for managing complex multifetal pregnancy complications including TRAP sequence and selective reduction with real-time ultrasound guidance and tissue mimicry.",
      color: '#8b48ea'
    },
    {
      id: 18,
      title: "Individual Task Series",
      description: "Targeted skill development modules for mastering foundational clinical procedures and procedural tasks with high anatomical realism.",
      color: '#8b48ea'
    },
    {
      id: 19,
      title: "MSK Inject Series",
      description: "Comprehensive musculoskeletal intervention training ecosystem. Master ultrasound-guided injections, aspirations, bursa, and soft tissue procedures across all joint structures with hyper-realistic anatomical fidelity.",
      color: '#8b48ea'
    }
  ]

  const handleDownloadBrochure = (productId) => {
    // Navigate to brochure download page with product info
    navigate(`/download-brochure?productId=${productId}&productName=${encodeURIComponent(products[productId - 1].title)}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Explore Our Solutions
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Discover our comprehensive range of medical simulation products designed to enhance healthcare training and education
            </p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Our Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cutting-edge medical simulation solutions for healthcare professionals
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]"
            >
              <h3
                className="text-3xl mb-6 poppins-bold"
                style={{
                  color: product.color,
                  fontFamily: 'Arial, sans-serif',
                  fontWeight: 500
                }}
              >
                {product.title}
              </h3>
              <p
                className="text-gray-600 opacity-75 text-base leading-relaxed mb-8 flex-grow poppins-regular"
                style={{
                  fontFamily: 'Arial, sans-serif',
                  fontWeight: 400
                }}
              >
                {product.description}
              </p>
              <button
                onClick={() => handleDownloadBrochure(product.id)}
                className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold"
                style={{
                  fontFamily: 'Arial, sans-serif',
                  fontWeight: 600
                }}
              >
                Download Brochure
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Info Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose Our Solutions?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our medical simulation products are designed with cutting-edge technology to provide the most realistic training experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Innovative Technology</h3>
              <p className="text-gray-600">State-of-the-art simulation technology for realistic training experiences</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Safe Training</h3>
              <p className="text-gray-600">Risk-free environment for practicing complex medical procedures</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Enhanced Learning</h3>
              <p className="text-gray-600">Accelerated skill development through hands-on practice</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section
      <div className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Training?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contact our team to learn more about our medical simulation solutions
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 text-lg">
            Contact Us Today
          </button>
        </div>
      </div> */}
    </div>
  )
}

export default ProductList 