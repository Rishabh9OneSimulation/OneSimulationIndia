import React from "react";

const Content2 = () => {
  return (
    <section className="py-20 bg-gray-100">
      {/* Main heading with tagline */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-semibold mb-3">For who?</h2>
        <p className="text-xl text-gray-700">
        ONESimulation is commited to deliver
        
          <br />
          high fidelity & realistic simulation solutions worldwide
        </p>
      </div>

      {/* Three columns grid */}
      <div className="max-w-screen-xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: Healthcare Professionals */}
        <div className="flex flex-col items-center text-center bg-white rounded-lg shadow-sm p-6">
          {/* Icon */}
          <div className="mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" className="text-gray-800">
              <path d="M9 14H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 11V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8.2 22C7.07989 22 6.51984 22 6.09202 21.782C5.71569 21.5903 5.40973 21.2843 5.21799 20.908C5 20.4802 5 19.9201 5 18.8V5.2C5 4.07989 5 3.51984 5.21799 3.09202C5.40973 2.71569 5.71569 2.40973 6.09202 2.21799C6.51984 2 7.07989 2 8.2 2H15.8C16.9201 2 17.4802 2 17.908 2.21799C18.2843 2.40973 18.5903 2.71569 18.782 3.09202C19 3.51984 19 4.0799 19 5.2V18.8C19 19.9201 19 20.4802 18.782 20.908C18.5903 21.2843 18.2843 21.5903 17.908 21.782C17.4802 22 16.9201 22 15.8 22H8.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11 19H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15.5 6.5C15.5 5.11929 14.3807 4 13 4H11C9.61929 4 8.5 5.11929 8.5 6.5C8.5 7.88071 9.61929 9 11 9H13C14.3807 9 15.5 7.88071 15.5 6.5Z" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </div>
          
          {/* Heading */}
          <h3 className="text-3xl font-semibold mb-4">Healthcare Professionals</h3>
          
          {/* Description */}
          <p className="text-gray-700 mb-8">
            Healthcare professionals, including doctors, 
            <br />nurses, and paramedics, can benefit 
            <br />from simulation training.
            <br />Simulators offer a safe and controlled 
            <br />environment to practice critical skills 
            <br />and procedures.
          </p>
          
          
        </div>

        {/* Column 2: Hospitals & Medical Colleges */}
        <div className="flex flex-col items-center text-center bg-white rounded-lg shadow-sm p-6">
          {/* Premium Icon */}
          <div className="mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" className="text-gray-800">
              <path d="M2 22H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M17 22V6C17 4.11438 17 3.17157 16.4142 2.58579C15.8284 2 14.8856 2 13 2H11C9.11438 2 8.17157 2 7.58579 2.58579C7 3.17157 7 4.11438 7 6V22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M21 22V8.5C21 7.09554 21 6.39331 20.6629 5.88886C20.517 5.67048 20.3295 5.48298 20.1111 5.33706C19.6067 5 18.9045 5 17.5 5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 22V8.5C3 7.09554 3 6.39331 3.33706 5.88886C3.48298 5.67048 3.67048 5.48298 3.88886 5.33706C4.39331 5 5.09554 5 6.5 5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 22V19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 16V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 12V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 8V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M10 5H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          
          {/* Heading */}
          <h3 className="text-3xl font-semibold mb-4">Hospitals & Medical Colleges</h3>
          
          {/* Description */}
          <p className="text-gray-700 mb-8">
            Medical students can use simulators to learn
            <br /> basic and advanced medical procedures.
            <br /> Simulators provide hands-on experience 
            <br /> and help students develop clinical 
            <br /> decision-making skills.
          </p>
          
          
        </div>

        {/* Column 3: Training Academies */}
        <div className="flex flex-col items-center text-center bg-white rounded-lg shadow-sm p-6">
          {/* Icon */}
          <div className="mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" className="text-gray-800">
              <path d="M10 22H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M5 9V6.5C5 5.09554 5 4.39331 5.33706 3.88886C5.48298 3.67048 5.67048 3.48298 5.88886 3.33706C6.39331 3 7.09554 3 8.5 3H15.5C16.9045 3 17.6067 3 18.1111 3.33706C18.3295 3.48298 18.517 3.67048 18.6629 3.88886C19 4.39331 19 5.09554 19 6.5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M7 12H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M7 16H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M15 12H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M15 16H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 14C12.8284 14 13.5 13.3284 13.5 12.5C13.5 11.6716 12.8284 11 12 11C11.1716 11 10.5 11.6716 10.5 12.5C10.5 13.3284 11.1716 14 12 14Z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 14V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M2 12C2 10.1144 2 9.17157 2.58579 8.58579C3.17157 8 4.11438 8 6 8H18C19.8856 8 20.8284 8 21.4142 8.58579C22 9.17157 22 10.1144 22 12V16C22 17.8856 22 18.8284 21.4142 19.4142C20.8284 20 19.8856 20 18 20H6C4.11438 20 3.17157 20 2.58579 19.4142C2 18.8284 2 17.8856 2 16V12Z" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </div>
          
          {/* Heading */}
          <h3 className="text-3xl font-semibold mb-4">Training Academies</h3>
          
          {/* Description */}
          <p className="text-gray-700 mb-8">
            Simulators lower training costs, saving on 
            <br /> materials and instructor time, and reduce 
            <br /> potential medical error expenses. 
            <br /> Minimize the need for live patients, 
            <br /> meeting ethical standards in medical education.
          </p>
          
          
          
        </div>
      </div>
    </section>
  );
};

export default Content2;
