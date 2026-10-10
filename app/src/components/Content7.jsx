import React from 'react'
import ReactPlayer from 'react-player'

const Content7 = () => {
  const testimonials = [
    {
      id: 1,
      videoUrl: "https://vimeo.com/982536060?preload=none",
      timestamp: "00:00",
      isPlaying: false
    },
    {
      id: 2,
      videoUrl: "https://vimeo.com/982536211?preload=none",
      timestamp: "00:17",
      isPlaying: false
    },
    {
      id: 3,
      videoUrl: "https://vimeo.com/982536161?preload=none",
      timestamp: "00:07",
      isPlaying: false
    }
  ]

  return (
    <section id="testimonials" className="w-full py-16 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-black mb-4">
            Voices of Success: 
          </h2>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-black mb-4">
             Testimonials and Inspiring Moments
          </h2>
          <div style={{borderBottom: '2px solid #c5a1f4', margin: '0 auto', width: '150px', backgroundColor: '#c5a1f4'}}></div>
        </div>

        {/* Video Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="relative">
              <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-video relative">
                  <ReactPlayer
                    url={testimonial.videoUrl}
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
                  
                  {/* ONE Simulation Logo - Top Right */}
                  {/* <div className="absolute top-4 right-4 z-10">
                    <div className="bg-white bg-opacity-90 rounded-lg px-3 py-2">
                      <div className="text-xs font-bold text-blue-600">ONE</div>
                      <div className="text-xs text-purple-600">Simulation</div>
                    </div>
                  </div> */}
                  
                  {/* onellearning Logo - Bottom Right */}
                  {/* <div className="absolute bottom-4 right-4 z-10">
                    <div className="bg-white bg-opacity-90 rounded-lg px-3 py-2">
                      <div className="text-xs font-bold">onellearning</div>
                      <div className="text-xs text-gray-600">Advantage Through Competence</div>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Content7
