import React from 'react';
import { Link } from 'react-router-dom';

const BelowComp = ({ title, description, buttonText = "Submit Enquiry", buttonLink = "/book-a-demo", className = "" }) => {
    return (
        <section className={`pt-4 pb-12 sm:pb-16 lg:pt-8 lg:pb-20 px-4 sm:px-6 lg:px-20 bg-white ${className}`}>
            <div className="max-w-6xl mx-auto bg-gradient-to-r from-cyan-400 to-purple-600 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 lg:p-16 text-center text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

                <div className="relative z-10">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">{title}</h2>
                    <p className="text-xs sm:text-base lg:text-lg text-white/90 mb-5 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
                        {description}
                    </p>
                    <Link to={buttonLink} className="inline-block bg-white text-purple-600 font-bold px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all text-xs sm:text-base">
                        {buttonText}
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default BelowComp;