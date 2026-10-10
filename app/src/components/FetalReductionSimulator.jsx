import React from "react";
import { Link } from "react-router-dom";

const FetalReductionSimulator = () => {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      {/* Main Content */}
      <div className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Fetal Reduction Procedure Simulator
                <span className="block mt-2">Unmatched Realism & Immersive Training</span>
              </h1>
              
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-lg">
                    Expertly designed to offer healthcare professionals a <strong>highly realistic and immersive training experience</strong> for fetal reduction procedures.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-lg">
                    Accurately replicates the complexities and challenges, ensuring users develop <strong>necessary skills and confidence</strong> in a controlled environment.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-lg">
                    Perfect for <strong>medical schools, hospitals, and simulation centers</strong> — enhancing patient care and outcomes.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Video Player */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                <div className="aspect-video relative bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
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

      {/* What is Fetal Reduction Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              What is Fetal Reduction?
            </h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Fetal reduction, also known as <strong>selective reduction</strong>, is a procedure performed to reduce the number of fetuses in a multiple pregnancy. This is often done to <strong>decrease the risk of complications</strong> and improve the chances of a healthy outcome for the remaining fetuses. The procedure involves using ultrasound guidance to inject a substance into the selected fetus, causing its heart to stop.
            </p>
          </div>
        </div>
      </div>

      {/* Challenges in Fetal Reduction Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Challenges in Fetal Reduction
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-12">
              Performing fetal reduction requires precision, expertise, and experience due to several inherent challenges:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Challenge 1 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Accurate Targeting
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Ensuring precise targeting of the selected fetus without affecting the others.
                  </p>
                </div>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Ultrasound Guidance
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Proficient use of ultrasound to guide the needle accurately during the procedure.
                  </p>
                </div>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Patient Safety and Comfort
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Minimizing discomfort and risks to the patient during the procedure.
                  </p>
                </div>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Emotional Sensitivity
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Handling the emotional aspects of the procedure with care and professionalism.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How Our Simulator Solves These Challenges */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How Our Simulator Solves These Challenges
            </h2>
          </div>

          {/* Realistic Anatomical Models */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Realistic Anatomical Models
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">High-Quality Biomaterials</h4>
                    <p className="text-gray-700">Specific biomaterials mimic the texture and resistance of real human tissues, providing a lifelike experience.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Detailed Anatomy</h4>
                    <p className="text-gray-700">Accurately replicates the pelvic region, uterus, and fetuses for comprehensive training.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Immersive Training Environment */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Immersive Training Environment
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Interactive Learning</h4>
                    <p className="text-gray-700">Step-by-step guidance through the fetal reduction procedure enhances learning outcomes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Real-Time Feedback</h4>
                    <p className="text-gray-700">Immediate feedback on technique and accuracy helps refine skills.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Diagnostic Skills */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Enhanced Diagnostic Skills
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Precise Targeting Practice</h4>
                    <p className="text-gray-700">Allows for repeated practice of accurate targeting and needle placement in a safe, controlled environment.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Ultrasound Guidance Simulation</h4>
                    <p className="text-gray-700">Integrates real-life ultrasound imaging to guide the procedure, improving proficiency.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customizable Scenarios */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Customizable Scenarios
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Varied Clinical Conditions</h4>
                    <p className="text-gray-700">Simulate a range of scenarios from routine to complex cases, ensuring thorough preparation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Adjustable Difficulty Levels</h4>
                    <p className="text-gray-700">Tailor the training experience to match the user's skill level, from beginners to advanced practitioners.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Technology Integration */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                AI Technology Integration
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Adaptive Learning</h4>
                    <p className="text-gray-700">Utilizes AI to adapt scenarios based on user performance, providing a personalized training experience.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Real-Time Analytics</h4>
                    <p className="text-gray-700">AI-driven analytics offer detailed insights into performance, helping users identify areas for improvement.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* User-Friendly Design */}
          <div>
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                User-Friendly Design
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Portable and Durable</h4>
                    <p className="text-gray-700">Designed for easy transport and setup in various training environments.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Intuitive Interface</h4>
                    <p className="text-gray-700">Simple controls allow users to focus on learning the procedure rather than the technology.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Enhanced Competence
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Builds confidence and competence in performing fetal reduction, leading to better patient outcomes.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Risk-Free Learning
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Provides a safe environment to practice and perfect techniques without real-life risks.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white border-2 border-gray-300 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-12 h-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Continuing Education
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Ideal for ongoing professional development and skill enhancement.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Applications Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Application 1 - Medical Schools */}
            <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-8 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#01c2cc] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Medical Schools
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Essential tool for teaching fetal reduction to medical students and residents.
              </p>
            </div>

            {/* Application 2 - Hospitals */}
            <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-8 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#7a2de7] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Hospitals
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Enhances training programs for obstetricians, gynecologists, and other healthcare professionals.
              </p>
            </div>

            {/* Application 3 - Simulation Centers */}
            <div className="bg-gradient-to-br from-[#01c2cc]/10 to-[#7a2de7]/10 rounded-xl p-8 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#01c2cc] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Simulation Centers
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Perfect addition to any simulation-based education facility.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusion Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-purple-600 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Premier Educational Tool for Fetal Reduction Training
          </h2>
          <p className="text-xl text-white/90 leading-relaxed mb-8">
            The Fetal Reduction Procedure Simulator stands out as a premier educational tool, offering unmatched realism and an immersive learning experience. By incorporating this simulator into your training programs, you can ensure that healthcare professionals are well-prepared to perform fetal reduction procedures with confidence and accuracy, ultimately improving patient care and outcomes. With the integration of specific biomaterials and AI technology, our simulators provide a realistic experience that closely mimics real human tissues and clinical conditions.
          </p>
          <Link 
            to="/book-a-demo" 
            className="inline-block bg-white text-purple-600 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Book a Demo Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FetalReductionSimulator;

