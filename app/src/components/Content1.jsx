import React from 'react'
import ReactPlayer from 'react-player'

const Content1 = () => {
  return (
    <section className="w-full py-16 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7]">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header Banner */}
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-white mb-8">
            Mock Drills: Bridging Theory with Life-Saving Action.
          </h2>
        </div>

        {/* Main Content Block */}
        <div className=" rounded-xl p-8 md:p-12 shadow-2xl" style={{ backgroundColor: '#444444' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-6 text-gray-200">
              <h3 className="text-xl md:text-2xl font-medium text-white">
                Rehearse, Refine, Repeat: Perfect Your Procedures with ONE Simulation
              </h3>

              <div className="space-y-4">
                <p className=" text-sm leading-relaxed text-white-300">
                  Every challenging clinical case deserves thorough preparation. At ONE Simulation, we believe the key to mastering complex procedures lies in realistic, tailored practice. Bring us your unique use case or specialized procedure, and we’ll deliver a customized simulator precisely engineered for your training needs.
                </p>

                <p className="text-sm leading-relaxed text-white">
                  Collaborate with us and experience how repeated hands-on rehearsal leads to exceptional clinical outcomes. Together, let’s turn your challenging scenarios into confident successes.
                </p>
              </div>



              <div className="space-y-3 pt-4">
                <p className="text-sm text-white">
                  Have a specific procedure in mind?
                </p>
                <p className="text-sm text-white">
                  Reach out today, and let’s craft your perfect solution.
                </p>
              </div>
            </div>

            {/* Right Side - Video Player */}
            <div className="relative">
              <div className="bg-gradient-to-b from-orange-200 to-pink-200 rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-video relative">
                  <ReactPlayer
                    url="https://vimeo.com/1083429547?preload=none"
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



                  {/* Video Overlays */}
                  {/* <div className="absolute top-4 left-4 z-10">
                    <div className="bg-white bg-opacity-90 rounded-lg px-3 py-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">O</span>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-teal-600">ONE</div>
                          <div className="text-xs text-blue-600">Simulation</div>
                        </div>
                      </div>
                    </div>
                  </div> */}


                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  )
}

export default Content1
