// import React from 'react'
// import centurionLogo from '../assets/StretegicPartnerLogo/CUTM-logo-PNG-1.png';
// import amritaLogo from '../assets/StretegicPartnerLogo/Amrita-Hospitl-1-2048x1004.png';
// import amtzLogo from '../assets/StretegicPartnerLogo/LOGO-1.png';
// import medtechLogo from '../assets/StretegicPartnerLogo/logo-2048x812.png';
// import stpiLogo from '../assets/StretegicPartnerLogo/STPI_Preview-removebg-preview.png';

// // Import learning partner logos
// import oneLearningLogo from '../assets/LearningPartnerLogo/One-Learning-logo-01-1.png';
// import radbloxLogo from '../assets/LearningPartnerLogo/RADBLOX_Logo_Black__with_Tagline_Final__1_-1-removebg-preview.png';
// import experiencedLogo from '../assets/LearningPartnerLogo/LOOGO_5TH_YEARS_page-0001-removebg-preview.png';
// import nesaLogo from '../assets/LearningPartnerLogo/WhatsApp_Image_2025-04-26_at_2.03.48_PM-removebg-preview.png';

// const PartnerCard = ({ logo, name, delay, isLearning = false }) => {
//   return (
//     <div 
//       className={`bg-white rounded-xl border border-gray-200 p-6 ${isLearning ? 'w-52 h-52' : 'w-44 h-44'} flex items-center justify-center shadow-xl`}
//     >
//       <img 
//         src={logo} 
//         alt={name} 
//         className="max-w-[100%] max-h-[100%] object-contain"
//       />
//     </div>
//   );
// };

// const Content5 = () => {
  
//   const strategicPartners = [
//     {
//       id: 1,
//       name: "Centurion University",
//       logo: centurionLogo
//     },
//     {
//       id: 2,
//       name: "Amrita Hospital",
//       logo: amritaLogo
//     },
//     {
//       id: 3,
//       name: "AMTZ",
//       logo: amtzLogo
//     },
//     {
//       id: 4,
//       name: "MedTech",
//       logo: medtechLogo
//     },
//     {
//       id: 5,
//       name: "SEPI",
//       logo: stpiLogo
//     }
//   ];

//   // Learning Partners data
//   const learningPartners = [
//     {
//       id: 1,
//       name: "One Learning",
//       logo: oneLearningLogo
//     },
//     {
//       id: 2,
//       name: "Radblox",
//       logo: radbloxLogo
//     },
//     {
//       id: 3,
//       name: "5 Years Experienced",
//       logo: experiencedLogo
//     },
//     {
//       id: 4,
//       name: "NESA",
//       logo: nesaLogo
//     }
//   ];

//   return (
//     <div className="w-full bg-white">
//       {/* Strategic Partners Section */}
//       <section className="py-16 relative overflow-hidden">
//         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#01c2cc]/20 to-[#7a2de7]/20"></div>
//         <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-100/30 filter blur-3xl"></div>
//         <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-purple-100/20 filter blur-3xl"></div>
        
//         <div className="max-w-6xl mx-auto px-4 relative z-10">
//           <div className="flex flex-col items-center mb-16">
//             <span className="text-blue-600 text-sm font-medium tracking-wider uppercase mb-2">Trusted Collaborations</span>
//             <h2 className="text-5xl font-bold bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent inline-block">
//               Strategic Partners
//             </h2>
//             <div className="h-1 w-20 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] mx-auto mt-4"></div>
//             <p className="text-gray-600 max-w-2xl text-center mt-6">
//               Working with leading institutions to advance medical simulation and healthcare education
//             </p>
//           </div>
          
//           {/* Cards container */}
//           <div className="flex flex-wrap justify-center gap-10">
//             {strategicPartners.map((partner, index) => (
//               <PartnerCard 
//                 key={partner.id} 
//                 logo={partner.logo}
//                 name={partner.name}
//                 delay={index}
//                 isLearning={false}
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Learning Partners Section */}
//       <section className="py-16 bg-gray-50 relative overflow-hidden">
//         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#01c2cc]/20 to-[#7a2de7]/20"></div>
//         <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-cyan-100/30 filter blur-3xl"></div>
//         <div className="absolute -bottom-32 -right-32 w-64 h-64 rounded-full bg-blue-100/20 filter blur-3xl"></div>
        
//         <div className="max-w-6xl mx-auto px-4 relative z-10">
//           <div className="flex flex-col items-center mb-16">
//             <span className="text-blue-600 text-sm font-medium tracking-wider uppercase mb-2">Educational Alliances</span>
//             <h2 className="text-5xl font-bold bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent inline-block">
//               Learning Partners
//             </h2>
//             <div className="h-1 w-20 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] mx-auto mt-4"></div>
//             <p className="text-gray-600 max-w-2xl text-center mt-6">
//               Collaborating with industry leaders to provide exceptional educational experiences
//             </p>
//           </div>
          
//           {/* Cards container */}
//           <div className="flex flex-wrap justify-center gap-10">
//             {learningPartners.map((partner, index) => (
//               <PartnerCard 
//                 key={partner.id} 
//                 logo={partner.logo}
//                 name={partner.name}
//                 delay={index}
//                 isLearning={true}
//               />
//             ))}
//           </div>
//         </div>
//       </section>
      
//       {/* CSS for animations */}
//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .card-animate {
//           opacity: 0;
//           animation: fadeInUp 0.6s ease forwards;
//         }
//       `}</style>
//     </div>
//   )
// }

// export default Content5
















import React from 'react'
import centurionLogo from '../assets/StretegicPartnerLogo/CUTM-logo-PNG-1.png';
import amritaLogo from '../assets/StretegicPartnerLogo/Amrita-Hospitl-1-2048x1004.png';
import amtzLogo from '../assets/StretegicPartnerLogo/LOGO-1.png';
import stpiLogo from '../assets/StretegicPartnerLogo/STPI_Preview-removebg-preview.png';
import delhiAiimsLogo from '../assets/StretegicPartnerLogo/DelhiAiimsLogo.png';

// Import learning partner logos
import oneLearningLogo from '../assets/LearningPartnerLogo/One-Learning-logo-01-1.png';
import radbloxLogo from '../assets/LearningPartnerLogo/RADBLOX_Logo_Black__with_Tagline_Final__1_-1-removebg-preview.png';
import experiencedLogo from '../assets/LearningPartnerLogo/LOOGO_5TH_YEARS_page-0001-removebg-preview.png';
import nesaLogo from '../assets/LearningPartnerLogo/WhatsApp_Image_2025-04-26_at_2.03.48_PM-removebg-preview.png';

const PartnerCard = ({ logo, name, delay, isLearning = false }) => {
  return (
    <div 
      className={`bg-white rounded-xl border border-gray-200 p-6 ${isLearning ? 'w-52 h-52' : 'w-44 h-44'} flex items-center justify-center shadow-xl`}
    >
      <img 
        src={logo} 
        alt={name} 
        className="max-w-[100%] max-h-[100%] object-contain"
      />
    </div>
  );
};

const Content5 = () => {
  
  const strategicPartners = [
    {
      id: 1,
      name: "Centurion University",
      logo: centurionLogo
    },
    {
      id: 2,
      name: "Amrita Hospital",
      logo: amritaLogo
    },
    {
      id: 3,
      name: "AMTZ",
      logo: amtzLogo
    },
    {
      id: 4,
      name: "SEPI",
      logo: stpiLogo
    },
    {
      id: 5,
      name: "AIIMS Delhi",
      logo: delhiAiimsLogo
    }
  ];

  // Learning Partners data
  const learningPartners = [
    {
      id: 1,
      name: "One Learning",
      logo: oneLearningLogo
    },
    {
      id: 2,
      name: "Radblox",
      logo: radbloxLogo
    },
    {
      id: 3,
      name: "5 Years Experienced",
      logo: experiencedLogo
    },
    {
      id: 4,
      name: "NESA",
      logo: nesaLogo
    }
  ];

  return (
    <div className="w-full bg-white">
      {/* Strategic Partners Section */}
      <section id="strategic-partners" className="py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#01c2cc]/20 to-[#7a2de7]/20"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-100/30 filter blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-purple-100/20 filter blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <span className="text-blue-600 text-sm font-medium tracking-wider uppercase mb-2">Trusted Collaborations</span>
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent inline-block text-center">
              Strategic Partners
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] mx-auto mt-4"></div>
            <p className="text-gray-600 max-w-2xl text-center mt-6">
              Working with leading institutions to advance medical simulation and healthcare education
            </p>
          </div>
          
          {/* Cards container */}
          <div className="w-full flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {strategicPartners.map((partner, index) => (
              <PartnerCard 
                key={partner.id} 
                logo={partner.logo}
                name={partner.name}
                delay={index}
                isLearning={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Learning Partners Section */}
      <section className="py-16 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#01c2cc]/20 to-[#7a2de7]/20"></div>
        <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-cyan-100/30 filter blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 w-64 h-64 rounded-full bg-blue-100/20 filter blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <span className="text-blue-600 text-sm font-medium tracking-wider uppercase mb-2">Educational Alliances</span>
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent inline-block text-center">
              Learning Partners
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] mx-auto mt-4"></div>
            <p className="text-gray-600 max-w-2xl text-center mt-6">
              Collaborating with industry leaders to provide exceptional educational experiences
            </p>
          </div>
          
          {/* Cards container */}
          <div className="w-full flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {learningPartners.map((partner, index) => (
              <PartnerCard 
                key={partner.id} 
                logo={partner.logo}
                name={partner.name}
                delay={index}
                isLearning={true}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* CSS for animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .card-animate {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
        }
      ` }} />
    </div>
  )
}

export default Content5

