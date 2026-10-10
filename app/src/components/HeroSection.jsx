import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";

/** Vimeo background embed — keep in sync with hero video */
const VIMEO_VIDEO_ID = "1081755449";
const VIMEO_EMBED_SRC = `https://player.vimeo.com/video/${VIMEO_VIDEO_ID}?background=1&autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&byline=0&title=0&controls=0&dnt=1`;
/**
 * Poster from Vimeo CDN (same video) — shows instantly while iframe buffers.
 * Updated if you change VIMEO_VIDEO_ID (run oembed or grab from Vimeo share).
 */
const VIMEO_POSTER_URL =
  "https://i.vimeocdn.com/video/2012603517-45f5193c7fed6b2a95fa3a423f375f42fe7b0af82167eebb65fddce671936adb-d_960?region=us";

const iframeCoverStyle = {
  width: "177.77vh",
  height: "100vh",
  minWidth: "100vw",
  minHeight: "56.25vw",
  pointerEvents: "none",
};

const HeroSection = () => {
  const navigate = useNavigate();
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const onIframeLoad = useCallback(() => {
    setIframeLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden pb-16 pt-20">
      {/* Video layer: poster first (instant), iframe fades in when ready */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <div className="absolute inset-0 h-full w-full">
          {/* iframe stays visible to the browser (better autoplay); poster covers until loaded */}
          <iframe
            src={VIMEO_EMBED_SRC}
            onLoad={onIframeLoad}
            className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
            style={iframeCoverStyle}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            title="Background Video"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <img
            src={VIMEO_POSTER_URL}
            alt=""
            width={1920}
            height={1080}
            loading="eager"
            decoding="async"
            fetchpriority="high"
            className={`absolute inset-0 z-1 h-full w-full object-cover transition-opacity duration-500 ease-out ${iframeLoaded ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            aria-hidden
          />
        </div>
        <div className="absolute inset-0 z-10 bg-black/40" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-screen-xl px-4">
        <div className="relative z-10 flex min-h-[80vh] flex-col justify-center text-left">
          <div className="max-w-2xl">
            <h1 className="mb-6 text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-5xl lg:text-6xl">
              Transforming Learning into{" "}
              <span className="font-bold text-white drop-shadow-lg">Lifesaving Practice</span>
            </h1>
            <p className="mb-8 text-lg font-medium leading-relaxed text-white drop-shadow-md md:text-xl">
              We are a healthcare simulation company dedicated to provide high-quality, immersive simulation
              experience for healthcare professionals. Our simulators are designed to enhance training for complex
              scenarios and improve patient care.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate("/product-list")}
                className="transform cursor-pointer rounded-lg bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700"
              >
                Explore Our Solutions
              </button>
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="transform cursor-pointer rounded-lg border-2 border-white bg-transparent px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-gray-900"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8">
        <button
          type="button"
          onClick={() => navigate("/book-a-demo")}
          className="transform cursor-pointer rounded-lg bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-cyan-600 hover:via-blue-700 hover:to-purple-700 sm:px-5 sm:py-2.5 sm:text-base md:px-6 md:py-3"
        >
          Enquire now
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
