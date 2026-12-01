import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import heroBackgroundVideo from "../assets/videos/background.mp4";

/**
 * Poster image displayed immediately while the hero video buffers.
 */
const HERO_POSTER_URL =
  "https://i.vimeocdn.com/video/2012603517-45f5193c7fed6b2a95fa3a423f375f42fe7b0af82167eebb65fddce671936adb-d_960?region=us";

const HeroSection = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    // Ensure muted state is set directly on the DOM node for reliable autoplay
    video.muted = true;
    video.defaultMuted = true;

    let revealed = false;

    const cleanupListeners = () => {
      video.removeEventListener("canplaythrough", tryRevealVideo);
      video.removeEventListener("playing", tryRevealVideo);
      video.removeEventListener("progress", tryRevealVideo);
      video.removeEventListener("timeupdate", tryRevealVideo);
    };

    const tryRevealVideo = () => {
      if (revealed) return;

      if (video.paused) {
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
        return;
      }

      // Reveal once enough video data is buffered for smooth, buffer-free playback
      let readyToReveal = video.readyState >= 4;
      if (!readyToReveal && video.readyState >= 3 && video.buffered.length > 0) {
        const t = video.currentTime;
        for (let i = 0; i < video.buffered.length; i += 1) {
          if (video.buffered.start(i) <= t && video.buffered.end(i) - t >= 2) {
            readyToReveal = true;
            break;
          }
        }
      }

      if (readyToReveal) {
        revealed = true;
        setIsVideoReady(true);
        cleanupListeners();
      }
    };

    video.addEventListener("canplaythrough", tryRevealVideo);
    video.addEventListener("playing", tryRevealVideo);
    video.addEventListener("progress", tryRevealVideo);
    video.addEventListener("timeupdate", tryRevealVideo);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
    tryRevealVideo();

    return cleanupListeners;
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden pb-16 pt-20">
      {/* Video layer: poster first (instant), muted looping video fades in once buffered */}
      <div className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden">
        <div className="relative h-full w-full">
          <video
            ref={videoRef}
            src={heroBackgroundVideo}
            poster={HERO_POSTER_URL}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
            aria-hidden="true"
          />
          <img
            src={HERO_POSTER_URL}
            alt=""
            width={1920}
            height={1080}
            loading="eager"
            decoding="async"
            fetchpriority="high"
            className={`absolute inset-0 z-1 h-full w-full object-cover transition-opacity duration-500 ease-out ${
              isVideoReady ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
            aria-hidden="true"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10 bg-black/40" />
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
