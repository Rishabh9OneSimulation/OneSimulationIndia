// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import ReactPlayer from 'react-player'

// const SutureMimixOrderPage = () => {
//   const navigate = useNavigate()
//   const [currentSlide, setCurrentSlide] = useState(0)
//   const [expandedSections, setExpandedSections] = useState({
//     transforming: false,
//     benefits: false,
//     warranty: false
//   })

//   const slides = [
//     {
//       id: 1,
//       type: 'image',
//       src: "/src/assets/SuturePadPage/supture-img1.webp"
//     },
//     {
//       id: 2,
//       type: 'image',
//       src: "/src/assets/SuturePadPage/supture-img2.webp"
//     },
//     {
//       id: 3,
//       type: 'image',
//       src: "/src/assets/SuturePadPage/supture-img3.webp"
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
//                     url={slides[currentSlide].src}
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
//                     className="w-full h-full object-contain bg-white"
//                     loading="eager"
//                     decoding="async"
//                     onError={(e) => {
//                       e.target.src = 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Suture+Mimix'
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
//                         src="/src/assets/CrausalImages/cm10.jpg" 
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
//                       className="w-full h-full object-contain bg-white"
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
//                 Suture Mimix
//               </h1>
//               <p className="text-xl text-gray-600 font-bold">
//                 Precision in Every Stitch, Confidence in every Suture
//               </p>
//             </div>

//             {/* Product Description */}
//             <div className="space-y-4">
//               <p className="text-lg leading-relaxed text-gray-700">
//                 Suture Mimix is a revolutionary surgical training simulator designed to enhance suturing skills and techniques. This advanced simulator provides realistic tissue feel and authentic suturing experience for medical professionals and students.
//               </p>
//             </div>

//             {/* Order Button */}
//             <div>
//               <button 
//                 onClick={() => navigate('/suture-mimix-checkout')}
//                 className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
//               >
//                 Order Now
//               </button>
//             </div>

//             {/* Collapsible Sections */}
//             <div className="space-y-4">
//               {/* Transforming Homes, Defining Lifestyles */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, transforming: !prev.transforming}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Transforming Homes, Defining Lifestyles
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.transforming ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>

//                 {expandedSections.transforming && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <div className="space-y-4">
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Realistic Feel</h4>
//                         <p className="text-gray-700">
//                           Mimics human tissue with layered, skin-like texture, giving you the closest experience to actual surgery.
//                         </p>
//                       </div>

//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Durable & Reusable</h4>
//                         <p className="text-gray-700">
//                           Crafted from high-quality materials that can withstand multiple suturing sessions, saving you time and money.
//                         </p>
//                       </div>

//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Enhanced Learning Experience</h4>
//                         <p className="text-gray-700">
//                           With realistic tactile feedback and ease of use, our suturing pad allows for a faster learning curve, helping you perfect your skills before performing on real patients.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Benefits of the Simulator */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, benefits: !prev.benefits}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Benefits of the Simulator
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
//                     <div className="space-y-4">
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Reduces Patient Risk</h4>
//                         <p className="text-gray-700">
//                           Practice in a simulated environment.
//                         </p>
//                       </div>

//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Enhances Procedural Accuracy</h4>
//                         <p className="text-gray-700">
//                           Confidence before real-life applications.
//                         </p>
//                       </div>

//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Supports Medical Education Programs</h4>
//                         <p className="text-gray-700">
//                           Hands-on Practical's.
//                         </p>
//                       </div>

//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Ideal for Student and Residency Training</h4>
//                         <p className="text-gray-700">
//                           Simulate real-life surgical scenarios with our suturing pad – the ideal tool for students and residents to perfect their skills before stepping into the operating room.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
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
//                     <div className="space-y-4">
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">12 Months</h4>
//                       </div>

//                       <div>
//                         <p className='text-red-500'>*Warranty excludes physical damage such as cuts, punctures, or misuse. Please handle the product as per care guidelines to ensure durability and performance</p>
//                       </div>
//                     </div>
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

// export default SutureMimixOrderPage 

















import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ReactPlayer from 'react-player'
// Import images properly for production build
import sutureImg1 from '../assets/SuturePadPage/supture-img1.webp'
import sutureImg2 from '../assets/SuturePadPage/supture-img2.webp'
import sutureImg3 from '../assets/SuturePadPage/supture-img3.webp'
import videoThumbnail from '../assets/CrausalImages/cm10.jpg'

const SutureMimixOrderPage = () => {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expandedSections, setExpandedSections] = useState({
    transforming: false,
    benefits: false,
    warranty: false
  })

  const slides = [
    {
      id: 1,
      type: 'image',
      src: sutureImg1
    },
    {
      id: 2,
      type: 'image',
      src: sutureImg2
    },
    {
      id: 3,
      type: 'image',
      src: sutureImg3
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
                {slides[currentSlide].type === 'video' ? (
                  <ReactPlayer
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
                    className="w-full h-full object-contain bg-white"
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Suture+Mimix'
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
                  {slide.type === 'video' ? (
                    <>
                      <img
                        src={videoThumbnail}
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
                      className="w-full h-full object-contain bg-white"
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
                Suture Mimix
              </h1>
              <p className="text-xl text-gray-600 font-bold">
                Precision in Every Stitch, Confidence in every Suture
              </p>
            </div>

            {/* Product Description */}
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-gray-700">
                Suture Mimix is a revolutionary surgical training simulator designed to enhance suturing skills and techniques. This advanced simulator provides realistic tissue feel and authentic suturing experience for medical professionals and students.
              </p>
            </div>

            {/* Order Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/suture-mimix-checkout')}
                className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
              >
                Order Now
              </button>
              <button
                onClick={() => navigate('/download-brochure?productId=4&productName=Suture%20MIMIX')}
                className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-300 text-lg"
              >
                Download Brochure
              </button>
            </div>

            {/* Collapsible Sections */}
            <div className="space-y-4">
              {/* Transforming Homes, Defining Lifestyles */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, transforming: !prev.transforming }))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Transforming Homes, Defining Lifestyles
                  </h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.transforming ? 'rotate-45' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>

                {expandedSections.transforming && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Realistic Feel</h4>
                        <p className="text-gray-700">
                          Mimics human tissue with layered, skin-like texture, giving you the closest experience to actual surgery.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Durable & Reusable</h4>
                        <p className="text-gray-700">
                          Crafted from high-quality materials that can withstand multiple suturing sessions, saving you time and money.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Enhanced Learning Experience</h4>
                        <p className="text-gray-700">
                          With realistic tactile feedback and ease of use, our suturing pad allows for a faster learning curve, helping you perfect your skills before performing on real patients.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Benefits of the Simulator */}
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, benefits: !prev.benefits }))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Benefits of the Simulator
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
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Reduces Patient Risk</h4>
                        <p className="text-gray-700">
                          Practice in a simulated environment.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Enhances Procedural Accuracy</h4>
                        <p className="text-gray-700">
                          Confidence before real-life applications.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Supports Medical Education Programs</h4>
                        <p className="text-gray-700">
                          Hands-on Practical's.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Ideal for Student and Residency Training</h4>
                        <p className="text-gray-700">
                          Simulate real-life surgical scenarios with our suturing pad – the ideal tool for students and residents to perfect their skills before stepping into the operating room.
                        </p>
                      </div>
                    </div>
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

export default SutureMimixOrderPage 