import React from 'react';
import { Link } from 'react-router-dom';

// Import team images
import ceoImage from '../assets/ExecutiveImages/CEO.jpeg';
import ctoImage from '../assets/ExecutiveImages/CTO.png';
import productManagerImage from '../assets/Core Team/product-manager-ayush-srivastava.webp';
import simulatorTestingImage from '../assets/simulator_testing_image.jpg';
import lifeAtOneVideo from '../assets/life@onesim_video.mp4';

const LifeAtOne = () => {
  // Team members data
  const teamMembers = [
    {
      name: "Alex B.",
      role: "Engineer",
      image: ctoImage
    },
    {
      name: "Priya D.",
      role: "Designer",
      image: productManagerImage
    },
    {
      name: "Luis G.",
      role: "Clinical Trainer",
      image: ceoImage
    }
  ];

  // Core values
  const coreValues = [
    { icon: "shield", name: "Integrity" },
    { icon: "star", name: "Excellence" },
    { icon: "search", name: "Curiosity" },
    { icon: "heart", name: "Empathy" },
    { icon: "users", name: "Teamwork" },
    { icon: "trending-up", name: "Growth" },
    { icon: "lightbulb", name: "Innovation" },
    { icon: "target", name: "Impact" }
  ];

  // Work activities
  const workActivities = [
    {
      title: "Product design",
      description: "Innovation in action: from idea to simulation tools —engineering meetings and creative solutions.",
      shape: "square"
    },
    {
      title: "Simulator testing",
      description: "Hands-on in the lab: clinical trainers and engineers work together to test and improve healthcare simulators.",
      shape: "circle"
    },
    {
      title: "Team workshops",
      description: "Group brainstorming, collaborative learning, and skill exchanges across healthcare and technology.",
      shape: "triangle"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      quote: "At ONE Simulation, I get to see my work help real clinicians and learners every day. Ownership matters.",
      author: "Team Member"
    },
    {
      quote: "The collaboration here is inspiring —everyone's ideas shape the future of medical training.",
      author: "Team Member"
    },
    {
      quote: "We are constantly learning, not just technical skills but real-world impact—every project saves lives.",
      author: "Team Member"
    }
  ];

  // Icon component
  const Icon = ({ name, className = "w-6 h-6" }) => {
    const icons = {
      shield: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      star: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      search: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      heart: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      users: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      "trending-up": (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      lightbulb: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      target: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    };
    return icons[name] || null;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Video Background */}
      <section className="relative w-full pb-16 md:pb-24 overflow-hidden min-h-[50vh] md:min-h-[60vh]">
        {/* Video Background - Optimized Size */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          >
            <source src={lifeAtOneVideo} type="video/mp4" />
          </video>
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40 z-10"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex flex-col justify-center min-h-[70vh] md:min-h-[80vh]">
            {/* Title with Gradient */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight drop-shadow-lg">
              <span className="bg-gradient-to-r from-[#7a2de7] via-[#01c2cc] to-[#7a2de7] bg-clip-text text-transparent">
                Life at ONE Simulation
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-white font-medium mb-10 max-w-3xl mx-auto drop-shadow-md">
              Where innovation meets purpose in medical education.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/career"
                className="px-8 py-3.5 bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-0.5 transition-all duration-300 text-sm md:text-base"
              >
                Join Our Team
              </Link>
              <Link
                to="/career"
                className="px-8 py-3.5 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 text-sm md:text-base"
              >
                Explore Careers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Features - Alternating Layout */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Innovation & R&D */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Innovation & R&D</h2>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                We're driven by curiosity and our mission to push the boundaries of medical simulation, 
                delivering breakthroughs in healthcare education.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gray-100 rounded-2xl h-64 sm:h-80 md:h-96 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop&q=80" 
                  alt="Innovation & R&D - Medical Technology Research"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/4F46E5/FFFFFF?text=Innovation+%26+R%26D';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Learning & Growth */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20 items-center">
            <div className="order-1 md:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Learning & Growth</h2>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Continuous skill-building through learning from clinicians, active mentorship, 
                and hands-on projects in engineering and design.
              </p>
            </div>
            <div className="order-2 md:order-1">
              <div className="bg-gray-100 rounded-2xl h-64 sm:h-80 md:h-96 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&q=80" 
                  alt="Learning & Growth - Team Learning"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/06B6D4/FFFFFF?text=Learning+%26+Growth';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Collaboration */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Collaboration</h2>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                We work as one. Teamwork drives our passionate, purpose-first culture to make 
                real impact in patient care.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gray-100 rounded-2xl h-64 sm:h-80 md:h-96 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&q=80" 
                  alt="Collaboration - Team Working Together"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/7C3AED/FFFFFF?text=Collaboration';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose-First Culture Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-sm text-gray-500 mb-12">
            purpose-first culture to make real impact in patient care.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: "lightbulb", name: "Innovation" },
              { icon: "trending-up", name: "Growth" },
              { icon: "users", name: "Collaboration" },
              { icon: "heart", name: "Healthcare Impact" }
            ].map((pillar, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 flex items-center justify-center text-gray-700">
                  <Icon name={pillar.icon} className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <p className="text-sm md:text-base font-medium text-gray-700">{pillar.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Activities */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {workActivities.map((activity, index) => {
              const activityImages = {
                "Product design": "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&h=400&fit=crop&q=80",
                "Simulator testing": simulatorTestingImage,
                "Team workshops": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&q=80"
              };
              
              return (
                <div key={index} className="group">
                  <div className="bg-gray-100 rounded-2xl h-48 md:h-56 mb-6 overflow-hidden">
                    <img 
                      src={activityImages[activity.title] || `https://via.placeholder.com/600x400/6366F1/FFFFFF?text=${encodeURIComponent(activity.title)}`}
                      alt={activity.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/600x400/6366F1/FFFFFF?text=${encodeURIComponent(activity.title)}`;
                      }}
                    />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">{activity.title}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">{activity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skill Development Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            Grow with us: skill development in engineering, AI, and medical technology starts on day one.
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
            Our team learns directly from clinicians and educators, blending tech and 
            healthcare every step of the way.
          </p>
        </div>
      </section>

      {/* Team Voices */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">Team voices</h2>
            <p className="text-gray-600 text-base md:text-lg">Real experiences from our team.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members - Temporarily Hidden */}
      {/* <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gray-100 rounded-2xl h-64 md:h-80 mb-4 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Workspace Features */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              { 
                label: "Office", 
                title: "Bright, open spaces", 
                image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&q=80"
              },
              { 
                label: "Labs", 
                title: "Cutting-edge simulators", 
                image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=400&fit=crop&q=80"
              },
              { 
                label: "Team", 
                title: "Celebrations & milestones", 
                image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop&q=80"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-2xl h-48 md:h-56 mb-6 overflow-hidden shadow-sm">
                  <img 
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/600x400/E5E7EB/6B7280?text=${encodeURIComponent(feature.title)}`;
                    }}
                  />
                </div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">{feature.label}</p>
                <p className="text-base font-medium text-gray-700">{feature.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-4 gap-6 md:gap-10">
            {coreValues.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 flex items-center justify-center text-gray-500 group-hover:text-[#01c2cc] transition-colors duration-300">
                  <Icon name={value.icon} className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <p className="text-xs md:text-sm font-medium text-gray-600">{value.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Build the Future of Medical Training with Us
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto text-base md:text-lg">
            Join a mission-driven team shaping healthcare education. Make your mark.
          </p>
          <Link
            to="/career"
            className="inline-block px-8 py-3.5 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 hover:shadow-lg transition-all duration-300 text-sm md:text-base"
          >
            View Open Positions
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LifeAtOne;
