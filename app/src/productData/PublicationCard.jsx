import React, { useState } from 'react';

const PublicationCard = ({ publication }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const maxLength = 300;
  const isLongText = publication.description && publication.description.length > maxLength;

  const displayText = !isExpanded && isLongText
    ? publication.description.slice(0, maxLength) + '...'
    : publication.description;

  return (
    <div className="bg-white rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] p-6 mb-6 border border-gray-100">
      <h3 className="text-[#1e1b4b] font-semibold text-xl mb-3 leading-tight">{publication.name}</h3>

      <div className="text-gray-600 text-sm mb-4 text-justify">
        <p className="inline">
          {displayText}
        </p>
        {!isExpanded && isLongText && (
          <span
            className="text-gray-800 font-semibold cursor-pointer ml-1 hover:underline"
            onClick={handleToggle}
          >
            See More
          </span>
        )}
        {isExpanded && isLongText && (
          <span
            className="text-gray-800 font-semibold cursor-pointer ml-1 hover:underline"
            onClick={handleToggle}
          >
            See Less
          </span>
        )}
      </div>

      <a
        href={publication.url || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-medium px-6 py-2 rounded-md transition-all mt-2"
      >
        Read Article
      </a>
    </div>
  );
};

export default PublicationCard;