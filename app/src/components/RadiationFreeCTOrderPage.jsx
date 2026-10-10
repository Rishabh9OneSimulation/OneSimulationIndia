// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import ReactPlayer from 'react-player'

// const RadiationFreeCTOrderPage = () => {
//   const navigate = useNavigate()
//   const [currentSlide, setCurrentSlide] = useState(0)
//   const [expandedSections, setExpandedSections] = useState({
//     gantry: false,
//     modules: false,
//     mannequins: false,
//     workstation: false,
//     warranty: false
//   })

//   const slides = [
//     {
//       id: 1,
//       type: 'image',
//       src: "/src/assets/CtSimulator/ctsimulatorimage1.png"
//     },
//     {
//       id: 2,
//       type: 'image',
//       src: "/src/assets/CtSimulator/ctsimulatorimage2.png"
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
//                     className="w-full h-full object-contain"
//                     loading="eager"
//                     decoding="async"
//                     onError={(e) => {
//                       e.target.src = 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Radiation-Free+CT+Simulator'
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
//                         src="/src/assets/CrausalImages/cm6.jpeg" 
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
//                 Radiation-Free CT Simulator
//               </h1>
//               <p className="text-xl text-gray-600 font-bold">
//                 Experience SIMTOM — the revolutionary AI-powered simulator
//               </p>
//             </div>

//             {/* Product Description */}
//             <div className="space-y-4">
//               <ul className="list-disc list-inside space-y-2 text-lg leading-relaxed text-gray-700">
//                 <li>Experience SIMTOM — the revolutionary AI-powered, radiation-free CT Simulator designed for today's healthcare professionals.</li>
//                 <li>Master complex CT procedures safely on ultra-realistic mannequins replicating true human tissue response.</li>
//                 <li>Unlock next-level training that medical colleges and hospitals can't afford to miss — immerse, practice, perfect!</li>
//               </ul>
//             </div>

//             {/* Order Button */}
//             <div>
//               <button 
//                 onClick={() => navigate('/radiation-free-ct-checkout')}
//                 className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
//               >
//                 Order Now
//               </button>
//             </div>

//             {/* Collapsible Sections */}
//             <div className="space-y-4">
//               {/* True-to-Life: CT Gantry and Motorized Table */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, gantry: !prev.gantry}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     True-to-Life: CT Gantry and Motorized Table
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.gantry ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>
                
//                 {expandedSections.gantry && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <div className="space-y-4">
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Authentic CT Gantry with Laser Marking</h4>
//                         <p className="text-gray-700">
//                           The SIMTOM CT Simulator features a realistic CT gantry that can be tilted and adjusted to simulate various scanning positions, allowing trainees to practice patient positioning and technique.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Motorized Table</h4>
//                         <p className="text-gray-700">
//                           The integrated motorized patient table enables precise control over table height and movement, ensuring a true-to-life experience for learners as they navigate the CT scanning process.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Accurate Simulation</h4>
//                         <p className="text-gray-700">
//                           The seamless integration of the gantry and table, along with their adjustable features, creates a highly realistic simulation environment for healthcare professionals to hone their CT scanning skills.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Comprehensive Modules & Integrated LMS */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, modules: !prev.modules}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Comprehensive Modules & Integrated LMS
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.modules ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>
                
//                 {expandedSections.modules && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <div className="space-y-4">
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Diverse Case Studies</h4>
//                         <p className="text-gray-700">
//                           The SIMTOM CT Simulator offers a comprehensive library of pre-recorded CT scan modules, covering a wide range of clinical scenarios. From normal to pathological cases, these high-resolution scans provide learners with a diverse set of experiences to enhance their diagnostic skills.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Customizable Scenarios</h4>
//                         <p className="text-gray-700">
//                           The simulator's software allows instructors to customize and create new CT scan scenarios, ensuring that the training remains relevant and adaptable to the evolving needs of the healthcare industry.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Immersive Learning</h4>
//                         <p className="text-gray-700">
//                           By interacting with these realistic CT scan modules, healthcare professionals can develop a deeper understanding of the imaging process, interpretation techniques, and patient management strategies, all within a safe and controlled environment.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Lifelike Mannequins for Hands-On Practice */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, mannequins: !prev.mannequins}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Lifelike Mannequins for Hands-On Practice
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.mannequins ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>
                
//                 {expandedSections.mannequins && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <div className="space-y-4">
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Adult Mannequin</h4>
//                         <p className="text-gray-700">
//                           The SIMTOM CT Simulator features a life-like adult mannequin with anatomically correct features, enabling trainees to practice CT scanning procedures on a realistic patient model.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Baby Mannequin</h4>
//                         <p className="text-gray-700">
//                           In addition to the adult mannequin, the simulator also includes a baby mannequin, allowing healthcare professionals to gain experience in pediatric CT scanning and patient care.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Realistic Tissue Response</h4>
//                         <p className="text-gray-700">
//                           The mannequins are designed with realistic skin and tissue characteristics, providing a true-to-life experience for learners as they navigate the CT scanning process and interact with the patient models.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Advanced Workstation and Visualization */}
//               <div className="border border-gray-200 rounded-lg">
//                 <button 
//                   onClick={() => setExpandedSections(prev => ({...prev, workstation: !prev.workstation}))}
//                   className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Advanced Workstation and Visualization
//                   </h3>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.workstation ? 'rotate-45' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                   </svg>
//                 </button>
                
//                 {expandedSections.workstation && (
//                   <div className="px-4 pb-4 space-y-3 text-gray-700">
//                     <div className="space-y-4">
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">High-Performance Hardware</h4>
//                         <p className="text-gray-700">
//                           The SIMTOM CT Simulator is equipped with a powerful workstation featuring the latest CPU, high-end GPU, and ample RAM and storage. This advanced hardware ensures seamless performance and the ability to handle complex simulations and data processing.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Large Display Monitor</h4>
//                         <p className="text-gray-700">
//                           The simulator's 42-inch 4K display monitor provides a clear and immersive visualization of CT scans, allowing trainees to examine and interpret the images with exceptional detail and clarity.
//                         </p>
//                       </div>
                      
//                       <div>
//                         <h4 className="font-semibold text-gray-900 mb-2">Realistic Sound Effects</h4>
//                         <p className="text-gray-700">
//                           The SIMTOM CT Simulator's amplified speaker system, complete with a subwoofer, generates realistic scanner noise and vibrations, further enhancing the immersive learning experience for healthcare professionals.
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

// export default RadiationFreeCTOrderPage 








import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ReactPlayer from 'react-player'
// Import images properly for production build
import ctSimulatorImage1 from '../assets/CtSimulator/ctsimulatorimage1.png'
import ctSimulatorImage2 from '../assets/CtSimulator/ctsimulatorimage2.png'
import videoThumbnail from '../assets/CrausalImages/cm6.jpg'

const RadiationFreeCTOrderPage = () => {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expandedSections, setExpandedSections] = useState({
    gantry: false,
    modules: false,
    mannequins: false,
    workstation: false,
    warranty: false
  })

  const slides = [
    {
      id: 1,
      type: 'image',
      src: ctSimulatorImage1
    },
    {
      id: 2,
      type: 'image',
      src: ctSimulatorImage2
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
                    className="w-full h-full object-contain"
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Radiation-Free+CT+Simulator'
                    }}
                  />
                )}
                
                {/* Navigation Arrows */}
                <button 
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15.75 19.5L8.25 12l7.5-7.5"/>
                  </svg>
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 transition-colors rounded-full p-2"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
                  </svg>
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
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
                          <path d="M8 5v14l11-7z"/>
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
                Radiation-Free CT Simulator
              </h1>
              <p className="text-xl text-gray-600 font-bold">
                Experience SIMTOM — the revolutionary AI-powered simulator
              </p>
            </div>

            {/* Product Description */}
            <div className="space-y-4">
              <ul className="list-disc list-inside space-y-2 text-lg leading-relaxed text-gray-700">
                <li>Experience SIMTOM — the revolutionary AI-powered, radiation-free CT Simulator designed for today's healthcare professionals.</li>
                <li>Master complex CT procedures safely on ultra-realistic mannequins replicating true human tissue response.</li>
                <li>Unlock next-level training that medical colleges and hospitals can't afford to miss — immerse, practice, perfect!</li>
              </ul>
            </div>

            {/* Order Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/radiation-free-ct-checkout')}
                className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
              >
                Order Now
              </button>
              <button 
                onClick={() => navigate('/download-brochure?productId=3&productName=Radiation-Free%20CT%20Simulator')}
                className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-300 text-lg"
              >
                Download Brochure
              </button>
            </div>

            {/* Collapsible Sections */}
            <div className="space-y-4">
              {/* True-to-Life: CT Gantry and Motorized Table */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, gantry: !prev.gantry}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    True-to-Life: CT Gantry and Motorized Table
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.gantry ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.gantry && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Authentic CT Gantry with Laser Marking</h4>
                        <p className="text-gray-700">
                          The SIMTOM CT Simulator features a realistic CT gantry that can be tilted and adjusted to simulate various scanning positions, allowing trainees to practice patient positioning and technique.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Motorized Table</h4>
                        <p className="text-gray-700">
                          The integrated motorized patient table enables precise control over table height and movement, ensuring a true-to-life experience for learners as they navigate the CT scanning process.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Accurate Simulation</h4>
                        <p className="text-gray-700">
                          The seamless integration of the gantry and table, along with their adjustable features, creates a highly realistic simulation environment for healthcare professionals to hone their CT scanning skills.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Comprehensive Modules & Integrated LMS */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, modules: !prev.modules}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Comprehensive Modules & Integrated LMS
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.modules ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.modules && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Diverse Case Studies</h4>
                        <p className="text-gray-700">
                          The SIMTOM CT Simulator offers a comprehensive library of pre-recorded CT scan modules, covering a wide range of clinical scenarios. From normal to pathological cases, these high-resolution scans provide learners with a diverse set of experiences to enhance their diagnostic skills.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Customizable Scenarios</h4>
                        <p className="text-gray-700">
                          The simulator's software allows instructors to customize and create new CT scan scenarios, ensuring that the training remains relevant and adaptable to the evolving needs of the healthcare industry.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Immersive Learning</h4>
                        <p className="text-gray-700">
                          By interacting with these realistic CT scan modules, healthcare professionals can develop a deeper understanding of the imaging process, interpretation techniques, and patient management strategies, all within a safe and controlled environment.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Lifelike Mannequins for Hands-On Practice */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, mannequins: !prev.mannequins}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Lifelike Mannequins for Hands-On Practice
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.mannequins ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.mannequins && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Adult Mannequin</h4>
                        <p className="text-gray-700">
                          The SIMTOM CT Simulator features a life-like adult mannequin with anatomically correct features, enabling trainees to practice CT scanning procedures on a realistic patient model.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Baby Mannequin</h4>
                        <p className="text-gray-700">
                          In addition to the adult mannequin, the simulator also includes a baby mannequin, allowing healthcare professionals to gain experience in pediatric CT scanning and patient care.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Realistic Tissue Response</h4>
                        <p className="text-gray-700">
                          The mannequins are designed with realistic skin and tissue characteristics, providing a true-to-life experience for learners as they navigate the CT scanning process and interact with the patient models.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Advanced Workstation and Visualization */}
              <div className="border border-gray-200 rounded-lg">
                <button 
                  onClick={() => setExpandedSections(prev => ({...prev, workstation: !prev.workstation}))}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    Advanced Workstation and Visualization
                  </h3>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.workstation ? 'rotate-45' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                
                {expandedSections.workstation && (
                  <div className="px-4 pb-4 space-y-3 text-gray-700">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">High-Performance Hardware</h4>
                        <p className="text-gray-700">
                          The SIMTOM CT Simulator is equipped with a powerful workstation featuring the latest CPU, high-end GPU, and ample RAM and storage. This advanced hardware ensures seamless performance and the ability to handle complex simulations and data processing.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Large Display Monitor</h4>
                        <p className="text-gray-700">
                          The simulator's 42-inch 4K display monitor provides a clear and immersive visualization of CT scans, allowing trainees to examine and interpret the images with exceptional detail and clarity.
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Realistic Sound Effects</h4>
                        <p className="text-gray-700">
                          The SIMTOM CT Simulator's amplified speaker system, complete with a subwoofer, generates realistic scanner noise and vibrations, further enhancing the immersive learning experience for healthcare professionals.
                        </p>
                      </div>
                    </div>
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

export default RadiationFreeCTOrderPage 