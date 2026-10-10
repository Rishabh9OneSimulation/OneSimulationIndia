import React from 'react';
import { Link } from 'react-router-dom';

const BelowPart = ({ title, description }) => {
  return (
    <div className="bg-linear-to-r from-[#21d3cf] to-[#7934f3] py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          {title}
        </h2>
        <p className="text-white text-base leading-relaxed mb-10">
          {description}
        </p>
        <Link 
          to="/book-a-demo" 
          className="inline-block bg-white text-[#21d3cf] font-bold px-8 py-3 rounded text-sm transition-all duration-300 hover:shadow-lg"
        >
          Submit Enquiry
        </Link>
      </div>
    </div>
  );
};

export default BelowPart;
