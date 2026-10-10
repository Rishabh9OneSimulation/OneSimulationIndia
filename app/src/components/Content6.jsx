import React from 'react'
import ReactPlayer from 'react-player'

const Content6 = () => {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-black leading-tight">
              Empowering Excellence: Discover ONE Simulation's State-of-the-Art Skill Lab
            </h2>
            
            <div className="space-y-4 mb-10 opacity-60 text-black">
              <p className="text-base leading-relaxed">
              At ONE Simulation, we don't just build skill labs—we engineer environments for clinical mastery. Our advanced skill labs are equipped with world-class infrastructure, integrating High Fidelity simulators and innovative technology to create realistic medical scenarios.
              </p>
              
              <p className="text-base leading-relaxed">
              From meticulous setup to comprehensive training, we ensure institutions and students experience unparalleled hands-on learning. Prepare your healthcare professionals for excellence with immersive simulations that instill confidence, sharpen skills, and drive clinical success.
              </p>
            </div>
            
            <div className="space-y-3 pt-4">
              <p className="text-base font-semibold text-black">
              Ready to transform learning at your institution? 
              </p>
              <p className="text-base font-semibold text-black">
              Connect with ONE Simulation to build your state-of-the-art skill lab today.
              </p>
            </div>
          </div>

          {/* Right Side - Video Player */}
          <div className="relative">
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <ReactPlayer
                  url="https://vimeo.com/981777068?preload=none"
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Content6
