import React from 'react';

const BlueSection = ({ title, subtitle, description, imageSrc, imageAlt, actions }) => {
    return (
        <div className="relative w-full bg-gradient-to-r from-[#1f57f5] to-[#04b6fc] overflow-hidden py-10 lg:py-0 lg:min-h-[450px] flex items-center">

            {/* Background Decorative Elements */}
            {/* Top Right Circle Outline */}
            <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] border border-white/20 rounded-full pointer-events-none"></div>

            {/* Bottom Right Glowing Circle */}
            <div className="absolute -bottom-[30%] -right-[5%] w-[400px] h-[400px] bg-cyan-300 rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

            {/* Bottom Right Diamond */}
            <div className="absolute bottom-[15%] right-[10%] w-16 h-16 border border-white/20 transform rotate-45 pointer-events-none"></div>

            {/* Bottom Left Diagonal Line */}
            <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[1px] bg-white/20 transform -rotate-45 pointer-events-none"></div>

            {/* Top Left Faint Glow */}
            <div className="absolute -top-[20%] -left-[10%] w-[400px] h-[400px] bg-blue-400 rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

            <div className="w-full max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 py-10 lg:py-0">

                {/* Left Content (Text) */}
                <div className="w-full lg:w-7/12 text-white lg:pr-8 shrink-0 text-center lg:text-left relative z-10">
                    {/* Decorative Diamond behind Title */}
                    <div className="absolute -top-3 -left-5 w-10 h-10 border border-white/30 transform rotate-45 pointer-events-none hidden lg:block"></div>

                    <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-5xl font-bold mb-3 tracking-wide leading-tight relative z-10">
                        {title}
                    </h1>
                    <h2 className="text-base sm:text-lg lg:text-xl text-white/90 mb-6 font-medium">
                        {subtitle}
                    </h2>
                    <p className="text-sm sm:text-base lg:text-[17px] text-white/80 mb-6 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                        {description}
                    </p>

                    {actions && (
                        <div className="pt-2">
                            {actions}
                        </div>
                    )}
                </div>

                {/* Right Content (Image) */}
                <div className="w-full lg:w-5/12 relative mt-8 lg:mt-0 flex justify-center lg:justify-end items-center">
                    <div className="bg-white p-0.5 rounded-[20px] shadow-2xl w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px]">
                        <img
                            src={imageSrc}
                            alt={imageAlt || title}
                            className="w-full h-[240px] sm:h-[260px] lg:h-[280px] rounded-[14px] object-cover"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BlueSection;
