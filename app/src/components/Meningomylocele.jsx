import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const Meningomylocele = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-16 bg-white">
      {/* Main Content */}
      <div className="pb-16 pt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Meningomyelocele
              </h1>
              
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2.5 shrink-0"></div>
                  <p className="text-lg">
                    Designed for highly realistic training in prenatal diagnosis and fetal intervention for Meningomyelocele (Spina Bifida).
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2.5 shrink-0"></div>
                  <p className="text-lg">
                    Practice ultrasound-based fetal assessment, anatomical evaluation, and clinical decision-making in a safe environment.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2.5 shrink-0"></div>
                  <p className="text-lg">
                    Build procedural confidence through immersive, interactive simulation.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Video Player */}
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

      {/* What is Meningomyelocele Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              What is Meningomyelocele?
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Meningomyelocele, also known as open spina bifida, is a congenital neural tube defect in which the spinal canal does not close completely during fetal development. As a result, the spinal cord and protective membranes protrude through an opening in the back, potentially causing neurological impairment, lower limb weakness, bladder and bowel dysfunction, and hydrocephalus. Early prenatal diagnosis and specialized fetal intervention training are essential for improving clinical outcomes.
            </p>
          </div>
        </div>
      </div>

      {/* Challenges in Meningomyelocele Management */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Challenges in Meningomyelocele Management
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
              Managing CDH requires precise diagnosis, fetal assessment, and procedural expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Challenge 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex items-center gap-6">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Accurate Diagnosis
                </h3>
                <p className="text-gray-600 text-sm">
                  Early identification of spinal defects using detailed fetal ultrasound imaging.
                </p>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex items-center gap-6">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Fetal Anatomy Assessment
                </h3>
                <p className="text-gray-600 text-sm">
                  Evaluate the fetal spine, brain, ventricles, and associated anatomical abnormalities.
                </p>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex items-center gap-6">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Clinical Decision Making
                </h3>
                <p className="text-gray-600 text-sm">
                  Interpret imaging findings and determine appropriate prenatal or postnatal management strategies.
                </p>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex items-center gap-6">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Clinical Decision Making
                </h3>
                <p className="text-gray-600 text-sm">
                  Develop confidence in selecting appropriate treatment pathways.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How Our Simulator Solves These Challenges */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12">
              How Our Simulator Solves These Challenges
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="bg-[#eefcf9] rounded-xl p-8 shadow-sm flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/3 shrink-0">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Realistic Anatomical Models
                </h3>
              </div>
              <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">High-Fidelity Fetal Anatomy</h4>
                  <p className="text-gray-600 text-sm">Highly detailed 3D models accurately representing fetal spinal anatomy and neural tube defects.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Pathology Visualization</h4>
                  <p className="text-gray-600 text-sm">Realistic visualization of meningomyelocele lesions, spinal cord exposure, and associated fetal abnormalities.</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#f8f5fc] rounded-xl p-8 shadow-sm flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/3 shrink-0">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Immersive Training Environment
                </h3>
              </div>
              <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Interactive Learning</h4>
                  <p className="text-gray-600 text-sm">Step-by-step guided simulation covering diagnosis, assessment, and intervention planning.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Real-Time Feedback</h4>
                  <p className="text-gray-600 text-sm">Instant performance feedback to improve diagnostic accuracy and procedural understanding.</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#f0f9f1] rounded-xl p-8 shadow-sm flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/3 shrink-0">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Enhanced Diagnostic Skills
                </h3>
              </div>
              <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Ultrasound Interpretation</h4>
                  <p className="text-gray-600 text-sm">Practice identifying spinal defects and associated cranial findings using realistic ultrasound simulations.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Clinical Assessment</h4>
                  <p className="text-gray-600 text-sm">Develop confidence in evaluating fetal neurological abnormalities and treatment options.</p>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#fff9f0] rounded-xl p-8 shadow-sm flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/3 shrink-0">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Customizable Clinical Scenarios
                </h3>
              </div>
              <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Multiple Clinical Cases</h4>
                  <p className="text-gray-600 text-sm">Practice mild, moderate, and severe meningomyelocele cases with varying fetal anatomy.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Adjustable Difficulty Levels</h4>
                  <p className="text-gray-600 text-sm">Training suitable for beginners, residents, fellows, and experienced fetal medicine specialists.</p>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-[#eef2fc] rounded-xl p-8 shadow-sm flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/3 shrink-0">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  User-Friendly Design
                </h3>
              </div>
              <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Portable & Accessible</h4>
                  <p className="text-gray-600 text-sm">Designed for hospitals, simulation centers, and academic institutions.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Intuitive Interface</h4>
                  <p className="text-gray-600 text-sm">Simple workflow that allows learners to focus entirely on clinical education.</p>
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
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12">
              Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Benefit 1 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 text-center shadow-sm">
              <div className="w-12 h-12 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Enhanced Competence
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Builds confidence in performing bipolar cord coagulation, leading to better patient outcomes.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 text-center shadow-sm">
              <div className="w-12 h-12 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Risk-Free Learning
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Safe environment to practice and perfect techniques without real-life risks.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 text-center shadow-sm">
              <div className="w-12 h-12 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Continuing Education
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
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
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12">
              Application
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Application 1 */}
            <div className="bg-[#f5f6fc] border border-gray-200 rounded-xl p-8 space-y-4 shadow-sm">
              <div className="w-10 h-10 bg-[#00d0c5] rounded-md flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                Medical Schools
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Essential tool for teaching bipolar cord coagulation to medical students and residents.
              </p>
            </div>

            {/* Application 2 */}
            <div className="bg-[#f5f6fc] border border-gray-200 rounded-xl p-8 space-y-4 shadow-sm">
              <div className="w-10 h-10 bg-[#8b3dff] rounded-md flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                Hospitals
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Enhances training programs for obstetricians, gynaecologists, and healthcare professionals.
              </p>
            </div>

            {/* Application 3 */}
            <div className="bg-[#f5f6fc] border border-gray-200 rounded-xl p-8 space-y-4 shadow-sm">
              <div className="w-10 h-10 bg-[#00d0c5] rounded-md flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                Simulation Centers
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Perfect addition to any simulation-based education facility.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusion Section */}
      <div className="bg-linear-to-r from-[#21d3cf] to-[#7934f3] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Premier Educational Tool for Meningomyelocele Training
          </h2>
          <p className="text-white text-base leading-relaxed mb-10">
            The Meningomyelocele Simulator offers an immersive learning environment for obstetricians, maternal-fetal medicine specialists, radiologists, sonologists, and trainees.
          </p>
          <Link 
            to="/book-a-demo" 
            className="inline-block bg-white text-[#21d3cf] font-bold px-8 py-3 rounded text-sm transition-all duration-300 hover:shadow-lg"
          >
            Book a Demo Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Meningomylocele;
