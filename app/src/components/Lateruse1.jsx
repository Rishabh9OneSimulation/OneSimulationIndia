// import React, { useState, useRef, useEffect } from "react";

// const cards = [
//   {
//     title: "Radiology Series",
//     subtitle: "Surgical Training Technologies for Advanced Diagnosis",
//     img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=1000",
//   },
//   {
//     title: "Fetal Series",
//     subtitle: "Surgical Training Technologies for Fetal Procedures",
//     img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000",
//   },
//   {
//     title: "Obstetrics Series",
//     subtitle: "Surgical Training Technologies for Obstetric Care",
//     img: "https://images.unsplash.com/photo-1632053003385-ea600c654336?q=80&w=1000",
//   },
//   {
//     title: "Skill Series",
//     subtitle: "Surgical Training Technologies for Medical Proficiency",
//     img: "https://images.unsplash.com/photo-1582560475093-ba66accbc953?q=80&w=1000",
//   },
// ];

// const visibleCards = 3;
// const cardWidth = 320; // w-80 in px
// const gap = 24; // gap-6 in px
// const totalCards = cards.length;
// const totalWindows = totalCards - visibleCards + 1;
// const windowWidth = visibleCards * cardWidth + (visibleCards - 1) * gap;

// const Content1 = () => {
//   const [windowIdx, setWindowIdx] = useState(0);
//   const sectionRef = useRef(null);
//   const [hasAutoSlid, setHasAutoSlid] = useState(false);

//   useEffect(() => {
//     const observer = new window.IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting && !hasAutoSlid) {
//           setWindowIdx(1);
//           setHasAutoSlid(true);
//         }
//       },
//       { threshold: 0.3 }
//     );
//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => observer.disconnect();
//   }, [hasAutoSlid]);

//   // Calculate translateX in px
//   const translateX = windowIdx * (cardWidth + gap);

//   return (
//     <section ref={sectionRef} className="py-16 bg-white">
//       <h2 className="text-5xl md:text-6xl font-extralight tracking-tight text-center text-black leading-tight mb-2">
//         Our <span className="font-semibold">Cutting-Edge</span> Solutions
//       </h2>
//       <div className="w-100 h-1 bg-blue-500 mx-auto mb-8 rounded"></div>
//       <div className="flex justify-center items-center">
//         {/* Left Arrow */}
//         <button 
//           onClick={() => setWindowIdx((idx) => Math.max(0, idx - 1))}
//           disabled={windowIdx === 0}
//           className={`mr-2 p-2 rounded-full bg-white border border-gray-300 shadow hover:bg-gray-100 text-2xl flex items-center justify-center transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed`}
//           aria-label="Previous"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
//           </svg>
//         </button>
//         <div className={`relative`} style={{ width: `${windowWidth}px`, maxWidth: '100%', overflow: 'hidden' }}>
//           <div
//             className="flex gap-6 transition-transform duration-500"
//             style={{ transform: `translateX(-${translateX}px)` }}
//           >
//             {cards.map((card, i) => (
//               <div
//                 key={card.title}
//                 className="bg-gradient-to-br from-[#020d1f] to-[#0f1f46] rounded-3xl overflow-hidden w-80 text-white shadow-lg flex flex-col min-h-[380px] relative shrink-0"
//                 style={{
//                   backgroundImage: `url(${card.img})`,
//                   backgroundSize: 'cover',
//                   backgroundPosition: 'right center',
//                 }}
//               >
//                 {/* Content container with gradient overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-r from-[#020d1f] via-[#0a1833dd] to-transparent p-8 flex flex-col">
//                   {/* Title at top-left */}
//                   <h3 className="text-4xl md:text-5xl font-semibold mb-3 mt-8">
//                     {card.title}
//                   </h3>
                  
//                   {/* Subtitle (not paragraph) */}
//                   <div className="max-w-[70%]">
//                     <p className="text-white text-xl md:text-2xl font-light leading-tight">
//                       {card.subtitle}
//                     </p>
//                   </div>
                  
//                   {/* Discover More Button */}
//                   <div className="mt-8">
                    
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//         {/* Right Arrow */}
//         <button
//           onClick={() => setWindowIdx((idx) => Math.min(totalWindows - 1, idx + 1))}
//           disabled={windowIdx === totalWindows - 1}
//           className={`ml-2 p-2 rounded-full bg-white border border-gray-300 shadow hover:bg-gray-100 text-2xl flex items-center justify-center transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed`}
//           aria-label="Next"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
//           </svg>
//         </button>
//       </div>
//       {/* Pagination Dots */}
//       <div className="flex justify-center mt-6 gap-2">
//         {Array.from({ length: totalWindows }).map((_, idx) => (
//           <button
//             key={idx}
//             onClick={() => setWindowIdx(idx)}
//             className={`w-3 cursor-pointer h-3 rounded-full transition
//               ${windowIdx === idx ? 'bg-gray-500' : 'bg-gray-200'}`}
//             aria-label={`Show cards ${idx + 1} to ${idx + visibleCards}`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Content1;
