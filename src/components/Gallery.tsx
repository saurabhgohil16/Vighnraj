'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

type MediaType = 'photo' | 'video';

export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  publicId?: string;
  blurDataURL?: string;
  event: string;
  year: string;
  aspectRatio: string;
}

export default function Gallery({ initialMedia = [] }: { initialMedia?: MediaItem[] }) {
  const { t, formatNumber } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('All');
  const [mediaType, setMediaType] = useState<'all' | 'photo' | 'video'>('all');
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  // Read year from URL query params on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const yearParam = params.get('year');
      if (yearParam) {
        setSelectedYear(yearParam);
      }
    }
  }, []);

  // Framer Motion variants and swipe settings
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 1,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 1,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    // Pause any active videos immediately before unmounting to prevent animation jank
    const activeVideo = document.getElementById('lightbox-video') as HTMLVideoElement;
    if (activeVideo && typeof activeVideo.pause === 'function') {
      activeVideo.pause();
    }
    
    setDirection(newDirection);
    setLightboxIndex(prev => {
      if (prev === null) return prev;
      let nextIndex = prev + newDirection;
      if (nextIndex < 0) nextIndex = filteredMedia.length - 1;
      if (nextIndex >= filteredMedia.length) nextIndex = 0;
      return nextIndex;
    });
  };

  // Restore hardcoded base events to ensure they always appear in the UI
  const baseEvents = ['All', 'Aagman', 'Sthapana', 'Visargan', 'Other'];
  
  // Dynamically generate filter categories based on actual folders from Cloudinary
  const dynamicEvents = Array.from(new Set(initialMedia.map(item => item.event)));
  
  // Merge them, ensuring base events are always present and in order, while allowing new dynamic folders
  const EVENTS = Array.from(new Set([...baseEvents, ...dynamicEvents]));

  // Group media by year to build albums
  const albumsByYear = initialMedia.reduce((acc, item) => {
    if (!acc[item.year]) acc[item.year] = [];
    acc[item.year].push(item);
    return acc;
  }, {} as Record<string, MediaItem[]>);
  const years = Object.keys(albumsByYear).sort().reverse();

  // Filter media based on selections (only applied when inside an album)
  const filteredMedia = initialMedia.filter((item) => {
    const matchesEvent = activeFilter === 'All' || item.event.trim().toLowerCase() === activeFilter.trim().toLowerCase();
    const matchesMediaType = mediaType === 'all' || item.type === mediaType;
    const matchesYear = item.year === selectedYear;
    return matchesEvent && matchesMediaType && matchesYear;
  });

  return (
    <div className="w-full min-h-[100dvh] bg-transparent flex flex-col relative overflow-hidden">
      
      {/* Background Wrapper */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
        {/* The Rotating Rangoli */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
          className="relative w-[250vw] h-[250vw] md:w-[100vw] md:h-[100vw] max-w-none opacity-[0.10] md:opacity-[0.15]"
        >
          <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-contain">
            {/* Center dot & circles */}
            <circle cx="256" cy="256" r="12" fill="#ffcc00" />
            <circle cx="256" cy="256" r="24" stroke="#ffcc00" strokeWidth="3" />
            <circle cx="256" cy="256" r="32" stroke="#ffcc00" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="256" cy="256" r="48" stroke="#ffcc00" strokeWidth="2" />
            
            {/* Inner 12 petals */}
            <g stroke="#ffcc00" strokeWidth="2" fill="none">
              {Array.from({ length: 12 }).map((_, i) => (
                <path key={`in-petal-${i}`} d="M 256 208 Q 220 150 256 90 Q 292 150 256 208" transform={`rotate(${i * 30} 256 256)`} />
              ))}
            </g>

            {/* Outer 24 lotus petals */}
            <g stroke="#ffcc00" strokeWidth="1.5" fill="none">
              {Array.from({ length: 24 }).map((_, i) => (
                <path key={`out-petal-${i}`} d="M 256 166 Q 235 100 256 40 Q 277 100 256 166" transform={`rotate(${i * 15} 256 256)`} />
              ))}
            </g>

            {/* Dots at the tip of outer petals */}
            <g fill="#ffcc00">
              {Array.from({ length: 24 }).map((_, i) => (
                <circle key={`dot-${i}`} cx="256" cy="30" r="4" transform={`rotate(${i * 15} 256 256)`} />
              ))}
            </g>

            {/* Mid-layer intricate spikes */}
            <g stroke="#ffcc00" strokeWidth="1" fill="none">
              {Array.from({ length: 48 }).map((_, i) => (
                <path key={`spike-${i}`} d="M 256 208 L 260 170 L 256 150 L 252 170 Z" transform={`rotate(${i * 7.5} 256 256)`} />
              ))}
            </g>

            {/* Outer Rings */}
            <circle cx="256" cy="256" r="226" stroke="#ffcc00" strokeWidth="2" />
            <circle cx="256" cy="256" r="234" stroke="#ffcc00" strokeWidth="1" strokeDasharray="2 4" />
            <circle cx="256" cy="256" r="242" stroke="#ffcc00" strokeWidth="4" />
            <circle cx="256" cy="256" r="252" stroke="#ffcc00" strokeWidth="1" />
          </svg>
        </motion.div>
        
        {/* The Gradient Blend Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3b0918] via-[#3b0918]/60 to-transparent z-10"></div>
      </div>

      <div className="relative z-20 flex-1 flex flex-col w-full">
        {selectedYear === null ? (
          <div className="flex-1 w-full p-4">
          
          {/* Premium Header */}
          <div className="w-full text-center py-8">
            <h1 className="text-3xl md:text-5xl font-bold text-[#ffcc00] mb-2">{t('gallery.title')}</h1>
            <p className="text-[#fdfbf6]/70">{t('gallery.subtitle')}</p>
          </div>

          <div className="h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-[#ffcc00]/50 to-transparent my-6"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {years.map((year) => {
              const yearMedia = albumsByYear[year];
              const coverMedia = yearMedia[0];
              
              const customCovers: Record<string, string> = {
                '2025': 'https://res.cloudinary.com/upfoblhr/image/upload/v1787602467/copy_of_whatsapp_image_2026-08-25_at_14115_am.jpg'
              };
              const customCover = customCovers[year];

              return (
                <div
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className="group flex flex-col rounded-2xl overflow-hidden bg-white cursor-pointer transition-all duration-300 shadow-xl shadow-black/40 hover:shadow-2xl hover:shadow-[#ffcc00]/40 hover:-translate-y-1 border border-transparent hover:border-[#ffcc00]/50"
                >
                  <div className="relative aspect-square w-full overflow-hidden">
                    {customCover ? (
                      <Image
                        src={customCover}
                        alt={`${year} Album Cover`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    ) : coverMedia ? (
                      <Image
                        src={coverMedia.type === 'photo' ? coverMedia.url : coverMedia.url.replace(/\.(mp4|webm|mov|ogg)$/i, '.jpg').replace(/vc_auto,?/i, '')}
                        alt={`${year} Album Cover`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#5e0a15] to-[#f4a72d] transition-transform duration-500 group-hover:scale-110" />
                    )}
                  </div>
                  <div className="p-3 text-center bg-[#fdfbf6]">
                    <h3 className="text-[#8b1528] text-lg font-bold">{formatNumber(year)}</h3>
                    <p className="text-gray-500 text-sm font-medium">
                      {yearMedia.length === 0 ? `${formatNumber(0)} ${t('gallery.media')}` : `${formatNumber(yearMedia.length)} ${yearMedia.length === 1 ? t('gallery.item') : t('gallery.items')}`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          {/* Filters Header (Sticky for mobile) */}
          <div className="sticky top-0 z-40 bg-[#2a0610] pt-4 pb-2 space-y-3">
            
            {/* Top Row: Navigation, Media Filter, Title */}
            <div className="flex flex-row items-center justify-between w-full gap-2 px-4">
              
              {/* Left Side: Back Button (Icon Only) */}
              <button 
                onClick={() => { setSelectedYear(null); setActiveFilter('All'); setMediaType('all'); }}
                className="flex items-center justify-center p-2 rounded-full text-[#fdfbf6]/90 hover:text-[#ffcc00] hover:bg-white/10 transition-colors"
                aria-label={t('gallery.back')}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
              </button>

              {/* Center: Interactive Media Filter */}
              <div className="flex flex-row bg-black/20 p-1 rounded-full border border-white/10 flex-shrink-0">
                {(['all', 'photo', 'video'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setMediaType(tab)}
                    className={`relative px-3 py-1 md:px-5 md:py-1.5 text-xs md:text-sm font-medium rounded-full transition-colors z-10 ${
                      mediaType === tab 
                        ? 'text-[#3b0918]' 
                        : 'text-[#fdfbf6]/70 hover:text-white'
                    }`}
                  >
                    {mediaType === tab && (
                      <motion.div
                        layoutId="activeMediaFilter"
                        className="absolute inset-0 bg-[#ffcc00] rounded-full shadow-md -z-10"
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    <span className="capitalize">{tab === 'photo' ? t('gallery.photos') : tab === 'video' ? t('gallery.videos') : t('gallery.all')}</span>
                  </button>
                ))}
              </div>

              {/* Right Side: Album Year */}
              <h2 className="text-[#ffcc00] font-bold text-base md:text-lg whitespace-nowrap">{formatNumber(selectedYear || '')}</h2>
              
            </div>

            {/* Bottom Row: Event Filters */}
            <div className="w-full px-4 pb-2">
              <div className="flex flex-row bg-black/20 p-1 rounded-full overflow-x-auto hide-scrollbar gap-1 w-full max-w-full">
                {EVENTS.map((event) => (
                  <button
                    key={event}
                    onClick={() => setActiveFilter(event)}
                    className={`relative flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap z-10 ${
                      activeFilter === event
                        ? 'text-[#3b0918] font-bold'
                        : 'text-[#fdfbf6]/70 hover:text-white'
                    }`}
                  >
                    {activeFilter === event && (
                      <motion.div
                        layoutId="activeEventFilter"
                        className="absolute inset-0 bg-[#ffcc00] rounded-full shadow-md -z-10"
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    <span className="relative z-20">
                      {event === 'All' ? t('gallery.all') :
                       event === 'Aagman' ? t('events.aagman') :
                       event === 'Sthapana' ? t('events.sthapana') :
                       event === 'Visargan' ? t('events.visargan') :
                       event === 'Other' ? t('events.other') :
                       event}
                    </span>
                  </button>
                ))}
                {/* Spacer to allow scrolling past the last item comfortably */}
                <div className="min-w-[4px] flex-shrink-0"></div>
              </div>
            </div>
            
          </div>

      {/* Content Area (Instagram Style Grid) */}
      <div className="flex-1 w-full pb-6 px-2">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
          {filteredMedia.map((item, index) => (
            <div 
              key={item.id} 
              onClick={() => setLightboxIndex(index)}
              className="relative aspect-square w-full bg-black overflow-hidden cursor-pointer group rounded-xl shadow-lg shadow-black/50 border border-[#ffcc00]/10"
            >
              {item.type === 'photo' ? (
                <Image
                  src={item.url}
                  alt={`${item.event} moment`}
                  fill
                  sizes="33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <>
                  <Image
                    src={item.url.replace(/\.(mp4|webm|mov|ogg)$/i, '.jpg').replace(/vc_auto,?/i, '')}
                    alt={`${item.event} video thumbnail`}
                    fill
                    sizes="33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Central Play Icon Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/30 pointer-events-none">
                    <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/90 drop-shadow-md">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                        <polygon points="5 3 19 12 5 21 5 3" fill="currentColor"></polygon>
                      </svg>
                    </div>
                  </div>
                  {/* Small video indicator in corner */}
                  <div className="absolute top-2 right-2 text-white drop-shadow-md z-10 pointer-events-none">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                      <line x1="7" y1="2" x2="7" y2="22"></line>
                      <line x1="17" y1="2" x2="17" y2="22"></line>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                      <line x1="2" y1="7" x2="7" y2="7"></line>
                      <line x1="2" y1="17" x2="7" y2="17"></line>
                      <line x1="17" y1="17" x2="22" y2="17"></line>
                      <line x1="17" y1="7" x2="22" y2="7"></line>
                    </svg>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        
        {filteredMedia.length === 0 && (
          <div className="w-full text-center py-20 text-[#fdfbf6]/60">
            No {mediaType === 'all' ? 'media' : mediaType === 'photo' ? 'photos' : 'videos'} found.
          </div>
        )}
      </div>
      </>
      )}
      </div>

      {/* Fullscreen Lightbox Overlay */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center overscroll-none overflow-hidden">
          {/* Top Bar / Close Button */}
          <div className="absolute top-0 left-0 right-0 h-16 flex items-center justify-end px-4 z-[110] bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
            <button
              onClick={() => setLightboxIndex(null)}
              className="p-2 min-w-[44px] min-h-[44px] text-white hover:text-brand-saffron transition-colors pointer-events-auto flex justify-center items-center rounded-full bg-black/20"
              aria-label="Close Lightbox"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Main Media Container with Framer Motion Drag/Swipe */}
          <div className="relative w-full h-full flex items-center justify-center px-12 md:px-20 overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={lightboxIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.8}
                style={{ touchAction: 'pan-y' }}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  // Trigger pagination if they swiped fast OR if they simply dragged it more than 50px
                  if (swipe < -swipeConfidenceThreshold || offset.x < -50) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold || offset.x > 50) {
                    paginate(-1);
                  }
                }}
                className="absolute inset-0 flex items-center justify-center px-4 md:px-20 cursor-grab active:cursor-grabbing will-change-transform"
              >
                {filteredMedia[lightboxIndex].type === 'photo' ? (
                  <Image
                    src={filteredMedia[lightboxIndex].url}
                    alt={filteredMedia[lightboxIndex].event || "Fullscreen media"}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                    draggable={false}
                  />
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <video
                      id="lightbox-video"
                      src={filteredMedia[lightboxIndex].url}
                      className="max-h-full max-w-full object-contain pointer-events-auto"
                      controls
                      autoPlay
                      muted
                      playsInline
                      crossOrigin="anonymous"
                      preload="none"
                      draggable={false}
                    />
                    {/* Invisible drag zones on the left and right edges. 
                        This prevents native video controls from swallowing the touch events,
                        while leaving the center and bottom open for Play/Pause and seek bars. */}
                    <div className="absolute top-0 bottom-20 left-0 w-1/4 z-10" />
                    <div className="absolute top-0 bottom-20 right-0 w-1/4 z-10" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          {filteredMedia.length > 1 && (
            <>
              <button
                onClick={(e) => { 
                  e.stopPropagation(); 
                  paginate(-1); 
                }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-2 min-w-[44px] min-h-[44px] text-white hover:text-brand-saffron transition-colors bg-black/40 rounded-full flex items-center justify-center backdrop-blur-md z-[110]"
                aria-label="Previous"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              
              <button
                onClick={(e) => { 
                  e.stopPropagation(); 
                  paginate(1); 
                }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-2 min-w-[44px] min-h-[44px] text-white hover:text-brand-saffron transition-colors bg-black/40 rounded-full flex items-center justify-center backdrop-blur-md z-[110]"
                aria-label="Next"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
