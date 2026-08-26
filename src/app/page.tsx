'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Countdown from '@/components/Countdown';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t, formatNumber } = useLanguage();
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="w-full bg-transparent">
      {/* Padded Container for Hero - Global Margins */}
      <div className="p-4 md:p-8 lg:p-10">
        {/* Responsive Hero Section - Floating Card */}
        <div className="relative w-full h-[60vh] md:h-[75vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center px-4 border border-white/10">

          {/* Background Video */}
          <video
            ref={videoRef}
            src="https://res.cloudinary.com/upfoblhr/video/upload/v1787600845/0825_1.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
          />

          {/* Dark Red/Maroon Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#5e0a15] via-[#5e0a15]/60 to-transparent z-10"></div>

          {/* Controls */}
          {/* Mute/Unmute Top Right */}
          <button
            onClick={toggleMute}
            className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm border border-white/20 text-white hover:bg-black/50 transition-colors md:top-8 md:right-8"
          >
            {isMuted ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6 4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
              </svg>
            )}
          </button>

          {/* Play/Pause Bottom Right */}
          <button
            onClick={togglePlay}
            className="absolute bottom-6 right-6 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm border border-white/20 text-[#ffcc00] shadow-lg hover:bg-black/50 hover:scale-105 transition-transform md:bottom-8 md:right-8"
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75.75V5.25Z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 ml-1">
                <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
              </svg>
            )}
          </button>

          {/* Centered Hero Content */}
          <div className="relative z-20 w-full md:max-w-3xl flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-[#ffcc00] leading-tight drop-shadow-md mb-2 uppercase tracking-tight">
              {t('home.headline')}
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-[#ffcc00] font-semibold drop-shadow-md mb-2 md:mb-4">
              {formatNumber(t('home.date'))}
            </p>
            <p className="text-base md:text-lg text-[#fdfbf6] max-w-lg mx-auto drop-shadow-sm mb-6">
              {t('home.subtitle')}
            </p>

            {/* Limit max-w to prevent large stretching */}
            <div className="w-full max-w-sm md:max-w-md mx-auto">
              <Countdown />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="px-4 pb-8 md:max-w-4xl md:mx-auto md:px-0 md:pt-4 md:pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/gallery" className="flex flex-col items-center justify-center p-6 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-black/40 hover:border-[#ffcc00]/30 transition-all hover:-translate-y-1 duration-300 group">
            <div className="w-14 h-14 bg-[#ffcc00]/10 rounded-full flex items-center justify-center mb-3 text-[#ffcc00] group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
            </div>
            <span className="text-[#fdfbf6] font-bold text-sm md:text-base group-hover:text-[#ffcc00] transition-colors">{t('nav.gallery')}</span>
          </Link>

          <Link href="/history" className="flex flex-col items-center justify-center p-6 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-black/40 hover:border-[#ffcc00]/30 transition-all hover:-translate-y-1 duration-300 group">
            <div className="w-14 h-14 bg-[#ffcc00]/10 rounded-full flex items-center justify-center mb-3 text-[#ffcc00] group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <span className="text-[#fdfbf6] font-bold text-sm md:text-base group-hover:text-[#ffcc00] transition-colors">{t('nav.history')}</span>
          </Link>

          <Link href="/schedule" className="flex flex-col items-center justify-center p-6 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-black/40 hover:border-[#ffcc00]/30 transition-all hover:-translate-y-1 duration-300 group">
            <div className="w-14 h-14 bg-[#ffcc00]/10 rounded-full flex items-center justify-center mb-3 text-[#ffcc00] group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </svg>
            </div>
            <span className="text-[#fdfbf6] font-bold text-sm md:text-base group-hover:text-[#ffcc00] transition-colors">{t('nav.schedule')}</span>
          </Link>

          <Link href="/contact" className="flex flex-col items-center justify-center p-6 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-black/40 hover:border-[#ffcc00]/30 transition-all hover:-translate-y-1 duration-300 group">
            <div className="w-14 h-14 bg-[#ffcc00]/10 rounded-full flex items-center justify-center mb-3 text-[#ffcc00] group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.909A2.25 2.25 0 0 1 2.25 6.993V6.75m19.5 0v.243m0 0a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.909a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            <span className="text-[#fdfbf6] font-bold text-sm md:text-base group-hover:text-[#ffcc00] transition-colors">{t('nav.contact')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
