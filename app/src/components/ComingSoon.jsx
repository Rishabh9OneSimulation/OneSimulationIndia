import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import SEO from './SEO'

const ComingSoon = () => {
  const navigate = useNavigate()
  const location = useLocation()
  
  // Extract product name from path
  const getProductName = () => {
    const path = location.pathname
    if (path.includes('blog')) return 'Blog'
    if (path.includes('derma-sim')) return 'Derma SIM'
    if (path.includes('tricho-sim')) return 'Tricho SIM'
    if (path.includes('obstetrics-series')) return 'Gynae Intervention Lab'
    if (path.includes('simtom-expert')) return 'SIMTOM Expert'
    if (path.includes('myra-sim-expert')) return 'MYRA sim Expert'
    if (path.includes('xray-simulator')) return 'X Ray Simulator Series'
    if (path.includes('usg-simulator')) return 'USG Simulator Series'
    if (path.includes('bulls-eye-gyn')) return 'Bulls eye - Gyn'
    if (path.includes('bulls-eye-msk')) return 'Bulls eye - Msk'
    if (path.includes('bulls-eye-breast')) return 'Bulls eye - Breast'
    if (path.includes('biopsy-renal')) return 'Renal Biopsy Simulator'
    if (path.includes('biopsy-liver')) return 'Liver Biopsy Simulator'
    if (path.includes('biopsy-thyroid')) return 'Thyroid Biopsy Simulator'
    if (path.includes('biopsy-breast')) return 'Breast Biopsy Simulator'
    if (path.includes('biopsy-bone')) return 'Bone Biopsy Simulator'
    if (path.includes('biopsy-prostate')) return 'Prostate Biopsy Simulator'
    if (path.includes('fetal-meningomylocele')) return 'Meningomylocele'
    if (path.includes('msk-glenohumeral-ac-joint')) return 'Glenohumeral Joint & AC Joint'
    if (path.includes('msk-shoulder-bursal-bicep')) return 'Shoulder Bursal Injection & Bicep Tendon'
    if (path.includes('msk-radio-humeral-tennis-elbow')) return 'Radio Humeral Joint & Tennis Elbow'
    if (path.includes('msk-intra-articular-cmc')) return 'Intra-Articular Injection & CMC Joint'
    if (path.includes('msk-wrist-ganglion-cyst')) return 'MSK Wrist – Ganglion Cyst'
    if (path.includes('msk-medial-nerve-hydro')) return 'Medial Nerve Hydro Dissection'
    if (path.includes('msk-nerve-route-facet')) return 'Nerve Route & Facet Joint'
    if (path.includes('msk-knee')) return 'MSK Knee Simulator'
    if (path.includes('msk-ankle')) return 'MSK Ankle Simulator'
    if (path.includes('msk-shoulder-calcium-barbotage')) return 'MSK Shoulder – Calcium Barbotage'
    if (path.includes('gynae-ssg')) return 'Sonosalpingography (SSG)'
    if (path.includes('gynae-scar-ectopic')) return 'Scar Ectopic'
    if (path.includes('gynae-fibroid-ablation')) return 'Fibroid Ablation'
    if (path.includes('gynae-hysteroscopy-polyp')) return 'Hysteroscopy – Polyp Model'
    if (path.includes('gynae-hysteroscopy-fibroid')) return 'Hysteroscopy – Sub Mucosal Fibroid'
    if (path.includes('gynae-cyst-aspiration')) return 'Cyst Aspiration'
    if (path.includes('gynae-adenomyosis-ablation')) return 'Adenomyosis Ablation'
    if (path.includes('gynae-usg-suction-evacuation')) return 'USG Guided Suction Evacuation'
    if (path.includes('gynae-tubo-ovarian-abscess-drainage')) return 'Tubo-Ovarian Abscess Drainage'
    if (path.includes('vascular-intervention')) return 'Vascular Intervention'
    if (path.includes('turnkey-radiology')) return 'Radiology Skill Lab Setup'
    if (path.includes('turnkey-womens-health')) return "Women's Health Lab Setup"
    if (path.includes('turnkey-allied-health')) return 'Allied Health Imaging Lab'
    if (path.includes('life') || path === '/life') return 'Life @ ONESimulation'
    return 'Product'
  }

  const getSeoDetails = () => {
    const path = location.pathname
    if (path.includes('blog')) {
      return {
        title: "Medical Simulation & Clinical Training Blogs | One Simulation",
        description: "Explore the latest insights, technological breakthroughs, and expert articles on medical simulation, clinical education, and healthcare training."
      }
    }
    if (path.includes('derma-sim')) {
      return {
        title: "Derma SIM Dermatology Simulator | One Simulation",
        description: "Advanced dermatology and skin injection simulation training module coming soon from One Simulation."
      }
    }
    if (path.includes('tricho-sim')) {
      return {
        title: "Tricho SIM Trichology Simulator | One Simulation",
        description: "Advanced trichology and hair follicle simulation training module coming soon from One Simulation."
      }
    }
    if (path.includes('obstetrics-series')) {
      return {
        title: "Gynae Intervention Lab | One Simulation",
        description: "Advanced gynecological simulation and clinical procedure training coming soon."
      }
    }
    if (path.includes('simtom-expert')) {
      return {
        title: "SIMTOM Expert CT Simulator | One Simulation",
        description: "Advanced SIMTOM Expert radiation-free CT simulation training module coming soon from One Simulation."
      }
    }
    if (path.includes('myra-sim-expert')) {
      return {
        title: "MYRA sim Expert MRI Simulator | One Simulation",
        description: "Advanced MYRA sim Expert MRI clinical procedure simulation training module coming soon from One Simulation."
      }
    }
    if (path.includes('xray-simulator')) {
      return {
        title: "X Ray Simulator Series | One Simulation",
        description: "Advanced X-Ray imaging and clinical diagnostics training simulation series coming soon."
      }
    }
    if (path.includes('usg-simulator')) {
      return {
        title: "USG Simulator Series | One Simulation",
        description: "Advanced ultrasound (USG) imaging and diagnostic simulation training systems coming soon."
      }
    }
    if (path.includes('biopsy-renal')) {
      return {
        title: "Renal Biopsy Simulator | One Simulation",
        description: "Advanced ultrasound-guided renal biopsy clinical training simulation coming soon."
      }
    }
    if (path.includes('biopsy-liver')) {
      return {
        title: "Liver Biopsy Simulator | One Simulation",
        description: "Advanced ultrasound-guided liver biopsy clinical training simulation coming soon."
      }
    }
    if (path.includes('biopsy-thyroid')) {
      return {
        title: "Thyroid Biopsy Simulator | One Simulation",
        description: "Advanced ultrasound-guided thyroid fine needle aspiration and biopsy training system coming soon."
      }
    }
    if (path.includes('biopsy-breast')) {
      return {
        title: "Breast Biopsy Simulator | One Simulation",
        description: "Advanced ultrasound-guided breast biopsy training simulation system coming soon."
      }
    }
    if (path.includes('biopsy-bone')) {
      return {
        title: "Bone Biopsy Simulator | One Simulation",
        description: "Advanced clinical bone marrow and core biopsy training simulation system coming soon."
      }
    }
    if (path.includes('biopsy-prostate')) {
      return {
        title: "Prostate Biopsy Simulator | One Simulation",
        description: "Advanced prostate imaging and needle biopsy training simulation system coming soon."
      }
    }
    if (path.includes('bulls-eye-gyn')) {
      return {
        title: "Bulls eye - Gyn Simulator | One Simulation",
        description: "Advanced gynecological imaging and clinical diagnostics training simulator coming soon."
      }
    }
    if (path.includes('bulls-eye-msk')) {
      return {
        title: "Bulls eye - Msk Simulator | One Simulation",
        description: "Advanced musculoskeletal ultrasound and diagnostic simulation training system coming soon."
      }
    }
    if (path.includes('bulls-eye-breast')) {
      return {
        title: "Bulls eye - Breast Simulator | One Simulation",
        description: "Advanced breast intervention and imaging simulation training system coming soon."
      }
    }
    if (path.includes('fetal-meningomylocele')) {
      return {
        title: "Meningomylocele Fetal Intervention Simulator | One Simulation",
        description: "Advanced Fetocraft meningomylocele and fetal neural tube defect repair training simulator coming soon from One Simulation."
      }
    }
    if (path.includes('msk-glenohumeral-ac-joint')) {
      return {
        title: "Glenohumeral Joint & AC Joint Simulator | One Simulation",
        description: "Advanced glenohumeral and acromioclavicular joint ultrasound injection training simulator coming soon."
      }
    }
    if (path.includes('msk-shoulder-bursal-bicep')) {
      return {
        title: "Shoulder Bursal Injection & Bicep Tendon Simulator | One Simulation",
        description: "Advanced shoulder bursal and bicep tendon ultrasound-guided injection training simulator coming soon."
      }
    }
    if (path.includes('msk-radio-humeral-tennis-elbow')) {
      return {
        title: "Radio Humeral Joint & Tennis Elbow Simulator | One Simulation",
        description: "Advanced radio humeral joint and lateral epicondyle injection simulation training system coming soon."
      }
    }
    if (path.includes('msk-intra-articular-cmc')) {
      return {
        title: "Intra-Articular Injection & CMC Joint Simulator | One Simulation",
        description: "Advanced intra-articular and carpometacarpal joint injection simulation training coming soon."
      }
    }
    if (path.includes('msk-wrist-ganglion-cyst')) {
      return {
        title: "MSK Wrist – Ganglion Cyst Simulator | One Simulation",
        description: "Advanced wrist ganglion cyst aspiration and injection simulation training system coming soon."
      }
    }
    if (path.includes('msk-medial-nerve-hydro')) {
      return {
        title: "Medial Nerve Hydro Dissection Simulator | One Simulation",
        description: "Advanced median nerve hydrodissection ultrasound-guided training simulation coming soon."
      }
    }
    if (path.includes('msk-nerve-route-facet')) {
      return {
        title: "Nerve Route & Facet Joint Simulator | One Simulation",
        description: "Advanced nerve root and facet joint injection simulation training system coming soon."
      }
    }
    if (path.includes('msk-knee')) {
      return {
        title: "MSK Knee Simulator | One Simulation",
        description: "Advanced knee joint ultrasound-guided injection and aspiration simulation training coming soon."
      }
    }
    if (path.includes('msk-ankle')) {
      return {
        title: "MSK Ankle Simulator | One Simulation",
        description: "Advanced ankle joint ultrasound-guided injection and diagnostic simulation training coming soon."
      }
    }
    if (path.includes('msk-shoulder-calcium-barbotage')) {
      return {
        title: "MSK Shoulder – Calcium Barbotage Simulator | One Simulation",
        description: "Advanced calcium barbotage shoulder ultrasound-guided training simulation coming soon."
      }
    }
    if (path.includes('gynae-ssg')) {
      return {
        title: "Sonosalpingography (SSG) Simulator | One Simulation",
        description: "Advanced sonosalpingography (SSG) fallopian tube patency training simulation coming soon."
      }
    }
    if (path.includes('gynae-scar-ectopic')) {
      return {
        title: "Scar Ectopic Simulator | One Simulation",
        description: "Advanced caesarean scar ectopic pregnancy diagnosis and intervention training simulation coming soon."
      }
    }
    if (path.includes('gynae-fibroid-ablation')) {
      return {
        title: "Fibroid Ablation Simulator | One Simulation",
        description: "Advanced uterine fibroid ablation procedure training simulation coming soon."
      }
    }
    if (path.includes('gynae-hysteroscopy-polyp')) {
      return {
        title: "Hysteroscopy – Polyp Model Simulator | One Simulation",
        description: "Advanced hysteroscopy polyp resection and management training simulation coming soon."
      }
    }
    if (path.includes('gynae-hysteroscopy-fibroid')) {
      return {
        title: "Hysteroscopy – Sub Mucosal Fibroid Simulator | One Simulation",
        description: "Advanced hysteroscopy sub mucosal fibroid resection training simulation coming soon."
      }
    }
    if (path.includes('gynae-cyst-aspiration')) {
      return {
        title: "Cyst Aspiration Simulator | One Simulation",
        description: "Advanced ovarian cyst aspiration ultrasound-guided training simulation coming soon."
      }
    }
    if (path.includes('gynae-adenomyosis-ablation')) {
      return {
        title: "Adenomyosis Ablation Simulator | One Simulation",
        description: "Advanced adenomyosis ablation clinical training simulation coming soon."
      }
    }
    if (path.includes('gynae-usg-suction-evacuation')) {
      return {
        title: "USG Guided Suction Evacuation Simulator | One Simulation",
        description: "Advanced ultrasound-guided suction evacuation clinical training simulation coming soon."
      }
    }
    if (path.includes('gynae-tubo-ovarian-abscess-drainage')) {
      return {
        title: "Tubo-Ovarian Abscess Drainage Simulator | One Simulation",
        description: "Advanced tubo-ovarian abscess aspiration and drainage training simulation coming soon."
      }
    }
    if (path.includes('vascular-intervention')) {
      return {
        title: "Vascular Intervention Simulator | One Simulation",
        description: "Advanced vascular intervention and endovascular procedure training simulation coming soon."
      }
    }
    if (path.includes('turnkey-radiology')) {
      return {
        title: "Radiology Skill Lab Setup | One Simulation",
        description: "Complete design, custom simulator supply, and curriculum integration for Radiology simulation centers."
      }
    }
    if (path.includes('turnkey-womens-health')) {
      return {
        title: "Women's Health Lab Setup | One Simulation",
        description: "Comprehensive simulation room setup for maternal, obstetric, gynecological, and fetal medicine skills."
      }
    }
    if (path.includes('turnkey-allied-health')) {
      return {
        title: "Allied Health Imaging Lab | One Simulation",
        description: "All-in-one console lab setup featuring SIMTOM, MYRAsim, X-ray trainers, and scanning stations."
      }
    }
    return {
      title: "Coming Soon | One Simulation",
      description: "Advanced hardware and software clinical simulators coming soon from One Simulation."
    }
  }

  const productName = getProductName()
  const seo = getSeoDetails()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-20 flex items-center justify-center px-4">
      <SEO title={seo.title} description={seo.description} />
      <div className="max-w-2xl mx-auto text-center">
        {/* Animated gradient orb */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] rounded-full opacity-20 blur-3xl animate-pulse"></div>
          </div>
          <div className="relative">
            <svg className="w-32 h-32 mx-auto text-[#01c2cc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Main Content */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent">
          Coming Soon
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
          {productName}
        </h2>
        
        <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
          {productName === 'Blog' 
            ? "We're crafting insightful content about medical simulation, healthcare technology, and industry insights. Our blog will be launching soon with articles, case studies, and expert opinions."
            : "We're working hard to bring you an amazing experience. This page is currently under development and will be available soon."}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {productName === 'Blog' ? (
            <>
              <button
                onClick={() => navigate('/insights')}
                className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                View Insights
              </button>
              
              <button
                onClick={() => navigate('/contact')}
                className="bg-white border-2 border-[#01c2cc] text-[#01c2cc] px-8 py-3 rounded-lg font-semibold hover:bg-[#01c2cc] hover:text-white transition-all duration-300"
              >
                Contact Us
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate('/product-list')}
                className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Explore Other Products
              </button>
              
              <button
                onClick={() => navigate('/book-a-demo')}
                className="bg-white border-2 border-[#01c2cc] text-[#01c2cc] px-8 py-3 rounded-lg font-semibold hover:bg-[#01c2cc] hover:text-white transition-all duration-300"
              >
                Book a Demo
              </button>
            </>
          )}
        </div>

        {/* Decorative elements */}
        <div className="mt-16 flex justify-center space-x-2">
          <div className="w-2 h-2 bg-[#01c2cc] rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-[#7a2de7] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-[#01c2cc] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  )
}

export default ComingSoon
