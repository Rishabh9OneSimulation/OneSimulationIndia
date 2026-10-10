import React from 'react';
import BelowPart from './BelowPart';

const ScarEctopic = () => {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-white font-inter">
      {/* Main Content */}
      <div className="pb-16 pt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Scar Ectopic
              </h1>
              
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2.5 shrink-0"></div>
                  <p className="text-lg">
                    Designed for realistic training in the diagnosis and management of Cesarean Scar Ectopic Pregnancy (CSEP).
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2.5 shrink-0"></div>
                  <p className="text-lg">
                    Practice ultrasound-guided assessment, diagnosis, and minimally invasive treatment planning in a safe simulation environment.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2.5 shrink-0"></div>
                  <p className="text-lg">
                    Improve clinical confidence through immersive, hands-on procedural training.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Video Player Placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                <div className="aspect-video relative bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-gray-500">Video Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* What is Section */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-black mb-6">What is Scar Ectopic?</h2>
          <p className="text-gray-500 leading-relaxed">
            A Cesarean Scar Ectopic Pregnancy (CSEP) is a rare form of ectopic pregnancy in which the gestational sac implants within the scar of a previous cesarean section. If not diagnosed and managed early, it can lead to severe hemorrhage, uterine rupture, and fertility complications. Early ultrasound diagnosis and timely intervention are critical for preserving maternal health and future fertility.
          </p>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-black mb-12">Challenges in Scar Ectopic</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="bg-red-100 text-red-500 p-3 rounded-full shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-black text-lg mb-2">Early Diagnosis</h3>
                <p className="text-gray-500">Identify implantation within the previous cesarean scar using high-resolution ultrasound.</p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="bg-orange-100 text-orange-500 p-3 rounded-full shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-black text-lg mb-2">Ultrasound Assessment</h3>
                <p className="text-gray-500">Evaluate gestational sac location, myometrial thickness, vascularity, and surrounding pelvic anatomy.</p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="bg-yellow-100 text-yellow-500 p-3 rounded-full shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-black text-lg mb-2">Treatment Planning</h3>
                <p className="text-gray-500">Select the most appropriate management approach based on clinical findings and patient condition.</p>
              </div>
            </div>
            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="bg-purple-100 text-purple-500 p-3 rounded-full shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-black text-lg mb-2">Procedural Precision</h3>
                <p className="text-gray-500">Perform minimally invasive interventions while minimizing the risk of bleeding and uterine injury.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-black mb-12">How Our Simulator Solves These Challenges</h2>
          <div className="space-y-6">
            {/* Card 1 */}
            <div className="bg-cyan-50 rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-black mb-6">Realistic Anatomical Models</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-black mb-2">High-Fidelity Female Pelvic Anatomy</h4>
                  <p className="text-gray-600 text-sm">Realistic uterus, cervix, ovaries, and fallopian tube models designed for authentic procedural training.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">Pathology Visualization</h4>
                  <p className="text-gray-600 text-sm">Realistic representation of scar ectopic implantation with multiple clinical presentations.</p>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-purple-50 rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-black mb-6">Immersive Training Environment</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-black mb-2">Interactive Learning</h4>
                  <p className="text-gray-600 text-sm">Step-by-step guided simulation covering diagnosis, assessment, and intervention planning.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">Real-Time Feedback</h4>
                  <p className="text-gray-600 text-sm">Instant performance feedback to improve diagnostic accuracy and procedural understanding.</p>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-green-50 rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-black mb-6">Enhanced Diagnostic Skills</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-black mb-2">Ultrasound Interpretation</h4>
                  <p className="text-gray-600 text-sm">Develop expertise in identifying scar ectopic pregnancy and differentiating it from other early pregnancy conditions.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">Clinical Decision Support</h4>
                  <p className="text-gray-600 text-sm">Practice evidence-based management strategies through realistic case scenarios.</p>
                </div>
              </div>
            </div>
            {/* Card 4 */}
            <div className="bg-orange-50 rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-black mb-6">Customizable Clinical Scenarios</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-black mb-2">Multiple Clinical Cases</h4>
                  <p className="text-gray-600 text-sm">Train with early, advanced, and complex scar ectopic pregnancy cases.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">Adjustable Difficulty Levels</h4>
                  <p className="text-gray-600 text-sm">Designed for residents, fellows, obstetricians, gynecologists, and maternal-fetal medicine specialists.</p>
                </div>
              </div>
            </div>
            {/* Card 5 */}
            <div className="bg-[#eef2fc] rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-black mb-6">User-Friendly Design</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-black mb-2">Portable & Accessible</h4>
                  <p className="text-gray-600 text-sm">Designed for hospitals, simulation centers, and academic institutions.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">Intuitive Interface</h4>
                  <p className="text-gray-600 text-sm">Simple workflow that allows learners to focus entirely on clinical education.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-black mb-12">Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div className="text-blue-600 mb-6">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="font-bold text-black text-lg mb-4">Enhanced Competence</h3>
              <p className="text-gray-500 text-sm">Builds confidence in performing bipolar cord coagulation, leading to better patient outcomes.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div className="text-green-500 mb-6">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-black text-lg mb-4">Risk-Free Learning</h3>
              <p className="text-gray-500 text-sm">Safe environment to practice and perfect techniques without real-life risks.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div className="text-purple-500 mb-6">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-bold text-black text-lg mb-4">Continuing Education</h3>
              <p className="text-gray-500 text-sm">Ideal for ongoing professional development and skill enhancement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-black mb-12">Application</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#f3f4fa] p-8 rounded-xl shadow-sm border border-gray-50">
              <div className="bg-[#00c6d3] w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-bold text-black text-lg mb-3">Medical Schools</h3>
              <p className="text-gray-600 text-sm">Essential tool for teaching bipolar cord coagulation to medical students and residents.</p>
            </div>
            
            <div className="bg-[#f3f4fa] p-8 rounded-xl shadow-sm border border-gray-50">
              <div className="bg-[#8b5cf6] w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="font-bold text-black text-lg mb-3">Hospitals</h3>
              <p className="text-gray-600 text-sm">Enhances training programs for obstetricians, gynaecologists, and healthcare professionals.</p>
            </div>
            
            <div className="bg-[#f3f4fa] p-8 rounded-xl shadow-sm border border-gray-50">
              <div className="bg-[#00c6d3] w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="font-bold text-black text-lg mb-3">Simulation Centers</h3>
              <p className="text-gray-600 text-sm">Perfect addition to any simulation-based education facility.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA Section */}
      <BelowPart 
        title="Premier Educational Tool for Scar Ectopic Training"
        description="The Scar Ectopic Simulator provides a comprehensive learning experience for obstetricians, gynecologists, maternal-fetal medicine specialists, radiologists, and trainees. Through realistic ultrasound simulation, interactive clinical cases, and guided procedural workflows, learners can strengthen diagnostic skills, improve treatment planning, and build confidence in managing cesarean scar ectopic pregnancies."
      />
    </div>
  );
};

export default ScarEctopic;
