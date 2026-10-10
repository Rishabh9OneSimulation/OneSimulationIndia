import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { digitsOnlyMax10 } from '../utils/phoneInput'
import bullsEyeBrochure from '../assets/Brochure-Pdf/Bulls-Eye-Brochure.pdf'
import fetalTherapyBrochure from '../assets/Brochure-Pdf/FetalTherapySimulatorBrochure-8.pdf'
import sutureMimixBrochure from '../assets/Brochure-Pdf/SutureMimixBrochure.pdf'
import radiationFreeCTBrochure from '../assets/Brochure-Pdf/Simtom Brochure (8).pdf'
import cvsMimixBrochure from '../assets/Pamplets/FetoCraft_CVS.jpeg'
import iutMimixBrochure from '../assets/Pamplets/FetoCraft_IUTMIMIX.jpeg'
import amnioMimixBrochure from '../assets/Pamplets/FetoCraft_Amnio.jpeg'
import mskUpperLimbBrochure from '../assets/Brochure-Pdf/os broucher.pdf'
import brevaBrochure from '../assets/Brochure-Pdf/Breva.pdf'
import slaasBrochure from '../assets/Brochure-Pdf/SlaaS.pdf'
import fetalInterventionBrochure from '../assets/Brochure-Pdf/Fetal Therapy.pdf'
import biopsimBooklet from '../assets/Brochure-Pdf/biopsim booklet.pdf'
import rfaBrochure from '../assets/Brochure-Pdf/RFA MIMIX.pdf'
import shuntBrochure from '../assets/Brochure-Pdf/ShuntMimix.pdf'
import tttsBrochure from '../assets/Brochure-Pdf/ttts.pdf'
import sheldiBrochure from '../assets/Brochure-Pdf/sheldi.pdf'
import bipolarCordBrochure from '../assets/Brochure-Pdf/biopolar cord.pdf'
import individualTaskSeriesBrochure from '../assets/Brochure-Pdf/INDIVISUAL TASK SERIES.pdf'
import mskBookletBrochure from '../assets/Brochure-Pdf/msk booklet.pdf'
import bullsEyeMskBrochure from '../assets/Brochure-Pdf/bull\'s eye msk brochure.pdf'
import bullsEyeBreastBrochure from '../assets/Brochure-Pdf/bulls eye breast.pdf'
import glenohumeralBrochure from '../assets/Brochure-Pdf/MSK/Glenohumeral joint and ac joint.pdf'
import shoulderBursaBrochure from '../assets/Brochure-Pdf/MSK/shoulder bursa injection and biceps tendon.pdf'
import radioHumeralBrochure from '../assets/Brochure-Pdf/MSK/Radio humeral joint and tennis elbow.pdf'
import cmcJointBrochure from '../assets/Brochure-Pdf/MSK/intra-articular injection and cmc joint.pdf'
import ganglionCystBrochure from '../assets/Brochure-Pdf/MSK/msk wrist- ganglion cyst.pdf'
import medianNerveBrochure from '../assets/Brochure-Pdf/MSK/median nerve msk.pdf'
import kneeBrochure from '../assets/Brochure-Pdf/MSK/knee msk.pdf'
import ankleBrochure from '../assets/Brochure-Pdf/MSK/Ankle msk.pdf'
import calciumBarbotageBrochure from '../assets/Brochure-Pdf/MSK/msk shoulder- calcium barbotage.pdf'
import nerveRouteBrochure from '../assets/Brochure-Pdf/MSK/Nerve route and facet joint.pdf'
const apiUrl = import.meta.env.VITE_API_URL;

const BrochureDownloadPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    location: '',
    institution: '',
    acceptTerms: false
  })

  // Get product info from URL params
  const urlParams = new URLSearchParams(location.search)
  const productId = urlParams.get('productId')
  const productName = urlParams.get('productName')

  const products = {
    1: {
      name: "Bull's Eye Simulator",
      pdf: bullsEyeBrochure,
      fileType: 'pdf'
    },
    2: {
      name: "Fetal Therapy Skill Lab",
      pdf: fetalTherapyBrochure,
      fileType: 'pdf'
    },
    3: {
      name: "Radiation-Free CT Simulator",
      pdf: radiationFreeCTBrochure,
      fileType: 'pdf'
    },
    4: {
      name: "Suture MIMIX",
      pdf: sutureMimixBrochure,
      fileType: 'pdf'
    },
    5: {
      name: "CVSMIMIX Simulator",
      pdf: cvsMimixBrochure,
      fileType: 'jpeg'
    },
    6: {
      name: "IUTMIMIX Simulator",
      pdf: iutMimixBrochure,
      fileType: 'jpeg'
    },
    7: {
      name: "AMNIOMIMIX Simulator",
      pdf: amnioMimixBrochure,
      fileType: 'jpeg'
    },
    8: {
      name: "MSK Inject Series UPPER LIMB SIMULATOR",
      pdf: mskUpperLimbBrochure,
      fileType: 'pdf'
    },
    9: {
      name: "B.R.E.V.A Simulator",
      pdf: brevaBrochure,
      fileType: 'pdf'
    },
    10: {
      name: "SLaaS (Simulation Skill Lab-As-A-Service)",
      pdf: slaasBrochure,
      fileType: 'pdf'
    },
    11: {
      name: "Fetal Intervention Simulators",
      pdf: fetalInterventionBrochure,
      fileType: 'pdf'
    },
    12: {
      name: "BIOPSIM Biopsy Simulators",
      pdf: biopsimBooklet,
      fileType: 'pdf'
    },
    13: {
      name: "RFA MIMIX Simulator",
      pdf: rfaBrochure,
      fileType: 'pdf'
    },
    14: {
      name: "Shunt MIMIX Simulator",
      pdf: shuntBrochure,
      fileType: 'pdf'
    },
    15: {
      name: "TTTS MIMIX Simulator",
      pdf: tttsBrochure,
      fileType: 'pdf'
    },
    16: {
      name: "Seldinger MIMIX Simulator",
      pdf: sheldiBrochure,
      fileType: 'pdf'
    },
    17: {
      name: "Bipolar Cord Coagulation MIMIX Simulator",
      pdf: bipolarCordBrochure,
      fileType: 'pdf'
    },
    18: {
      name: "Individual Task Series",
      pdf: individualTaskSeriesBrochure,
      fileType: 'pdf'
    },
    19: {
      name: "MSK Inject Series",
      pdf: mskBookletBrochure,
      fileType: 'pdf'
    },
    20: {
      name: "Bull's Eye MSK Simulator",
      pdf: bullsEyeMskBrochure,
      fileType: 'pdf'
    },
    21: {
      name: "Bull's Eye Breast Simulator",
      pdf: bullsEyeBreastBrochure,
      fileType: 'pdf'
    },
    22: {
      name: "Glenohumeral Joint & AC Joint",
      pdf: glenohumeralBrochure,
      fileType: 'pdf'
    },
    23: {
      name: "Shoulder Bursal Injection & Biceps Tendon",
      pdf: shoulderBursaBrochure,
      fileType: 'pdf'
    },
    24: {
      name: "Radio Humeral Joint & Tennis Elbow",
      pdf: radioHumeralBrochure,
      fileType: 'pdf'
    },
    25: {
      name: "Intra-Articular Injection & CMC Joint",
      pdf: cmcJointBrochure,
      fileType: 'pdf'
    },
    26: {
      name: "Wrist – Ganglion Cyst",
      pdf: ganglionCystBrochure,
      fileType: 'pdf'
    },
    27: {
      name: "Median Nerve Hydro Dissection",
      pdf: medianNerveBrochure,
      fileType: 'pdf'
    },
    28: {
      name: "Knee",
      pdf: kneeBrochure,
      fileType: 'pdf'
    },
    29: {
      name: "Ankle",
      pdf: ankleBrochure,
      fileType: 'pdf'
    },
    30: {
      name: "MSK Shoulder – Calcium Barbotage",
      pdf: calciumBarbotageBrochure,
      fileType: 'pdf'
    },
    31: {
      name: "Nerve Root & Facet Joint",
      pdf: nerveRouteBrochure,
      fileType: 'pdf'
    }
  }

  const currentProduct = products[productId]?.name || productName || 'Product'
  const currentPdf = products[productId]?.pdf
  const currentFileType = products[productId]?.fileType || 'pdf'

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    if (name === 'contactNumber') {
      setFormData((prev) => ({ ...prev, contactNumber: digitsOnlyMax10(value) }))
      return
    }
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.acceptTerms) {
      alert('Please accept the terms and conditions')
      return
    }

    // Check if PDF is available
    if (!currentPdf) {
      alert('Brochure for this product is not available yet. Please contact us for more information.')
      return
    }

    try {
      // Log the data being sent
      const requestData = {
        productName: currentProduct,
        name: formData.name,
        email: formData.email,
        contactNumber: formData.contactNumber,
        location: formData.location,
        institution: formData.institution,
        acceptTerms: formData.acceptTerms
      };

      console.log('📤 Sending brochure download data:', requestData);

      // Send data to backend
      const response = await fetch(`${apiUrl}/api/brochure/download`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      })

      const result = await response.json()

      if (result.success) {
        console.log('✅ Backend response:', result)

        // Download the brochure file
        const link = document.createElement('a')
        link.href = currentPdf
        link.download = `${currentProduct.replace(/\s+/g, '-')}-Brochure.${currentFileType}`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        alert(`Brochure for ${currentProduct} downloaded successfully!`)
        navigate('/product-list')
      } else {
        alert('Error: ' + result.message)
      }

    } catch (error) {
      console.error('❌ Backend connection error:', error)
      alert('Connection error. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/product-list')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors font-semibold"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Products
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Download Brochure
          </h1>
          <p className="text-xl text-gray-600">
            Get detailed information about <span className="font-semibold text-blue-600">{currentProduct}</span>
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your email address"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="contactNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                Contact Number * <span className="font-normal text-gray-500">(10 digits)</span>
              </label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleInputChange}
                required
                minLength={10}
                maxLength={10}
                inputMode="numeric"
                pattern="[0-9]{10}"
                autoComplete="tel"
                title="10-digit mobile number (numbers only)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="10-digit mobile number"
              />
            </div>

            {/* Location/City */}
            <div>
              <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2">
                Location/City *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your city/location"
              />
            </div>

            {/* Institution/Organization */}
            <div>
              <label htmlFor="institution" className="block text-sm font-semibold text-gray-700 mb-2">
                Institution/Organization *
              </label>
              <input
                type="text"
                id="institution"
                name="institution"
                value={formData.institution}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="XYZ Hospital, Diagnostic Center, Medical College, etc."
              />
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="acceptTerms"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleInputChange}
                required
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="acceptTerms" className="text-sm text-gray-700">
                I accept all the terms and conditions. *
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                className="w-full bg-linear-to-r from-[#01c2cc] to-[#7a2de7] text-white py-4 px-8 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Brochure
              </button>
            </div>
          </form>
        </div>

        {/* Additional Information */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            By downloading this brochure, you agree to receive updates about our products and services.
          </p>
        </div>
      </div>
    </div>
  )
}

export default BrochureDownloadPage 