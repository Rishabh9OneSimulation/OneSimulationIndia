import React from "react";
import { Link } from "react-router-dom";

const Card = ({
  id,
  image,
  name,
  description,
  link,
  imageFit = "object-cover",
  disableZoom = false,
  imgClassName = "",
  containerAspect = "aspect-video"
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden group">
      {/* Image Container */}
      <div className={`relative ${containerAspect} w-full overflow-hidden bg-gray-50 border-b border-gray-100 shrink-0 flex items-center justify-center`}>
        <img
          src={image}
          alt={name}
          className={`w-full h-full ${imageFit} object-center ${disableZoom ? "" : "transform group-hover:scale-105 transition-transform duration-500"} ${imgClassName}`}
          loading="lazy"
        />
        {/* Subtle Overlay on hover */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
          {name}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
          {description}
        </p>

        {/* Action Button */}
        <div className="mt-auto pt-2">
          <Link
            to={link}
            className="inline-flex items-center justify-between w-full px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] hover:from-[#00b5be] hover:to-[#6d25d1] transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span>Explore More</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;