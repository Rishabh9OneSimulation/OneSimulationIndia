import React, { useRef, useState } from "react";
import mc1 from "../assets/CrausalImages/mc1.jpg";
import mc2 from "../assets/CrausalImages/mc2.jpg";
import mc3 from "../assets/CrausalImages/mc3.jpg";
import mc4 from "../assets/CrausalImages/mc4.jpg";
import mc5 from "../assets/CrausalImages/mc5.jpeg";
import mc6 from "../assets/CrausalImages/mc6.jpeg";
import mc8 from "../assets/CrausalImages/mc8.jpeg";
import mc9 from "../assets/CrausalImages/mc9.jpeg";
import mc10 from "../assets/CrausalImages/mc10.jpeg";
import mc11 from "../assets/CrausalImages/mc11.jpeg";
import mc12 from "../assets/CrausalImages/mc12.jpeg";

import cm2 from "../assets/CrausalImages/cm2.jpg";
import cm3 from "../assets/CrausalImages/cm3.jpg";
import cm4 from "../assets/CrausalImages/cm4.jpg";
import cm5 from "../assets/CrausalImages/cm5.jpg";
import cm6 from "../assets/CrausalImages/cm6.jpg";
import cm7 from "../assets/CrausalImages/cm7.jpg";
import cm8 from "../assets/CrausalImages/cm8.jpg";
import cm9 from "../assets/CrausalImages/cm9.jpg";
import cm10 from "../assets/CrausalImages/cm10.jpg";
import cm11 from "../assets/CrausalImages/cm11.jpg";
import cm12 from "../assets/CrausalImages/cm12.jpg";

const Content4 = () => {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  
  
  const [speeds] = useState({
    row1: 6, 
    row2: 5  
  });
  
  const mcImages = [mc1, mc2, mc3, mc4, mc5, mc6, mc8, mc9, mc10, mc11, mc12];
  const cmImages = [cm2, cm3, cm4, cm5, cm6, cm7, cm8, cm9, cm10, cm11, cm12];

  // Duplicate images to create a seamless loop effect
  const mcImagesDoubled = [...mcImages, ...mcImages];
  const cmImagesDoubled = [...cmImages, ...cmImages];

  return (
    <section className="w-full overflow-hidden bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="container mx-auto px-4 mb-12">
        <div className="text-center relative">
          <h2 className="text-5xl font-bold mt-6 mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#01c2cc] to-[#7a2de7]">
            The Art of Simulation
          </h2>
          
          <div className="flex items-center justify-center my-5">
            <div className="h-px w-16 bg-gray-300"></div>
            <div className="mx-4">
              <svg className="w-7 h-7 text-indigo-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" opacity="0.2"/>
                <path d="M18.364 5.636a9 9 0 010 12.728" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round"/>
                <path d="M5.636 5.636a9 9 0 012.343 9.5" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="h-px w-16 bg-gray-300"></div>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              Explore our gallery to see a wide range of simulation equipment and environments.
              Our high-fidelity simulators provide realistic training experiences for healthcare professionals.
              We offer simulators for various medical specialties, from surgery to emergency medicine.
            </p>
          </div>
          
          <div className="w-24 h-1 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] mx-auto mt-8 rounded-full"></div>
        </div>
      </div>

      <div className="w-full relative px-0">
        <div className="mb-[-8px] relative overflow-hidden">
          <div ref={row1Ref} className="carousel-container">
            <div className="carousel-track row1" style={{ animationDuration: `${speeds.row1}s` }}>
              {mcImagesDoubled.map((image, index) => (
                <div key={`mc-${index}`} className="carousel-item">
                  <div className="relative">
                    <img 
                      src={image}
                      alt={`Medical simulation MC-${index + 1}`} 
                      className="h-[280px] w-auto object-contain bg-white relative z-0"
                      style={{ filter: 'none' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="relative overflow-hidden">
          <div ref={row2Ref} className="carousel-container">
            <div className="carousel-track row2" style={{ animationDuration: `${speeds.row2}s` }}>
              {cmImagesDoubled.map((image, index) => (
                <div key={`cm-${index}`} className="carousel-item">
                  <div className="relative">
                    <img 
                      src={image}
                      alt={`Medical simulation CM-${index + 1}`} 
                      className="h-[340px] w-auto object-contain bg-white relative z-0"
                      style={{ filter: 'none' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom CSS for carousel and hiding scrollbar */}
      <style dangerouslySetInnerHTML={{ __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .carousel-container {
          width: 100%;
          overflow: hidden;
          position: relative;
        }
        
        .carousel-track {
          display: flex;
          gap: 8px;
          width: fit-content;
          animation-name: scrollRightToLeft;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          padding: 8px 0;
        }
        
        .carousel-item {
          flex-shrink: 0;
          overflow: hidden;
          transition: all 0.3s;
        }
        
        @keyframes scrollRightToLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-50% - 4px)); /* Half width + half gap */
          }
        }
      ` }} />
    </section>
  );
};

export default Content4;
