// import React, { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'


// const Content0 = () => {
//   const navigate = useNavigate()
//   const [currentCardIndex, setCurrentCardIndex] = useState(0)
//   const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0)

//   const cards = [
//     {
//       title: "Radiology Series",
//       subtitle: "Surgical Training Technologies for Advanced Diagnosis",
//       image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
//     },
//     {
//       title: "Fetal Series",
//       subtitle: "Surgical Training Technologies for Fetal Procedures",
//       image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
//     },
//     {
//       title: "Obstetrics Series",
//       subtitle: "Surgical Training Technologies for Obstetric Care",
//       image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
//     },
//     {
//       title: "Skill Series",
//       subtitle: "Surgical Training Technologies for Medical Proficiency",
//       image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
//     }
//   ]

//   // Auto switch cards every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentCardIndex((prevIndex) => (prevIndex + 1) % cards.length)
//     }, 4000)

//     return () => clearInterval(interval)
//   }, [cards.length])

//   return (
//     <section id="content0-section" className="w-full py-16 bg-white">
//       <div className="max-w-screen-xl mx-auto px-4">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <h2 className="text-sm md:text-base  tracking-widest font-semibold mb-4" style={{color: '#23c8d2'}}>
//             NO STRESS, WE'LL HANDLE EVERYTHING
//           </h2>
//           <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 font-bold mb-6 leading-tight">
//             Built To Mirror Your Real-World Challenges
//           </h1>
//           <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
//           From consultation to installation, OneSimulation ensures a seamless setup of your advanced simulation lab — tailored to your specialty and training goals.
//           </p>
//         </div>

//         {/* Cards Carousel */}
//         <div className="relative">
//           {/* Left Arrow */}
//           <button
//             onClick={() => setCurrentCarouselIndex((prev) => (prev === 0 ? 1 : prev - 1))}
//             className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-gray-800 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200"
//             aria-label="Previous cards"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//             </svg>
//           </button>

//           {/* Right Arrow */}
//           <button
//             onClick={() => setCurrentCarouselIndex((prev) => (prev === 1 ? 0 : prev + 1))}
//             className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-gray-800 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200"
//             aria-label="Next cards"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//             </svg>
//           </button>

//           {/* Carousel Container */}
//           <div className="overflow-hidden mx-12">
//             <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentCarouselIndex * 100}%)` }}>

//               {/* First Set of Cards */}
//               <div className="w-full flex-shrink-0">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//                   {/* Bull's Eye Simulator */}
//                   <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
//                     <h3 className="text-3xl mb-6 poppins-bold" style={{color: '#8b48ea', fontFamily: 'Arial, sans-serif', fontWeight: 500}}>
//                       Bull's Eye Simulator
//                     </h3>
//                     <p className="text-gray-600 opacity-75 text-base leading-relaxed mb-8 flex-grow poppins-regular" style={{fontFamily: 'Arial, sans-serif', fontWeight: 400}}>
//                     Whether you're a trainee learning needling techniques or an educator training the next generation — Bull's Eye helps you target success with precision.
//                     </p>
//                     <button 
//                     onClick={() => navigate('/bull-eye-order')}
//                     className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{fontFamily: 'Arial, sans-serif', fontWeight: 600}}>
//                       Get It Now

//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </button>
//                   </div>

//                   {/* Fetal Therapy Skill Lab */}
//                   <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
//                     <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{fontFamily: 'Arial, sans-serif', fontWeight: 500}}>
//                       Fetal Therapy Skill Lab
//                     </h3>
//                     <p className="text-gray-600 text-base opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{fontFamily: 'Arial, sans-serif', fontWeight: 400}}>
//                     Invest in a Fetal Therapy Skill Lab to elevate your center with advanced simulation for safe and effective prenatal intervention training.
//                     </p>
//                     <button
//                     onClick={() => navigate('/fetal-therapy-order')}
//                      className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{fontFamily: 'Arial, sans-serif', fontWeight: 600}}>
//                       Get It Now
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </button>
//                   </div>

//                   {/* Radiation-Free CT Simulator */}
//                   <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
//                     <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{fontFamily: 'Arial, sans-serif', fontWeight: 500}}>
//                       Radiation-Free CT Simulator
//                     </h3>
//                     <p className="text-gray-600 text-base  opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{fontFamily: 'Arial, sans-serif', fontWeight: 400}}>
//                     Next-gen AI-based CT simulator for safe, repeatable training without any exposure risk — perfect for radiographers and imaging radiologist.
//                     </p>
//                     <button 
//                     onClick={() => navigate('/radiation-free-ct-order')}
//                     className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{fontFamily: 'Arial, sans-serif', fontWeight: 600}}>
//                       Get It Now
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </button>
//                   </div>

//                   {/* MSK Intervention Series  */}
//                   <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
//                     <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{fontFamily: 'Arial, sans-serif', fontWeight: 500}}>
//                       MSK Intervention Series
//                     </h3>
//                     <p className="text-gray-600 text-base  opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{fontFamily: 'Arial, sans-serif', fontWeight: 400}}>
//                     The MSK Intervention Series is a comprehensive suite of simulators designed to train healthcare professionals in the management of musculoskeletal conditions.
//                     </p>
//                     <button 
//                     onClick={() => navigate('/book-a-demo')}
//                     className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{fontFamily: 'Arial, sans-serif', fontWeight: 600}}>
//                       Get It Now
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </button>
//                   </div>

//                 </div>
//               </div>

//               {/* Second Set of Cards */}
//               <div className="w-full flex-shrink-0">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//                   {/* Gynae Intervention Lab */}
//                   <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
//                     <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{fontFamily: 'Arial, sans-serif', fontWeight: 500}}>
//                       Gynae Intervention Lab
//                     </h3>
//                     <p className="text-gray-600 text-base opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{fontFamily: 'Arial, sans-serif', fontWeight: 400}}>
//                     Advanced simulation lab designed to train healthcare professionals in gynecological procedures with realistic scenarios and hands-on practice for better patient outcomes.
//                     </p>
//                     <button 
//                     onClick={() => navigate('/book-a-demo')}
//                     className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{fontFamily: 'Arial, sans-serif', fontWeight: 600}}>
//                       Get It Now
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </button>
//                   </div>

//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* Skill Lab Section */}
//         <div className="mt-20">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">

//             {/* Left Content Block */}
//             <div className="space-y-6">
//               <h1 className="text-xl md:text-2xl lg:text-3xl font-medium text-black leading-tight">
//                 Explore Specialized Excellence: Simulator Solutions Tailored to Every Discipline
//               </h1>

//               <div className="space-y-4">
//                 <p className="text-sm opacity-65 leading-relaxed text-black">
//                 Every medical specialization demands precise skills and targeted training. ONE Simulation's comprehensive simulator solutions are thoughtfully designed to meet the unique requirements of disciplines like Radiology, Gynecology, Surgery, and more. Our tailored simulators combine cutting-edge technology with realistic clinical scenarios, empowering healthcare professionals and trainees to perfect their expertise with unmatched confidence.
//                 </p>
//               </div>

//               <div className="space-y-4">
//                 <p className="text-lg font-semibold text-black">
//                 Ready to elevate your training? 
//                 </p>
//                 <button
//                 onClick={() => navigate('/product-list')}
//                  className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-teal-600 hover:to-purple-700 transition-all duration-300 shadow-lg">
//                   Explore Our Solutions 
//                 </button>
//               </div>
//             </div>

//             {/* Right Content Block - Cards */}
//             <div className="relative">
//               <div 
//                 className="bg-gradient-to-br from-[#020d1f] to-[#0f1f46] rounded-3xl overflow-hidden w-96 text-white shadow-lg flex flex-col min-h-[450px] relative shrink-0"
//                 style={{
//                   backgroundImage: `url(${cards[currentCardIndex].image})`,
//                   backgroundSize: 'cover',
//                   backgroundPosition: 'right center',
//                 }}
//               >
//                 {/* Content container with gradient overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-r from-[#020d1f] via-[#0a1833dd] to-transparent p-8 flex flex-col">
//                   {/* Title at top-left */}
//                   <h3 className="text-4xl md:text-5xl font-semibold mb-3 mt-8">
//                     {cards[currentCardIndex].title}
//                   </h3>

//                   {/* Subtitle */}
//                   <div className="max-w-[70%]">
//                     <p className="text-white text-xl md:text-2xl font-light leading-tight">
//                       {cards[currentCardIndex].subtitle}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Radio Buttons for Navigation */}
//                 <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
//                   {cards.map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => setCurrentCardIndex(index)}
//                       className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                         index === currentCardIndex 
//                           ? 'bg-white' 
//                           : 'bg-gray-500 hover:bg-gray-400'
//                       }`}
//                       aria-label={`Go to ${cards[index].title}`}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>


//     </section>
//   )
// }

// export default Content0












import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


const Content0 = () => {
  const navigate = useNavigate()
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0)

  const cards = [
    {
      title: "Radiology Series",
      subtitle: "Surgical Training Technologies for Advanced Diagnosis",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
    },
    {
      title: "Fetal Series",
      subtitle: "Surgical Training Technologies for Fetal Procedures",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
    },
    {
      title: "Obstetrics Series",
      subtitle: "Surgical Training Technologies for Obstetric Care",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
    },
    {
      title: "Skill Series",
      subtitle: "Surgical Training Technologies for Medical Proficiency",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000"
    }
  ]

  // Auto switch cards every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCardIndex((prevIndex) => (prevIndex + 1) % cards.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [cards.length])

  return (
    <section id="content0-section" className="w-full py-16 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-sm md:text-base  tracking-widest font-semibold mb-4" style={{ color: '#23c8d2' }}>
            NO STRESS, WE'LL HANDLE EVERYTHING
          </h2>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 font-bold mb-6 leading-tight">
            Built To Mirror Your Real-World Challenges
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            From consultation to installation, OneSimulation ensures a seamless setup of your advanced simulation lab — tailored to your specialty and training goals.
          </p>
        </div>

        {/* Cards Carousel */}
        {false && (
        <div className="hidden md:block relative">
          {/* Left Arrow */}
          <button
            onClick={() => setCurrentCarouselIndex((prev) => (prev === 0 ? 1 : prev - 1))}
            className="cursor-pointer hidden md:block absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-gray-800 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200"
            aria-label="Previous cards"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => setCurrentCarouselIndex((prev) => (prev === 1 ? 0 : prev + 1))}
            className="cursor-pointer absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-gray-800 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200"
            aria-label="Next cards"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden mx-12">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentCarouselIndex * 100}%)` }}>

              {/* First Set of Cards */}
              <div className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                  {/* Bull's Eye Simulator */}
                  <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
                    <h3 className="text-3xl mb-6 poppins-bold" style={{ color: '#8b48ea', fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
                      Bull's Eye Simulator
                    </h3>
                    <p className="text-gray-600 opacity-75 text-base leading-relaxed mb-8 flex-grow poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
                      Whether you're a trainee learning needling techniques or an educator training the next generation — Bull's Eye helps you target success with precision.
                    </p>
                    <button
                      onClick={() => navigate('/bull-eye-order')}
                      className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}>
                      Get It Now

                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Fetal Therapy Skill Lab */}
                  <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
                    <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
                      Fetal Therapy Skill Lab
                    </h3>
                    <p className="text-gray-600 text-base opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
                      Invest in a Fetal Therapy Skill Lab to elevate your center with advanced simulation for safe and effective prenatal intervention training.
                    </p>
                    <button
                      onClick={() => navigate('/fetal-therapy-order')}
                      className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}>
                      Get It Now
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Radiation-Free CT Simulator */}
                  <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
                    <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
                      Radiation-Free CT Simulator
                    </h3>
                    <p className="text-gray-600 text-base  opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
                      Next-gen AI-based CT simulator for safe, repeatable training without any exposure risk — perfect for radiographers and imaging radiologist.
                    </p>
                    <button
                      onClick={() => navigate('/radiation-free-ct-order')}
                      className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}>
                      Get It Now
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* MSK Intervention Series  */}
                  <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
                    <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
                      MSK Intervention Series
                    </h3>
                    <p className="text-gray-600 text-base  opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
                      The MSK Intervention Series is a comprehensive suite of simulators designed to train healthcare professionals in the management of musculoskeletal conditions.
                    </p>
                    <button
                      onClick={() => navigate('/msk-intervention-order')}
                      className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}>
                      Get It Now
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                </div>
              </div>

              {/* Second Set of Cards */}
              <div className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                  {/* Gynae Intervention Lab */}
                  <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
                    <h3 className="text-3xl mb-6 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
                      Gynae Intervention Lab
                    </h3>
                    <p className="text-gray-600 text-base opacity-75 leading-relaxed mb-8 flex-grow poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
                      Advanced simulation lab designed to train healthcare professionals in gynecological procedures with realistic scenarios and hands-on practice for better patient outcomes.
                    </p>
                    <button
                      onClick={() => navigate('/book-a-demo')}
                      className="bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}>
                      Get It Now
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* B.R.E.V.A Simulator */}
                  <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col min-h-[300px] hover:bg-[#f2fcfe]">
                    <h3 className="text-3xl mb-6 poppins-bold" style={{ color: '#8b48ea', fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
                      B.R.E.V.A Simulator
                    </h3>
                    <p className="text-gray-600 opacity-75 text-base leading-relaxed mb-8 flex-grow poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
                      Ultrasound-compatible breast biopsy training tool with high-fidelity haptic feedback. Master real-time needling and lesion targeting safely.
                    </p>
                    <button
                      onClick={() => navigate('/brava-order')}
                      className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-6 py-4 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 poppins-semibold" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}>
                      Get It Now
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
        )}

        {/* Mobile View - Vertical stack of cards (hidden on desktop/tablet) */}
        {false && (
        <div className="block md:hidden space-y-6">

          {/* Bull's Eye Simulator */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col">
            <h3 className="text-2xl mb-3 poppins-bold" style={{ color: '#8b48ea', fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
              Bull's Eye Simulator
            </h3>
            <p className="text-gray-600 opacity-75 text-sm leading-relaxed mb-5 poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
              Whether you're a trainee learning needling techniques or an educator training the next generation — Bull's Eye helps you target success with precision.
            </p>
            <button
              onClick={() => navigate('/bull-eye-order')}
              className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-5 py-3.5 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 poppins-semibold text-sm w-full"
              style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}
            >
              Get It Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Fetal Therapy Skill Lab */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col">
            <h3 className="text-2xl mb-3 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
              Fetal Therapy Skill Lab
            </h3>
            <p className="text-gray-600 opacity-75 text-sm leading-relaxed mb-5 poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
              Invest in a Fetal Therapy Skill Lab to elevate your center with advanced simulation for safe and effective prenatal intervention training.
            </p>
            <button
              onClick={() => navigate('/fetal-therapy-order')}
              className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-5 py-3.5 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 poppins-semibold text-sm w-full"
              style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}
            >
              Get It Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Radiation-Free CT Simulator */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col">
            <h3 className="text-2xl mb-3 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
              Radiation-Free CT Simulator
            </h3>
            <p className="text-gray-600 opacity-75 text-sm leading-relaxed mb-5 poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
              Next-gen AI-based CT simulator for safe, repeatable training without any exposure risk — perfect for radiographers and imaging radiologist.
            </p>
            <button
              onClick={() => navigate('/radiation-free-ct-order')}
              className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-5 py-3.5 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 poppins-semibold text-sm w-full"
              style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}
            >
              Get It Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* MSK Intervention Series */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col">
            <h3 className="text-2xl mb-3 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
              MSK Intervention Series
            </h3>
            <p className="text-gray-600 opacity-75 text-sm leading-relaxed mb-5 poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
              The MSK Intervention Series is a comprehensive suite of simulators designed to train healthcare professionals in the management of musculoskeletal conditions.
            </p>
            <button
              onClick={() => navigate('/msk-intervention-order')}
              className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-5 py-3.5 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 poppins-semibold text-sm w-full"
              style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}
            >
              Get It Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Gynae Intervention Lab */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col">
            <h3 className="text-2xl mb-3 poppins-bold text-purple-600" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
              Gynae Intervention Lab
            </h3>
            <p className="text-gray-600 opacity-75 text-sm leading-relaxed mb-5 poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
              Advanced simulation lab designed to train healthcare professionals in gynecological procedures with realistic scenarios and hands-on practice for better patient outcomes.
            </p>
            <button
              onClick={() => navigate('/book-a-demo')}
              className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-5 py-3.5 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 poppins-semibold text-sm w-full"
              style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}
            >
              Get It Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* B.R.E.V.A Simulator */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col">
            <h3 className="text-2xl mb-3 poppins-bold" style={{ color: '#8b48ea', fontFamily: 'Arial, sans-serif', fontWeight: 500 }}>
              B.R.E.V.A Simulator
            </h3>
            <p className="text-gray-600 opacity-75 text-sm leading-relaxed mb-5 poppins-regular" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 400 }}>
              Ultrasound-compatible breast biopsy training tool with high-fidelity haptic feedback. Master real-time needling and lesion targeting safely.
            </p>
            <button
              onClick={() => navigate('/brava-order')}
              className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-5 py-3.5 rounded-lg hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 poppins-semibold text-sm w-full"
              style={{ fontFamily: 'Arial, sans-serif', fontWeight: 600 }}
            >
              Get It Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>
        )}

        {/* Skill Lab Section */}
        <div className="mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-32 items-center">

            {/* Left Content Block */}
            <div className="space-y-6">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-black leading-tight">
                Explore Specialized Excellence: Simulator Solutions Tailored to Every Discipline
              </h2>

              <div className="space-y-4">
                <p className="text-sm opacity-65 leading-relaxed text-black">
                  Every medical specialization demands precise skills and targeted training. ONE Simulation's comprehensive simulator solutions are thoughtfully designed to meet the unique requirements of disciplines like Radiology, Gynecology, Surgery, and more. Our tailored simulators combine cutting-edge technology with realistic clinical scenarios, empowering healthcare professionals and trainees to perfect their expertise with unmatched confidence.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-lg font-semibold text-black">
                  Ready to elevate your training?
                </p>
                <button
                  onClick={() => navigate('/product-list')}
                  className="cursor-pointer bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-4 rounded-lg font-semibold hover:from-teal-600 hover:to-purple-700 transition-all duration-300 shadow-lg">
                  Explore Our Solutions
                </button>
              </div>
            </div>

            {/* Right Content Block - Cards */}
            <div className="relative">
              <div
                className="bg-gradient-to-br from-[#020d1f] to-[#0f1f46] rounded-3xl overflow-hidden w-full max-w-96 text-white shadow-lg flex flex-col min-h-[450px] relative shrink-0"
                style={{
                  backgroundImage: `url(${cards[currentCardIndex].image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'right center',
                }}
              >
                {/* Content container with gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#020d1f] via-[#0a1833dd] to-transparent p-8 flex flex-col">
                  {/* Title at top-left */}
                  <h3 className="text-4xl md:text-5xl font-semibold mb-3 mt-8">
                    {cards[currentCardIndex].title}
                  </h3>

                  {/* Subtitle */}
                  <div className="max-w-[70%]">
                    <p className="text-white text-xl md:text-2xl font-light leading-tight">
                      {cards[currentCardIndex].subtitle}
                    </p>
                  </div>
                </div>

                {/* Radio Buttons for Navigation */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
                  {cards.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentCardIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentCardIndex
                        ? 'bg-white'
                        : 'bg-gray-500 hover:bg-gray-400'
                        }`}
                      aria-label={`Go to ${cards[index].title}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


    </section>
  )
}

export default Content0
