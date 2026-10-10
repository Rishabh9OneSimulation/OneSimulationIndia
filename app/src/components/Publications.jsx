import React, { useState, useEffect } from 'react';
import { publicationData } from '../productData/publications';
import PublicationCard from '../productData/PublicationCard';

const Publications = () => {
  // Format keys to match the image requirements
  const getDisplayCategory = (key) => {
    if (key === 'MusculoskeMSK_Intervention') return 'MSK Intervention Series';
    if (key === 'Computed_Tomography') return 'Computed Tomography';
    return key.replace(/_/g, ' ');
  };

  const rawCategories = Object.keys(publicationData);
  const [activeCategory, setActiveCategory] = useState(rawCategories[0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#f8faff] min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-medium text-black leading-tight">
            Scientific Publications Related to or Supporting <br className="hidden lg:block"/>
            <span className="font-bold text-[#01c2cc]">Simulation</span> Based <span className="font-bold text-[#7a2de7]">Medical Education</span>
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-[#e9e4fc] rounded-2xl p-6 h-full">
              <h3 className="text-xl font-semibold text-black mb-6 px-4">Select by Keywords</h3>
              <ul className="space-y-2">
                {rawCategories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                        activeCategory === category
                          ? 'bg-[#d6ccf5] font-medium text-black border-l-4 border-[#7a2de7]'
                          : 'text-gray-800 hover:bg-[#d6ccf5]'
                      }`}
                    >
                      {getDisplayCategory(category)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-2/3">
            {publicationData[activeCategory] && publicationData[activeCategory].length > 0 ? (
              publicationData[activeCategory].map((pub, index) => (
                <PublicationCard key={index} publication={pub} />
              ))
            ) : (
              <p className="text-gray-500">No publications found for this category.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Publications;
