// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import ReactPlayer from 'react-player'
// // const apiUrl = import.meta.env.VITE_API_URL;

// const BullEyeOrderPage = () => {
//   const navigate = useNavigate()
//   const [currentSlide, setCurrentSlide] = useState(0)
//   const [expandedSections, setExpandedSections] = useState({
//     precision: false,
//     benefits: false,
//     features: false,
//     ideal: false,
//     warranty: false
//   })

//   const slides = [
//     {
//       id: 1,
//       type: 'image',
//       src: "/src/assets/BullsEye/FrontImage-1.webp"
//     },
//     {
//       id: 2,
//       type: 'video',
//       src: "https://vimeo.com/1102780993"
//     },
//     {
//       id: 3,
//       type: 'image',
//       src: "/src/assets/BullsEye/accurateanatomy__1_-removebg-preview (1).webp"
//     }
//   ]

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length)
//   }

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
//   }

//   return (
//     <section className="w-full mt-10 py-16 bg-white">
//       <div className="max-w-screen-xl mx-auto px-4">
//         {/* Back Button */}
//         <div className="mb-8">
//           <button 
//             onClick={() => {
//               navigate('/')
//               // Scroll to Content0 section after navigation
//               setTimeout(() => {
//                 const content0Section = document.querySelector('#content0-section')
//                 if (content0Section) {
//                   content0Section.scrollIntoView({ behavior: 'smooth' })
//                 }
//               }, 100)
//             }}
//             className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors font-semibold"
//           >
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//             </svg>
//             Back to Products
//           </button>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

//           {/* Left Column - Carousel */}
//           <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">
//             {/* Main Carousel */}
//             <div className="bg-gray-100 rounded-lg overflow-hidden shadow-xl relative">
//               <div className="aspect-video relative">
//                 {slides[currentSlide].type === 'video' ? (
//                   <ReactPlayer
//                     src={slides[currentSlide].src}
//                     width="100%"
//                     height="100%"
//                     controls={true}
//                     playing={false}
//                     config={{
//                       vimeo: {
//                         playerOptions: {
//                           responsive: true,
//                           autopause: false,
//                           autoplay: false,
//                           title: false,
//                           byline: false,
//                           portrait: false
//                         }
//                       }
//                     }}
//                   />
//                 ) : (
//                   <img 
//                     src={slides[currentSlide].src} 
//                     alt={`Slide ${currentSlide + 1}`}
//                     className="w-full h-full object-cover"
//                     onError={(e) => {
//                       e.target.src = 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Bull\'s+Eye+Simulator'
//                     }}
//                   />
//                 )}

//                 {/* Navigation Arrows */}
//                 <button 
//                   onClick={prevSlide}
//                   className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
//                 >
//                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M15.75 19.5L8.25 12l7.5-7.5"/>
//                   </svg>
//                 </button>
//                 <button 
//                   onClick={nextSlide}
//                   className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
//                 >
//                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
//                   </svg>
//                 </button>

//                 {/* Slide Indicators */}
//                 <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
//                   {slides.map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => setCurrentSlide(index)}
//                       className={`w-3 h-3 rounded-full transition-colors ${
//                         currentSlide === index ? 'bg-white' : 'bg-white/50'
//                       }`}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Thumbnail Navigation */}
//             <div className="grid grid-cols-4 gap-4">
//               {slides.map((slide, index) => (
//                 <button
//                   key={slide.id}
//                   onClick={() => setCurrentSlide(index)}
//                   className={`aspect-video rounded-lg overflow-hidden border-2 transition-all relative ${
//                     currentSlide === index 
//                       ? 'border-blue-500' 
//                       : 'border-gray-200 hover:border-gray-300'
//                   }`}
//                 >
//                   {slide.type === 'video' ? (
//                     <>
//                       <img 
//                         src="/src/assets/BullsEye/FrontImage-1.webp" 
//                         alt={`Video Thumbnail ${index + 1}`}
//                         className="w-full h-full object-cover"
//                         onError={(e) => {
//                           e.target.src = 'https://via.placeholder.com/150x100/4F46E5/FFFFFF?text=Video'
//                         }}
//                       />
//                       {/* Video Play Icon Overlay */}
//                       <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
//                         <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
//                           <path d="M8 5v14l11-7z"/>
//                         </svg>
//                       </div>
//                     </>
//                   ) : (
//                     <img 
//                       src={slide.src} 
//                       alt={`Thumbnail ${index + 1}`}
//                       className="w-full h-full object-cover"
//                       onError={(e) => {
//                         e.target.src = 'https://via.placeholder.com/150x100/4F46E5/FFFFFF?text=Image'
//                       }}
//                     />
//                   )}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Right Column - Product Details */}
//           <div className="space-y-8 min-h-screen">
//             {/* Product Title */}
//             <div>
//               <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
//                 The Bull's Eye Simulator
//               </h1>
//               <p className="text-xl text-gray-600 font-bold">
//                 Precision in every shot
//               </p>
//             </div>

//             {/* Product Description */}
//             <div className="space-y-4">
//               <p className="text-lg leading-relaxed text-gray-700">
//                 Bull's Eye is a high-fidelity, ultrasound-compatible training tool designed to simulate real-world invasive procedures in a completely safe, controlled environment. 
//               </p>
//               <p className="text-lg leading-relaxed text-gray-700">
//                  With accurate anatomical modeling and haptic feel, so trainees can practice needle targeting and lesion identification over and over.
//               </p>
//             </div>

//             {/* Order Button */}
//             <div>
//               <button 
//                 onClick={() => navigate('/bull-eye-checkout')}
//                 className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
//               >
//                 Order Now
//               </button>
//             </div>

//             {/* Collapsible Sections */}
//             <div className="space-y-4">
//               {/* The Need for Precision */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, precision: !prev.precision}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     The Need for Precision in Medical Training
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.precision ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>

//                 {expandedSections.precision && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <p>
//                       Invasive medical procedures — especially in fetal medicine and gynecology — demand exceptional skill, confidence, and accuracy. Yet, most trainees struggle with:
//                     </p>
//                     <ul className="list-disc list-inside space-y-1 ml-4">
//                       <li>Limited real-patient exposure</li>
//                       <li>Lack of confidence in performing under ultrasound guidance</li>
//                       <li>Difficulty mastering hand-eye coordination</li>
//                       <li>Unrealistic simulator making it difficult to replicate real life scenario</li>
//                       <li>High Cost of Existing Simulators limiting Hands on exposure</li>
//                     </ul>
//                   </div>
//                 )}
//               </div>

//               {/* Key Benefits */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, benefits: !prev.benefits}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Key Benefits
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.benefits ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>

//                 {expandedSections.benefits && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <ul className="list-disc list-inside space-y-1 ml-4">
//                       <li>Realistic anatomical structure for accurate practice</li>
//                       <li>Safe, controlled environment for repeated training</li>
//                       <li>Mastery of needle control & depth judgment</li>
//                       <li>Enhances ultrasound-guided targeting skills</li>
//                       <li>Eliminates patient risk while enabling error correction</li>
//                       <li>Boosts confidence before real patient procedures</li>
//                     </ul>
//                   </div>
//                 )}
//               </div>

//               {/* Features */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, features: !prev.features}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Features
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.features ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>

//                 {expandedSections.features && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <ul className="list-disc list-inside space-y-1 ml-4">
//                       <li>Real & simulated tumors visible in ultrasound imaging</li>
//                       <li>10-12 simulated tumors at different depth.</li>
//                       <li>Compatible with real ultrasound probes for live needling</li>
//                       <li>Provides haptic feedback to mimic real procedure feel</li>

//                     </ul>
//                   </div>
//                 )}
//               </div>

//               {/* Ideal For */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, ideal: !prev.ideal}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     This simulator is ideal for:
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.ideal ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>

//                 {expandedSections.ideal && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <ul className="list-disc list-inside space-y-1 ml-4">
//                       <li>Radiologists and Sonologists</li>
//                       <li>Fetal Medicine and OB-GYN Specialists</li>
//                       <li>Medical Colleges & Teaching Institutions</li>
//                       <li>Simulation Labs and Training Centres</li>
//                       <li>Residents, Fellows, and PG Students in Diagnostic Imaging</li>

//                     </ul>
//                   </div>
//                   )}
//               </div>

//               {/* Warranty */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, warranty: !prev.warranty}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Warranty
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.warranty ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>

//                 {expandedSections.warranty && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <p>
//                       Our Bull's Eye Simulator comes with a comprehensive warranty package:
//                     </p>
//                     <ul className="list-disc list-inside space-y-1 ml-4">
//                       <li>12 months manufacturer warranty</li>


//                     </ul>
//                     <ul>
//                     <p className='text-red-500'>*Warranty excludes physical damage such as cuts, punctures, or misuse. Please handle the product as per care guidelines to ensure durability and performance</p>
//                     </ul>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Floating Enquire now Button */}
//       <div className="fixed bottom-6 right-6 z-50">
//         <button className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg">
//           Enquire now
//         </button>
//       </div>
//     </section>
//   )
// }

// export default BullEyeOrderPage








import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ReactPlayer from 'react-player'
// Import images properly for production build
import bullsEyeFrontImage from '../assets/BullsEye/FrontImage-1.webp'
import bullsEyeAnatomyImage from '../assets/BullsEye/accurateanatomy__1_-removebg-preview (1).webp'
import bullsEyeVideoCover from '../assets/BullsEye/bullseye_video2_embeded.png'
import bullsEyeVideoCover2 from '../assets/BullsEye/bullseye_image2_embedded.png'
const apiUrl = import.meta.env.VITE_API_URL

const BullEyeOrderPage = () => {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expandedSections, setExpandedSections] = useState({
    precision: false,
    benefits: false,
    features: false,
    ideal: false,
    warranty: false
  })

  const [availableCoupons, setAvailableCoupons] = useState([])
  const [couponsLoading, setCouponsLoading] = useState(false)
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponMessage, setCouponMessage] = useState(null)
  const [couponApplying, setCouponApplying] = useState(false)

  const testBullEyePrice = Number(import.meta.env.VITE_TEST_PAYMENT_PRICE_RUPEES)
  const BASE_PRICE = Number.isFinite(testBullEyePrice) && testBullEyePrice > 0
    ? testBullEyePrice
    : 225000
  const ORIGINAL_PRICE = BASE_PRICE
  const discountAmount = appliedCoupon
    ? Math.round((ORIGINAL_PRICE * appliedCoupon.percent) / 100)
    : 0
  const fullPaymentAmount = ORIGINAL_PRICE - discountAmount
  const ADVANCE_PERCENT = 25
  const advanceAmount = Math.round((BASE_PRICE * ADVANCE_PERCENT) / 100)
  const remainingAmount = BASE_PRICE - advanceAmount

  const formatCurrency = (amount) => {
    return amount.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })
  }

  const applyCoupon = async (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase()
    if (!code) {
      setCouponMessage({ type: 'error', text: 'Please enter a coupon code.' })
      return
    }

    const knownPublic = availableCoupons.find((c) => c.code === code)
    if (knownPublic) {
      setAppliedCoupon(knownPublic)
      setCouponInput(knownPublic.code)
      setCouponMessage({
        type: 'success',
        text: `${knownPublic.code} applied — ${knownPublic.percent}% off!`,
      })
      return
    }

    setCouponApplying(true)
    setCouponMessage(null)
    try {
      const res = await fetch(`${apiUrl}/api/coupons/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          productScope: 'bulls_eye',
          orderAmount: BASE_PRICE,
          payMode: 'full',
        }),
      })
      const data = await res.json()
      if (!data.success) {
        setAppliedCoupon(null)
        setCouponMessage({
          type: 'error',
          text: data.message || 'Invalid coupon code.',
        })
        return
      }
      setAppliedCoupon(data.coupon)
      setCouponInput(data.coupon.code)
      setCouponMessage({
        type: 'success',
        text: `${data.coupon.code} applied — ${data.coupon.percent}% off!`,
      })
    } catch (err) {
      console.error('Coupon validate failed:', err)
      setCouponMessage({
        type: 'error',
        text: 'Unable to validate coupon. Please try again.',
      })
    } finally {
      setCouponApplying(false)
    }
  }

  const removeCoupon = () => {
    setAppliedCoupon(null)
    setCouponInput('')
    setCouponMessage(null)
  }

  useEffect(() => {
    let cancelled = false
    const fetchCoupons = async () => {
      setCouponsLoading(true)
      try {
        const res = await fetch(
          `${apiUrl}/api/coupons/public?productScope=bulls_eye`
        )
        const data = await res.json()
        if (cancelled) return
        if (data.success && Array.isArray(data.coupons)) {
          setAvailableCoupons(data.coupons)
        } else {
          setAvailableCoupons([])
        }
      } catch (err) {
        console.warn('Failed to fetch coupons:', err)
        if (!cancelled) setAvailableCoupons([])
      } finally {
        if (!cancelled) setCouponsLoading(false)
      }
    }
    fetchCoupons()
    return () => {
      cancelled = true
    }
  }, [])

  const slides = [
    {
      id: 1,
      type: 'image',
      src: bullsEyeFrontImage
    },
    {
      id: 2,
      type: 'youtube',
      src: "https://www.youtube.com/watch?v=OVEhlvP7Z_E",
      thumbnail: bullsEyeVideoCover
    },
    {
      id: 3,
      type: 'video',
      src: "https://vimeo.com/1102780993",
      thumbnail: bullsEyeVideoCover2
    },
    {
      id: 4,
      type: 'image',
      src: bullsEyeAnatomyImage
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left Column - Carousel */}
          <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">
            {/* Main Carousel */}
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-xl relative">
              <div className="aspect-video relative">
                {slides[currentSlide].type === 'youtube' ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${slides[currentSlide].src.split('v=')[1]}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : slides[currentSlide].type === 'video' ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://player.vimeo.com/video/${slides[currentSlide].src.split('vimeo.com/')[1]}`}
                    title="Vimeo video player"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={slides[currentSlide].src}
                    alt={`Slide ${currentSlide + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Bull\'s+Eye+Simulator'
                    }}
                  />
                )}

                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${currentSlide === index ? 'bg-white' : 'bg-white/50'
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="grid grid-cols-4 gap-4">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(index)}
                  className={`aspect-video rounded-lg overflow-hidden border-2 transition-all relative ${currentSlide === index
                    ? 'border-blue-500'
                    : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  {slide.type === 'video' || slide.type === 'youtube' ? (
                    <>
                      <img
                        src={slide.thumbnail || bullsEyeFrontImage}
                        alt={`Video Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/150x100/4F46E5/FFFFFF?text=Video'
                        }}
                      />
                      {/* Video Play Icon Overlay */}
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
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
                The Bull's Eye Simulator
              </h1>
              <p className="text-xl text-gray-600 font-bold">
                Precision in every shot
              </p>
            </div>

            {/* Product Description */}
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-gray-700">
                Bull's Eye is a high-fidelity, ultrasound-compatible training tool designed to simulate real-world invasive procedures in a completely safe, controlled environment.
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                With accurate anatomical modeling and haptic feel, so trainees can practice needle targeting and lesion identification over and over.
              </p>
            </div>

            {/* Interactive Pricing & Coupon Calculator Widget */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-3.5 sm:p-6 shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1 font-sans">Price Details</h3>
                <p className="text-xs text-slate-500">Calculate your deposit & discounts before checkout.</p>
              </div>

              {/* Price Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-xs">
                  <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                    Total Price
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {formatCurrency(BASE_PRICE)}
                  </p>
                  <p className="text-[9px] text-slate-400 mt-0.5">incl. GST</p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 px-3 py-2.5 shadow-xs">
                  <p className="text-[10px] font-semibold tracking-wide text-emerald-700 uppercase">
                    25% Advance
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-800">
                    {formatCurrency(advanceAmount)}
                  </p>
                  <p className="text-[9px] text-emerald-600/70 mt-0.5">Booking deposit</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-xs col-span-2 sm:col-span-1">
                  <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                    Remaining 75%
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {formatCurrency(remainingAmount)}
                  </p>
                  <p className="text-[9px] text-slate-400 mt-0.5">On delivery</p>
                </div>
              </div>

              {/* Coupons Section */}
              <div className="space-y-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs">
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Available coupons
                    </p>
                    <p className="text-[10px] font-medium text-amber-600">
                      Applicable on full payment only
                    </p>
                  </div>
                  {couponsLoading ? (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
                      Loading available coupons…
                    </div>
                  ) : availableCoupons.length === 0 ? (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
                      No public coupons right now. If you have a private code, enter it below.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {availableCoupons.map((coupon) => {
                        const isApplied = appliedCoupon?.code === coupon.code
                        return (
                          <div
                            key={coupon.code}
                            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900">
                                {coupon.label}
                              </p>
                              <p className="text-[10px] text-slate-500 font-mono">
                                Code: {coupon.code}
                              </p>
                            </div>
                            {isApplied ? (
                              <button
                                type="button"
                                onClick={removeCoupon}
                                disabled={couponApplying}
                                className="shrink-0 px-2.5 py-1 rounded bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
                              >
                                Remove
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => applyCoupon(coupon.code)}
                                disabled={couponApplying}
                                className="shrink-0 px-2.5 py-1 rounded bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
                              >
                                {couponApplying ? '…' : 'Apply'}
                              </button>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div>
                  {(() => {
                    const typedCodeMatchesApplied =
                      appliedCoupon &&
                      couponInput.trim().toUpperCase() === appliedCoupon.code

                    const buttonElement = typedCodeMatchesApplied ? (
                      <button
                        type="button"
                        onClick={removeCoupon}
                        disabled={couponApplying}
                        className="shrink-0 px-3.5 py-1.5 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
                      >
                        Remove
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => applyCoupon(couponInput)}
                        disabled={couponApplying}
                        className="shrink-0 px-3.5 py-1.5 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
                      >
                        {couponApplying ? 'Applying…' : 'Apply'}
                      </button>
                    )

                    return (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between sm:block mb-1">
                          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                            Have a coupon code?
                          </p>
                          <div className="sm:hidden">
                            {buttonElement}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={couponInput}
                            onChange={(e) => {
                              setCouponInput(e.target.value)
                              if (couponMessage) setCouponMessage(null)
                            }}
                            placeholder="Enter code"
                            disabled={typedCodeMatchesApplied}
                            className="flex-1 px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-xs uppercase disabled:bg-slate-100 disabled:text-slate-500"
                          />
                          <div className="hidden sm:block">
                            {buttonElement}
                          </div>
                        </div>
                      </div>
                    )
                  })()}
                  {couponMessage && (
                    <p
                      className={`mt-1.5 text-xs font-medium ${couponMessage.type === 'success'
                        ? 'text-emerald-600'
                        : 'text-red-600'
                        }`}
                    >
                      {couponMessage.text}
                    </p>
                  )}
                </div>

                {appliedCoupon && (
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">
                        Discount ({appliedCoupon.percent}%)
                      </span>
                      <span className="font-semibold">
                        − {formatCurrency(discountAmount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-emerald-900 font-bold">
                      <span>Full payment with coupon</span>
                      <span>
                        {formatCurrency(fullPaymentAmount)}{' '}
                        <span className="text-[10px] font-normal text-emerald-700 line-through ml-1">
                          {formatCurrency(ORIGINAL_PRICE)}
                        </span>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    navigate('/bull-eye-checkout', {
                      state: {
                        preAppliedCouponCode: appliedCoupon?.code || null
                      }
                    })
                  }}
                  className="w-full bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-3.5 rounded-lg font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-md text-base text-center"
                >
                  Proceed to Booking
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/download-brochure?productId=1&productName=Bull\'s%20Eye%20Simulator')}
                  className="w-full bg-white text-purple-600 border-2 border-purple-600 py-2.5 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-300 text-sm"
                >
                  Download Brochure
                </button>
              </div>
            </div>

            {/* Collapsible Sections */}
            <div className="space-y-4">
              {/* The Need for Precision */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, precision: !prev.precision }))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    The Need for Precision in Medical Training
                  </h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.precision ? 'rotate-45' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>

                {expandedSections.precision && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <p>
                      Invasive medical procedures — especially in fetal medicine and gynecology — demand exceptional skill, confidence, and accuracy. Yet, most trainees struggle with:
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Limited real-patient exposure</li>
                      <li>Lack of confidence in performing under ultrasound guidance</li>
                      <li>Difficulty mastering hand-eye coordination</li>
                      <li>Unrealistic simulator making it difficult to replicate real life scenario</li>
                      <li>High Cost of Existing Simulators limiting Hands on exposure</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Key Benefits */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, benefits: !prev.benefits }))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Key Benefits
                  </h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.benefits ? 'rotate-45' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>

                {expandedSections.benefits && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Realistic anatomical structure for accurate practice</li>
                      <li>Safe, controlled environment for repeated training</li>
                      <li>Mastery of needle control & depth judgment</li>
                      <li>Enhances ultrasound-guided targeting skills</li>
                      <li>Eliminates patient risk while enabling error correction</li>
                      <li>Boosts confidence before real patient procedures</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, features: !prev.features }))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Features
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
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Real & simulated tumors visible in ultrasound imaging</li>
                      <li>10-12 simulated tumors at different depth.</li>
                      <li>Compatible with real ultrasound probes for live needling</li>
                      <li>Provides haptic feedback to mimic real procedure feel</li>

                    </ul>
                  </div>
                )}
              </div>

              {/* Ideal For */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, ideal: !prev.ideal }))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    This simulator is ideal for:
                  </h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.ideal ? 'rotate-45' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>

                {expandedSections.ideal && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Radiologists and Sonologists</li>
                      <li>Fetal Medicine and OB-GYN Specialists</li>
                      <li>Medical Colleges & Teaching Institutions</li>
                      <li>Simulation Labs and Training Centres</li>
                      <li>Residents, Fellows, and PG Students in Diagnostic Imaging</li>

                    </ul>
                  </div>
                )}
              </div>

              {/* Warranty */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, warranty: !prev.warranty }))}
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
                      Our Bull's Eye Simulator comes with a comprehensive warranty package:
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>12 months manufacturer warranty</li>


                    </ul>
                    <ul>
                      <p className='text-red-500'>*Warranty excludes physical damage such as cuts, punctures, or misuse. Please handle the product as per care guidelines to ensure durability and performance</p>
                    </ul>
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

export default BullEyeOrderPage


