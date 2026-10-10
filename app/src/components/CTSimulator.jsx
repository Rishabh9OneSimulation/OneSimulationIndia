// import React from "react";
// import ReactPlayer from "react-player";
// import gif1 from "../assets/GIFs/gif1.webp";
// import gif2 from "../assets/GIFs/gif2.webp";
// import gif3 from "../assets/GIFs/gif3.webp";
// import lmsImage from "../assets/GIFs/lms.webp";
// import dicomImage from "../assets/GIFs/dicom.webp";
// import media1 from "../assets/GIFs/Media1-1.webp";
// import ctRoom from "../assets/GIFs/ct-room_option02_page-0004-scaled-e1702146284215.jpg.webp";
// import traumaImage from "../assets/GIFs/WhatsApp-Image-2025-05-20-at-5.19.01-PM.jpeg.webp";
// import patientCounsellingImage from "../assets/GIFs/Patient-Counselling.png.webp";
// import biopsyImage1 from "../assets/GIFs/Media2-1.gif.webp";
// import biopsyImage2 from "../assets/GIFs/Picture1.jpg.webp";
// import elevatingTrainingImage from "../assets/GIFs/Picture3.jpg.jpg";
// import pricingSupportImage from "../assets/GIFs/Picture3.png.webp";

// const CTSimulator = () => {
//   return (
//     <div className="min-h-screen pt-20 pb-16 bg-gray-50">
//       {/* Main Content */}
//       <div className="pb-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

//             {/* Left Content */}
//             <div className="space-y-6">
//               <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
//                 SIMTOM CT Simulator: 
//                 <span className="block">Unrivalled Learning Experience</span>
//               </h1>

//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-start gap-3">
//                   <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
//                   <p className="text-lg">
//                     Experience <strong>SIMTOM</strong> — the revolutionary AI-powered, radiation-free CT Simulator designed for today's healthcare professionals.
//                   </p>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
//                   <p className="text-lg">
//                     Master complex CT procedures safely on ultra-realistic mannequins replicating true human tissue response.
//                   </p>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
//                   <p className="text-lg">
//                     Unlock next-level training that medical colleges and hospitals can't afford to miss — <strong>immerse, practice, perfect!</strong>
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Right Video Player */}
//             <div className="relative">
//               <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
//                 <div className="aspect-video relative">
//                   <ReactPlayer
//                     src="https://vimeo.com/1104146987?autoplay=1&muted=1"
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
//                 </div>

//                 {/* Video Title Overlay */}
//                 {/* <div className="absolute bottom-4 left-4 right-4">
//                   <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
//                     <h3 className="text-white font-semibold text-lg">
//                       Realistic Learning, Zero Radiation
//                     </h3>
//                   </div>
//                 </div> */}
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* True-to-Life CT Gantry Section */}
//       <div className="bg-gray-50 py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

//             {/* Left Content */}
//             <div className="space-y-8">
//               <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
//                 True-to-Life: CT Gantry and Motorized Table
//               </h2>

//               {/* Feature 1 */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">00</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Authentic CT Gantry with Laser Marking
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The SIMTOM CT Simulator features a realistic CT gantry that can be tilted and adjusted to 
//                     simulate various scanning positions, allowing trainees to practice patient positioning and technique.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 2 */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">00</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Motorized Table
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The integrated motorized patient table enables precise control over table height and 
//                     movement, ensuring a true-to-life experience for learners as they navigate the CT scanning process.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 3 */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">00</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Accurate Simulation
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The seamless integration of the gantry and table, along with their adjustable features, 
//                     creates a highly realistic simulation environment for healthcare professionals to hone their CT scanning skills.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Right GIFs */}
//             <div className="flex flex-col items-center space-y-4">
//               {/* GIF 1 */}
//               <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
//                 <img 
//                   src={gif1} 
//                   alt="CT Gantry Animation" 
//                   className="block object-cover max-w-full h-auto"
//                   loading="lazy"
//                 />
//               </div>

//               {/* GIF 2 */}
//               <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
//                 <img 
//                   src={gif2} 
//                   alt="Motorized Table Animation" 
//                   className="block object-cover max-w-full h-auto"
//                   loading="lazy"
//                 />
//               </div>

//               {/* GIF 3 */}
//               <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
//                 <img 
//                   src={gif3} 
//                   alt="Accurate Simulation Animation" 
//                   className="block object-cover max-w-full h-auto"
//                   loading="lazy"
//                 />
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Comprehensive Modules & Integrated LMS Section */}
//       <div className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

//             {/* Left Content */}
//             <div className="space-y-8">
//               <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
//                 Comprehensive Modules & Integrated LMS
//               </h2>

//               {/* Diverse Case Studies */}
//               <div className="space-y-4">
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   Diverse Case Studies
//                 </h3>
//                 <p className="text-gray-700 leading-relaxed">
//                   The SIMTOM CT Simulator offers a comprehensive library of pre-recorded CT scan modules, 
//                   covering a wide range of clinical scenarios. From normal to pathological cases, these 
//                   high-resolution scans provide learners with a diverse set of experiences to enhance their diagnostic skills.
//                 </p>
//               </div>

//               {/* Customizable Scenarios */}
//               <div className="space-y-4">
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   Customizable Scenarios
//                 </h3>
//                 <p className="text-gray-700 leading-relaxed">
//                   The simulator's software allows instructors to customize and create new CT scan scenarios, 
//                   ensuring that the training remains relevant and adaptable to the evolving needs of the healthcare industry.
//                 </p>
//               </div>

//               {/* Immersive Learning */}
//               <div className="space-y-4">
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   Immersive Learning
//                 </h3>
//                 <p className="text-gray-700 leading-relaxed">
//                   By interacting with these realistic CT scan modules, healthcare professionals can develop a 
//                   deeper understanding of the imaging process, interpretation techniques, and patient management 
//                   strategies, all within a safe and controlled environment.
//                 </p>
//               </div>
//             </div>

//             {/* Right Images */}
//             <div className="flex flex-col items-center space-y-6">
//               {/* Image 1 - LMS Interface */}
//               <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
//                 <img 
//                   src={lmsImage} 
//                   alt="LMS Interface" 
//                   className="block object-cover max-w-full h-auto"
//                   loading="lazy"
//                 />
//               </div>

//               {/* Image 2 - DICOM Display */}
//               <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
//                 <img 
//                   src={dicomImage} 
//                   alt="DICOM CT Scan Display" 
//                   className="block object-cover max-w-full h-auto"
//                   loading="lazy"
//                 />
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Lifelike Mannequins Section */}
//       <div className="bg-gray-50 py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

//             {/* Left Content */}
//             <div className="space-y-8">
//               <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
//                 Lifelike Mannequins for Hands-On Practice
//               </h2>

//               {/* Feature 1 - Adult Mannequin */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">00</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Adult Mannequin
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The SIMTOM CT Simulator features a life-like adult mannequin with anatomically correct 
//                     features, enabling trainees to practice CT scanning procedures on a realistic patient model.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 2 - Baby Mannequin */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">00</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Baby Mannequin
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     In addition to the adult mannequin, the simulator also includes a baby mannequin, allowing 
//                     healthcare professionals to gain experience in pediatric CT scanning and patient care.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 3 - Realistic Tissue Response */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">00</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Realistic Tissue Response
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The mannequins are designed with realistic skin and tissue characteristics, providing a true-
//                     to-life experience for learners as they navigate the CT scanning process and interact with the 
//                     patient models.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Right Image */}
//             <div className="flex flex-col items-center justify-center h-full min-h-96">
//               <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 w-full max-w-lg">
//                 <img 
//                   src={media1} 
//                   alt="CT Simulator with Mannequin" 
//                   className="w-full h-auto object-cover"
//                   loading="lazy"
//                 />
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Advanced Workstation and Visualization Section */}
//       <div className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Advanced Workstation and Visualization
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {/* Card 1 - High-Performance Hardware */}
//             <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
//                 <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 High-Performance Hardware
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 The SIMTOM CT Simulator is equipped with a powerful workstation featuring the latest CPU, 
//                 high-end GPU, and ample RAM and storage. This advanced hardware ensures seamless performance 
//                 and the ability to handle complex simulations and data processing.
//               </p>
//             </div>

//             {/* Card 2 - Large Display Monitor */}
//             <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
//                 <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 Large Display Monitor
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 The simulator's 42-inch 4K display monitor provides a clear and immersive visualization of CT scans, 
//                 allowing trainees to examine and interpret the images with exceptional detail and clarity.
//               </p>
//             </div>

//             {/* Card 3 - Realistic Sound Effects */}
//             <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
//                 <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 Realistic Sound Effects
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 The SIMTOM CT Simulator's amplified speaker system, complete with a subwoofer, generates realistic 
//                 scanner noise and vibrations, further enhancing the immersive learning experience for healthcare professionals.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Emergency Trauma Simulation Section */}
//       <div className="bg-gray-50 py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           {/* Top Images */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
//             <div className="bg-white rounded-xl overflow-hidden shadow-xl">
//               <img 
//                 src={ctRoom} 
//                 alt="CT Room Setup" 
//                 className="w-full h-64 object-cover"
//                 loading="lazy"
//               />
//             </div>
//             <div className="bg-white rounded-xl overflow-hidden shadow-xl">
//               <img 
//                 src={traumaImage} 
//                 alt="Trauma Simulation" 
//                 className="w-full h-64 object-cover"
//                 loading="lazy"
//               />
//             </div>
//           </div>

//           {/* Section Title */}
//           <div className="text-center mb-12">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Emergency Trauma Simulation
//             </h2>
//           </div>

//           {/* Four Cards Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Card 1 - Trauma Kit */}
//             <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 Trauma Kit
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 The SIMTOM CT Simulator comes equipped with a comprehensive emergency trauma scenario kit, 
//                 including wound patches, HaemoSim blood, and a patient stretcher, allowing learners to practice 
//                 critical trauma response procedures.
//               </p>
//             </div>

//             {/* Card 2 - Realistic Scenarios */}
//             <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 Realistic Scenarios
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 The simulator's software offers a range of interactive trauma scenarios, enabling healthcare 
//                 professionals to develop their skills in managing and treating emergency medical situations 
//                 within a safe and controlled environment.
//               </p>
//             </div>

//             {/* Card 3 - Vital Signs Monitoring */}
//             <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 Vital Signs Monitoring
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 The integrated heart rate monitor allows trainees to monitor and respond to changes in the 
//                 simulated patient's condition.
//               </p>
//             </div>

//             {/* Card 4 - Comprehensive Training */}
//             <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 Comprehensive Training
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 By combining the trauma kit, realistic scenarios, and vital signs monitoring, the SIMTOM CT Simulator 
//                 offers a comprehensive training platform for healthcare professionals to enhance their emergency 
//                 response capabilities.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Patient Counselling and Communication Section */}
//       <div className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

//             {/* Left Image */}
//             <div className="bg-white rounded-xl overflow-hidden shadow-xl">
//               <img 
//                 src={patientCounsellingImage} 
//                 alt="Patient Counselling and Communication" 
//                 className="w-full h-auto object-cover"
//                 loading="lazy"
//               />
//             </div>

//             {/* Right Content */}
//             <div className="space-y-8">
//               <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
//                 Patient Counselling and Communication
//               </h2>

//               {/* Feature 1 - Vital Signs Monitoring */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
//                     <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                     </svg>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-bold text-gray-900">
//                     Vital Signs Monitoring
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The SIMTOM CT Simulator includes a dedicated software module for training healthcare 
//                     professionals in patient counselling and communication, ensuring they are well-equipped to 
//                     guide patients through the CT scanning process.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 2 - Procedure Explanation */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
//                     <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-bold text-gray-900">
//                     Procedure Explanation
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The software provides interactive scenarios where learners can practice explaining the CT 
//                     scan procedure, risks, and post-care instructions to patients, improving their bedside 
//                     manner and patient-centered approach.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 3 - Patient-Centric Care */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
//                     <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-bold text-gray-900">
//                     Patient-Centric Care
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     By mastering the art of patient communication, healthcare professionals can build trust, 
//                     alleviate patient concerns, and deliver a more personalized and compassionate healthcare 
//                     experience.
//                   </p>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Comprehensive Biopsy Training Section */}
//       <div className="bg-gray-50 py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

//             {/* Left Content */}
//             <div className="space-y-8">
//               <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
//                 Comprehensive Biopsy Training
//               </h2>

//               {/* Feature 1 - Biopsy Scenarios */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">01</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Biopsy Scenarios
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The SIMTOM CT Simulator offers a range of interactive biopsy scenarios, including lung, bone, 
//                     adrenal biopsies, allowing healthcare professionals to practice these critical procedures in a safe 
//                     and controlled environment.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 2 - Navigation based needling Technique */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">02</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Navigation based needling Technique
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     The simulator includes specialized biopsy hardware, such as a dedicated AI based Haptic biopsy 
//                     needle, guides, and support equipment, providing a realistic and immersive training experience 
//                     for learners.
//                   </p>
//                 </div>
//               </div>

//               {/* Feature 3 - Anatomical Mannequin */}
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
//                     <span className="text-cyan-600 font-bold text-sm">03</span>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-xl font-semibold text-[#7a2de7]">
//                     Anatomical Mannequin
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     A high-fidelity mannequin with realistic tissue and organ structures is integrated into the SIMTOM 
//                     CT Simulator, enabling trainees to practice biopsy techniques on a lifelike patient model.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Right Images */}
//             <div className="flex flex-col items-center space-y-6">
//               {/* Image 1 - Biopsy Training */}
//               <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
//                 <img 
//                   src={biopsyImage1} 
//                   alt="Biopsy Training" 
//                   className="w-full h-auto object-cover"
//                   loading="lazy"
//                 />
//               </div>

//               {/* Image 2 - Biopsy Sample */}
//               {/* <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
//                 <img 
//                   src={biopsyImage2} 
//                   alt="Biopsy Sample" 
//                   className="w-full h-auto object-cover"
//                   loading="lazy"
//                 />
//               </div> */}
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Comprehensive Training Solution Section */}
//       <div className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Comprehensive Training Solution
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {/* Column 1 - Individual Workstations */}
//             <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
//               <div className="w-12 h-12 bg-[#01c2cc] rounded-lg flex items-center justify-center mb-4">
//                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v3m0 4v6m6 0v6m0-18v2"/>
//                 </svg>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900">
//                 Individual Workstations
//               </h3>
//               <p className="text-gray-700 leading-relaxed">
//                 The SIMTOM CT Simulator includes five student workstations, allowing multiple healthcare 
//                 professionals to train simultaneously and collaborate on various simulation scenarios.
//               </p>
//             </div>

//             {/* Column 2 - Biopsy Kit */}
//             <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
//               <div className="w-12 h-12 bg-[#7a2de7] rounded-lg flex items-center justify-center mb-4">
//                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
//                 </svg>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900">
//                 Biopsy Kit
//               </h3>
//               <p className="text-gray-700 leading-relaxed">
//                 The simulator comes equipped with a comprehensive biopsy kit, including needles, biopsy guns, 
//                 Falcon tubes, and other necessary consumables, ensuring that trainees have access to the tools 
//                 they need to practice these critical procedures.
//               </p>
//             </div>

//             {/* Column 3 - Ongoing Support */}
//             <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
//               <div className="w-12 h-12 bg-[#01c2cc] rounded-lg flex items-center justify-center mb-4">
//                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
//                 </svg>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900">
//                 Ongoing Support
//               </h3>
//               <p className="text-gray-700 leading-relaxed">
//                 The SIMTOM CT Simulator is backed by a 1-year comprehensive warranty and free software upgrades, 
//                 ensuring that healthcare institutions receive the support and resources they need to maintain and 
//                 continuously improve their training capabilities.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Elevating Medical Training with SIMTOM Section */}
//       <div className="bg-white py-10">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

//             {/* Left Content */}
//             <div className="space-y-4">
//               <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-5">
//                 Elevating Medical Training with SIMTOM
//               </h2>

//               {/* Feature 1 - Unparalleled Realism */}
//               <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
//                 <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
//                   Unparalleled Realism
//                 </h3>
//                 <p className="text-gray-700 text-sm leading-relaxed">
//                   The SIMTOM CT Simulator's advanced features, including the realistic CT gantry, lifelike mannequins, and high-fidelity 
//                   hardware, create an immersive training environment that closely mirrors real-world clinical settings.
//                 </p>
//               </div>

//               {/* Feature 2 - Comprehensive Curriculum */}
//               <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
//                 <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
//                   Comprehensive Curriculum
//                 </h3>
//                 <p className="text-gray-700 text-sm leading-relaxed">
//                   The simulator's extensive library of pre-recorded CT scan modules, interactive biopsy scenarios, and patient counselling 
//                   software provide a comprehensive training platform to develop the skills and knowledge of healthcare professionals.
//                 </p>
//               </div>

//               {/* Feature 3 - Continuous Improvement */}
//               <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
//                 <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
//                   Continuous Improvement
//                 </h3>
//                 <p className="text-gray-700 text-sm leading-relaxed">
//                   With the support of the 1-year warranty and free software upgrades, the SIMTOM CT Simulator ensures that medical 
//                   training institutions can continuously enhance their capabilities and stay at the forefront of healthcare education.
//                 </p>
//               </div>

//               {/* Feature 4 - Transformative Impact */}
//               <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
//                 <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
//                   Transformative Impact
//                 </h3>
//                 <p className="text-gray-700 text-sm leading-relaxed">
//                   By investing in the SIMTOM CT Simulator, healthcare organizations can empower their professionals to provide exceptional 
//                   patient care, improve clinical outcomes, and contribute to the advancement of the medical field.
//                 </p>
//               </div>
//             </div>

//             {/* Right Image */}
//             <div className="flex flex-col items-center justify-center">
//               <div className="relative max-w-lg">
//                 {/* Main Image with Rounded Corners */}
//                 <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-200">
//                   <img 
//                     src={elevatingTrainingImage} 
//                     alt="Elevating Medical Training with SIMTOM" 
//                     className="w-full h-80 object-cover"
//                     loading="lazy"
//                   />
//                 </div>

//                 {/* Reflection Effect */}
//                 <div className="mt-1 relative overflow-hidden">
//                   <div className="transform scale-y-[-1] opacity-20">
//                     <img 
//                       src={elevatingTrainingImage} 
//                       alt="" 
//                       className="w-full h-16 object-cover object-top rounded-b-2xl"
//                       loading="lazy"
//                     />
//                     {/* Gradient Overlay for Fade Effect */}
//                     <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50"></div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>



//       {/* Pricing and Support Section */}
//       <div className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

//             {/* Left Image */}
//             <div className="flex justify-center">
//               <div className="relative max-w-lg">
//                 <img 
//                   src={pricingSupportImage} 
//                   alt="Your warranty. Your support. Your timeline." 
//                   className="w-full h-auto object-cover rounded-3xl shadow-2xl"
//                   loading="lazy"
//                 />
//               </div>
//             </div>

//             {/* Right Content */}
//             <div className="space-y-8">
//               <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
//                 Pricing and Support
//               </h2>

//               {/* Pricing */}
//               <div className="space-y-4">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
//                     <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold text-gray-900 mb-2">Pricing</h3>
//                     <p className="text-gray-700 leading-relaxed">
//                       The SIMTOM CT Simulator is available in different frames, with 1 Master license with free 1 
//                       Year upgrade on new cases & software
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Warranty */}
//               <div className="space-y-4">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
//                     <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold text-gray-900 mb-2">Warranty</h3>
//                     <p className="text-gray-700 leading-relaxed">
//                       The standard warranty includes 1 year of parts and labor coverage, with an optional 
//                       extended warranty of 1 additional year available.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Delivery and Installation */}
//               <div className="space-y-4">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
//                     <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold text-gray-900 mb-2">Delivery and Installation</h3>
//                     <p className="text-gray-700 leading-relaxed">
//                       SIMTOM is delivered in <span className="font-semibold text-gray-900">90 Business Days</span> from the date of Advance Payment, with on-site 
//                       installation and initial training provided by certified ONE Simulation technicians.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Technical Specifications Section */}
//       <div className="bg-gray-50 py-16">
//         <div className="max-w-6xl mx-auto px-6">
//           <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-12">
//             Technical Specifications
//           </h2>

//           <div className="bg-white rounded-lg shadow-lg overflow-hidden">
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead>
//                   <tr className="bg-gray-100 border-b border-gray-200">
//                     <th className="text-left py-4 px-6 font-semibold text-gray-800 text-lg">Description</th>
//                     <th className="text-left py-4 px-6 font-semibold text-gray-800 text-lg">Specification</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200">
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Gantry Dimensions</td>
//                     <td className="py-4 px-6 text-gray-600">72x64x 37 (Inches)</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Bed Dimensions folded</td>
//                     <td className="py-4 px-6 text-gray-600">72 x 24 x 48 (inches)</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Bore Diameter</td>
//                     <td className="py-4 px-6 text-gray-600">32 inches</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Shipping Weight</td>
//                     <td className="py-4 px-6 text-gray-600">480KG (with Crate) & Systems</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Simulator Weight</td>
//                     <td className="py-4 px-6 text-gray-600">150KG Bed & Gantry</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Adult Manniquin Weight</td>
//                     <td className="py-4 px-6 text-gray-600">70 KG -(5.7" height – can differ on case to case basis</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Roof-Mounted External Audio System</td>
//                     <td className="py-4 px-6 text-gray-600">Wattage -5 Watts, Surround sound Channel Configuration 2.1, Dimensions 12.9 x 19.5 x 18.5 cm; 1.2 kg, Power Source – Corded Bectric</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Power Requirements</td>
//                     <td className="py-4 px-6 text-gray-600">120v AC, 4 amps (240v model requires 2 amps)</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Table Weight Limit</td>
//                     <td className="py-4 px-6 text-gray-600">120Kg</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Master Workstation</td>
//                     <td className="py-4 px-6 text-gray-600">I9 processor with 32 GB RAM and 12GB Graphics Card or equivalent with 24" Screen with wireless Keyboard & Mouse</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">TVMmitor & Trolley</td>
//                     <td className="py-4 px-6 text-gray-600">42" External Display with 8.8 KG Alloy Steel, Metal, Acrylonitrile Butadiene Styrene (ABS)trolley</td>
//                   </tr>
//                   <tr className="hover:bg-gray-50 transition-colors">
//                     <td className="py-4 px-6 text-gray-700 font-medium">Space Required</td>
//                     <td className="py-4 px-6 text-gray-600">1500 -2000 sq ft.</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>


//     </div>
//   );
// };

// export default CTSimulator;










import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReactPlayer from "react-player";
import gif1 from "../assets/GIFs/gif1.webp";
import gif2 from "../assets/GIFs/gif2.webp";
import gif3 from "../assets/GIFs/gif3.webp";
import lmsImage from "../assets/GIFs/lms.webp";
import dicomImage from "../assets/GIFs/dicom.webp";
import media1 from "../assets/GIFs/Media1-1.webp";
import ctRoom from "../assets/GIFs/ct-room_option02_page-0004-scaled-e1702146284215.jpg.webp";
import traumaImage from "../assets/GIFs/WhatsApp-Image-2025-05-20-at-5.19.01-PM.jpeg.webp";
import patientCounsellingImage from "../assets/GIFs/Patient-Counselling.png.webp";
import elevatingTrainingImage from "../assets/GIFs/Picture3.jpg.jpg";
import pricingSupportImage from "../assets/GIFs/Picture3.png.webp";

const CTSimulator = () => {
  const [heroVideoReady, setHeroVideoReady] = useState(false);

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 overflow-x-hidden">
      {/* Main Content */}
      <div className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                SIMTOM CT Simulator:
                <span className="block">Unrivalled Learning Experience</span>
              </h1>

              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-lg">
                    Experience <strong>SIMTOM</strong> — the revolutionary AI-powered, radiation-free CT Simulator designed for today's healthcare professionals.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-lg">
                    Master complex CT procedures safely on ultra-realistic mannequins replicating true human tissue response.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-lg">
                    Unlock next-level training that medical colleges and hospitals can't afford to miss — <strong>immerse, practice, perfect!</strong>
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  to="/book-a-demo"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#8344ff] to-[#6821ed] hover:from-[#7232ec] hover:to-[#5710d8] rounded-xl shadow-md hover:shadow-purple-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  Submit Enquiry
                </Link>
                <Link
                  to="/download-brochure?productId=3&productName=Radiation-Free%20CT%20Simulator"
                  className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#8344ff] bg-purple-50/80 border-2 border-[#8344ff] hover:bg-[#8344ff] hover:text-white rounded-xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2 text-[#8344ff] group-hover:text-white transition-colors duration-300 transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Brochure
                </Link>
              </div>
            </div>

            {/* Right Video Player */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                <div className="aspect-video relative bg-slate-900">
                  <img
                    src={ctRoom}
                    alt=""
                    className={`absolute inset-0 z-10 h-full w-full object-cover transition-opacity duration-500 ease-out ${heroVideoReady ? "pointer-events-none opacity-0" : "opacity-100"
                      }`}
                    loading="eager"
                    decoding="async"
                    fetchpriority="high"
                  />
                  <div
                    className={`absolute inset-0 z-[11] flex items-center justify-center bg-slate-900/25 transition-opacity duration-500 ${heroVideoReady ? "pointer-events-none opacity-0" : "opacity-100"
                      }`}
                    aria-hidden
                  >
                    <span className="h-9 w-9 animate-spin rounded-full border-2 border-white border-t-transparent shadow-sm" />
                  </div>
                  <div className="absolute inset-0">
                    <ReactPlayer
                      url="https://vimeo.com/1104146987"
                      width="100%"
                      height="100%"
                      controls={true}
                      playing={false}
                      onReady={() => setHeroVideoReady(true)}
                      style={{ position: "absolute", top: 0, left: 0 }}
                      config={{
                        vimeo: {
                          playerOptions: {
                            responsive: true,
                            autopause: false,
                            autoplay: false,
                            title: false,
                            byline: false,
                            portrait: false,
                          },
                        },
                      }}
                    />
                  </div>
                </div>

                {/* Video Title Overlay */}
                {/* <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                    <h3 className="text-white font-semibold text-lg">
                      Realistic Learning, Zero Radiation
                    </h3>
                  </div>
                </div> */}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* True-to-Life CT Gantry Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Left Content */}
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                True-to-Life: CT Gantry and Motorized Table
              </h2>

              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 font-bold text-sm">00</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#7a2de7]">
                    Authentic CT Gantry with Laser Marking
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    The SIMTOM CT Simulator features a realistic CT gantry that can be tilted and adjusted to
                    simulate various scanning positions, allowing trainees to practice patient positioning and technique.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 font-bold text-sm">00</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#7a2de7]">
                    Motorized Table
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    The integrated motorized patient table enables precise control over table height and
                    movement, ensuring a true-to-life experience for learners as they navigate the CT scanning process.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 font-bold text-sm">00</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#7a2de7]">
                    Accurate Simulation
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    The seamless integration of the gantry and table, along with their adjustable features,
                    creates a highly realistic simulation environment for healthcare professionals to hone their CT scanning skills.
                  </p>
                </div>
              </div>
            </div>

            {/* Right GIFs */}
            <div className="flex flex-col items-center space-y-4">
              {/* GIF 1 */}
              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src={gif1}
                  alt="CT Gantry Animation"
                  className="block object-cover max-w-full h-auto"
                  loading="lazy"
                />
              </div>

              {/* GIF 2 */}
              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src={gif2}
                  alt="Motorized Table Animation"
                  className="block object-cover max-w-full h-auto"
                  loading="lazy"
                />
              </div>

              {/* GIF 3 */}
              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src={gif3}
                  alt="Accurate Simulation Animation"
                  className="block object-cover max-w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Comprehensive Modules & Integrated LMS Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Left Content */}
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                Comprehensive Modules & Integrated LMS
              </h2>

              {/* Diverse Case Studies */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  Diverse Case Studies
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  The SIMTOM CT Simulator offers a comprehensive library of pre-recorded CT scan modules,
                  covering a wide range of clinical scenarios. From normal to pathological cases, these
                  high-resolution scans provide learners with a diverse set of experiences to enhance their diagnostic skills.
                </p>
              </div>

              {/* Customizable Scenarios */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  Customizable Scenarios
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  The simulator's software allows instructors to customize and create new CT scan scenarios,
                  ensuring that the training remains relevant and adaptable to the evolving needs of the healthcare industry.
                </p>
              </div>

              {/* Immersive Learning */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  Immersive Learning
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  By interacting with these realistic CT scan modules, healthcare professionals can develop a
                  deeper understanding of the imaging process, interpretation techniques, and patient management
                  strategies, all within a safe and controlled environment.
                </p>
              </div>
            </div>

            {/* Right Images */}
            <div className="flex flex-col items-center space-y-6">
              {/* Image 1 - LMS Interface */}
              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src={lmsImage}
                  alt="LMS Interface"
                  className="block object-cover max-w-full h-auto"
                  loading="lazy"
                />
              </div>

              {/* Image 2 - DICOM Display */}
              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100">
                <img
                  src={dicomImage}
                  alt="DICOM CT Scan Display"
                  className="block object-cover max-w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Lifelike Mannequins Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Left Content */}
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                Lifelike Mannequins for Hands-On Practice
              </h2>

              {/* Feature 1 - Adult Mannequin */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 font-bold text-sm">00</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#7a2de7]">
                    Adult Mannequin
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    The SIMTOM CT Simulator features a life-like adult mannequin with anatomically correct
                    features, enabling trainees to practice CT scanning procedures on a realistic patient model.
                  </p>
                </div>
              </div>

              {/* Feature 2 - Baby Mannequin */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 font-bold text-sm">00</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#7a2de7]">
                    Baby Mannequin
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    In addition to the adult mannequin, the simulator also includes a baby mannequin, allowing
                    healthcare professionals to gain experience in pediatric CT scanning and patient care.
                  </p>
                </div>
              </div>

              {/* Feature 3 - Realistic Tissue Response */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-cyan-100 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 font-bold text-sm">00</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#7a2de7]">
                    Realistic Tissue Response
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    The mannequins are designed with realistic skin and tissue characteristics, providing a true-
                    to-life experience for learners as they navigate the CT scanning process and interact with the
                    patient models.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex flex-col items-center justify-center h-full min-h-96">
              <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 w-full max-w-lg">
                <img
                  src={media1}
                  alt="CT Simulator with Mannequin"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Advanced Workstation and Visualization Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Advanced Workstation and Visualization
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - High-Performance Hardware */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                High-Performance Hardware
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The SIMTOM CT Simulator is equipped with a powerful workstation featuring the latest CPU,
                high-end GPU, and ample RAM and storage. This advanced hardware ensures seamless performance
                and the ability to handle complex simulations and data processing.
              </p>
            </div>

            {/* Card 2 - Large Display Monitor */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Large Display Monitor
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The simulator's 42-inch 4K display monitor provides a clear and immersive visualization of CT scans,
                allowing trainees to examine and interpret the images with exceptional detail and clarity.
              </p>
            </div>

            {/* Card 3 - Realistic Sound Effects */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Realistic Sound Effects
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The SIMTOM CT Simulator's amplified speaker system, complete with a subwoofer, generates realistic
                scanner noise and vibrations, further enhancing the immersive learning experience for healthcare professionals.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Trauma Simulation Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top Images */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              <img
                src={ctRoom}
                alt="CT Room Setup"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              <img
                src={traumaImage}
                alt="Trauma Simulation"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Emergency Trauma Simulation
            </h2>
          </div>

          {/* Four Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 - Trauma Kit */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Trauma Kit
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The SIMTOM CT Simulator comes equipped with a comprehensive emergency trauma scenario kit,
                including wound patches, HaemoSim blood, and a patient stretcher, allowing learners to practice
                critical trauma response procedures.
              </p>
            </div>

            {/* Card 2 - Realistic Scenarios */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Realistic Scenarios
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The simulator's software offers a range of interactive trauma scenarios, enabling healthcare
                professionals to develop their skills in managing and treating emergency medical situations
                within a safe and controlled environment.
              </p>
            </div>

            {/* Card 3 - Vital Signs Monitoring */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Vital Signs Monitoring
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The integrated heart rate monitor allows trainees to monitor and respond to changes in the
                simulated patient's condition.
              </p>
            </div>

            {/* Card 4 - Comprehensive Training */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Comprehensive Training
              </h3>
              <p className="text-gray-600 leading-relaxed">
                By combining the trauma kit, realistic scenarios, and vital signs monitoring, the SIMTOM CT Simulator
                offers a comprehensive training platform for healthcare professionals to enhance their emergency
                response capabilities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Counselling and Communication Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Image */}
            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              <img
                src={patientCounsellingImage}
                alt="Patient Counselling and Communication"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                Patient Counselling and Communication
              </h2>

              {/* Feature 1 - Vital Signs Monitoring */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    Vital Signs Monitoring
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    The SIMTOM CT Simulator includes a dedicated software module for training healthcare
                    professionals in patient counselling and communication, ensuring they are well-equipped to
                    guide patients through the CT scanning process.
                  </p>
                </div>
              </div>

              {/* Feature 2 - Procedure Explanation */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    Procedure Explanation
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    The software provides interactive scenarios where learners can practice explaining the CT
                    scan procedure, risks, and post-care instructions to patients, improving their bedside
                    manner and patient-centered approach.
                  </p>
                </div>
              </div>

              {/* Feature 3 - Patient-Centric Care */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    Patient-Centric Care
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    By mastering the art of patient communication, healthcare professionals can build trust,
                    alleviate patient concerns, and deliver a more personalized and compassionate healthcare
                    experience.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>



      {/* Comprehensive Training Solution Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Training Solution
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Column 1 - Individual Workstations */}
            <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#01c2cc] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v3m0 4v6m6 0v6m0-18v2" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Individual Workstations
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The SIMTOM CT Simulator includes five student workstations, allowing multiple healthcare
                professionals to train simultaneously and collaborate on various simulation scenarios.
              </p>
            </div>

            {/* Column 2 - Ongoing Support */}
            <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#01c2cc] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Ongoing Support
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The SIMTOM CT Simulator is backed by a 1-year comprehensive warranty and free software upgrades,
                ensuring that healthcare institutions receive the support and resources they need to maintain and
                continuously improve their training capabilities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Elevating Medical Training with SIMTOM Section */}
      <div className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            {/* Left Content */}
            <div className="space-y-4">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-5">
                Elevating Medical Training with SIMTOM
              </h2>

              {/* Feature 1 - Unparalleled Realism */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
                  Unparalleled Realism
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  The SIMTOM CT Simulator's advanced features, including the realistic CT gantry, lifelike mannequins, and high-fidelity
                  hardware, create an immersive training environment that closely mirrors real-world clinical settings.
                </p>
              </div>

              {/* Feature 2 - Comprehensive Curriculum */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
                  Comprehensive Curriculum
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  The simulator's extensive library of pre-recorded CT scan modules and patient counselling
                  software provide a comprehensive training platform to develop the skills and knowledge of healthcare professionals.
                </p>
              </div>

              {/* Feature 3 - Continuous Improvement */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
                  Continuous Improvement
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  With the support of the 1-year warranty and free software upgrades, the SIMTOM CT Simulator ensures that medical
                  training institutions can continuously enhance their capabilities and stay at the forefront of healthcare education.
                </p>
              </div>

              {/* Feature 4 - Transformative Impact */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <h3 className="text-lg font-bold text-[#7a2de7] mb-2">
                  Transformative Impact
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  By investing in the SIMTOM CT Simulator, healthcare organizations can empower their professionals to provide exceptional
                  patient care, improve clinical outcomes, and contribute to the advancement of the medical field.
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative max-w-lg">
                {/* Main Image with Rounded Corners */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-200">
                  <img
                    src={elevatingTrainingImage}
                    alt="Elevating Medical Training with SIMTOM"
                    className="w-full h-80 object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Reflection Effect */}
                <div className="mt-1 relative overflow-hidden">
                  <div className="transform scale-y-[-1] opacity-20">
                    <img
                      src={elevatingTrainingImage}
                      alt=""
                      className="w-full h-16 object-cover object-top rounded-b-2xl"
                      loading="lazy"
                    />
                    {/* Gradient Overlay for Fade Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50"></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>



      {/* Pricing and Support Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Image */}
            <div className="flex justify-center">
              <div className="relative max-w-lg">
                <img
                  src={pricingSupportImage}
                  alt="Your warranty. Your support. Your timeline."
                  className="w-full h-auto object-cover rounded-3xl shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                Pricing and Support
              </h2>

              {/* Pricing */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Pricing</h3>
                    <p className="text-gray-700 leading-relaxed">
                      The SIMTOM CT Simulator is available in different frames, with 1 Master license with free 1
                      Year upgrade on new cases & software
                    </p>
                  </div>
                </div>
              </div>

              {/* Warranty */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Warranty</h3>
                    <p className="text-gray-700 leading-relaxed">
                      The standard warranty includes 1 year of parts and labor coverage, with an optional
                      extended warranty of 1 additional year available.
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery and Installation */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Delivery and Installation</h3>
                    <p className="text-gray-700 leading-relaxed">
                      SIMTOM is delivered in <span className="font-semibold text-gray-900">90 Business Days</span> from the date of Advance Payment, with on-site
                      installation and initial training provided by certified ONE Simulation technicians.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Technical Specifications Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-12">
            Technical Specifications
          </h2>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="text-left py-4 px-6 font-semibold text-gray-800 text-lg">Description</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-800 text-lg">Specification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Gantry Dimensions</td>
                    <td className="py-4 px-6 text-gray-600">72x64x 37 (Inches)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Bed Dimensions folded</td>
                    <td className="py-4 px-6 text-gray-600">72 x 24 x 48 (inches)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Bore Diameter</td>
                    <td className="py-4 px-6 text-gray-600">32 inches</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Shipping Weight</td>
                    <td className="py-4 px-6 text-gray-600">480KG (with Crate) & Systems</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Simulator Weight</td>
                    <td className="py-4 px-6 text-gray-600">150KG Bed & Gantry</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Adult Manniquin Weight</td>
                    <td className="py-4 px-6 text-gray-600">70 KG -(5.7" height – can differ on case to case basis</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Roof-Mounted External Audio System</td>
                    <td className="py-4 px-6 text-gray-600">Wattage -5 Watts, Surround sound Channel Configuration 2.1, Dimensions 12.9 x 19.5 x 18.5 cm; 1.2 kg, Power Source – Corded Bectric</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Power Requirements</td>
                    <td className="py-4 px-6 text-gray-600">120v AC, 4 amps (240v model requires 2 amps)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Table Weight Limit</td>
                    <td className="py-4 px-6 text-gray-600">120Kg</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Master Workstation</td>
                    <td className="py-4 px-6 text-gray-600">I9 processor with 32 GB RAM and 12GB Graphics Card or equivalent with 24" Screen with wireless Keyboard & Mouse</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">TVMmitor & Trolley</td>
                    <td className="py-4 px-6 text-gray-600">42" External Display with 8.8 KG Alloy Steel, Metal, Acrylonitrile Butadiene Styrene (ABS)trolley</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-700 font-medium">Space Required</td>
                    <td className="py-4 px-6 text-gray-600">1500 -2000 sq ft.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default CTSimulator;

