'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  photoUrl: string;
  aagmanDate?: string;
  publicId?: string;
}

const MILESTONES: Milestone[] = [
  { 
    id: '1', 
    year: '2015', 
    title: 'Foundation', 
    description: 'The Vighnraj Pandal was established by dedicated local community leaders with a vision to unite devotees in grand celebration.', 
    photoUrl: 'https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f',
    aagmanDate: '17 Sept 2015'
  },
  { 
    id: '2', 
    year: '2018', 
    title: 'First Maha Aarti', 
    description: 'The pandal hosted its first large-scale Maha Aarti, attended by thousands of devotees from neighboring communities.', 
    photoUrl: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2',
    aagmanDate: '13 Sept 2018'
  },
  { 
    id: '3', 
    year: '2021', 
    title: 'Digital Darshan', 
    description: 'Introduced live streaming capabilities to connect with global devotees during unprecedented times, expanding our community.', 
    photoUrl: 'https://images.unsplash.com/photo-1572949645841-094f3a9c4c94',
    aagmanDate: '10 Sept 2021'
  },
  { 
    id: '4', 
    year: '2025', 
    title: 'A Decade of Devotion', 
    description: 'Celebrating 10 years of community service and devotion with the launch of our immersive digital heritage platform.', 
    photoUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f7415e',
    aagmanDate: '22 August 2025'
  },
];

// Timeline Item Component for individual fade-in animation
function TimelineItem({ milestone, index, isLast, onSelect }: { milestone: Milestone; index: number; isLast: boolean; onSelect: (m: Milestone) => void }) {
  const { t, formatNumber } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );
    
    if (itemRef.current) {
      observer.observe(itemRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={itemRef}
      className={`relative pl-8 md:pl-10 pb-12 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {/* Subtle Golden Vertical Line (skip for last item if you want it to end, or keep full length) */}
      {!isLast && (
        <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-[#ffcc00]/30" />
      )}

      {/* Glowing Gold Dot */}
      <div className="absolute left-[5px] top-2 w-[14px] h-[14px] rounded-full bg-[#ffcc00] shadow-[0_0_12px_rgba(255,204,0,0.8)] border-2 border-[#3b0918] z-10" />

      {/* Content Card */}
      <div 
        onClick={() => onSelect(milestone)}
        className="flex flex-col md:flex-row bg-black/30 backdrop-blur-md border border-[#ffcc00]/20 rounded-2xl overflow-hidden shadow-xl hover:border-[#ffcc00]/50 hover:scale-[1.02] cursor-pointer transition-all duration-300 w-full mb-8 group"
      >
        
        {/* The Image Section */}
        <div className="relative w-full md:w-2/5 h-56 md:h-auto shrink-0 overflow-hidden">
          <Image
            src={milestone.photoUrl}
            alt={`${milestone.year} - ${milestone.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#3b0918]/80 to-transparent"></div>
        </div>
        
        {/* The Text Content Section */}
        <div className="p-6 md:p-8 flex flex-col justify-center w-full md:w-3/5">
          <span className="text-sm font-semibold text-[#ffcc00]/70 mb-2 tracking-wider uppercase">
            {formatNumber(milestone.year)}
          </span>
          <h3 className="text-2xl md:text-3xl font-bold text-[#ffcc00] mb-4">
            {t(`history.m${milestone.id}_title`) !== `history.m${milestone.id}_title` ? t(`history.m${milestone.id}_title`) : milestone.title}
          </h3>
          <p className="text-base md:text-lg text-[#fdfbf6]/90 leading-relaxed">
            {t(`history.m${milestone.id}_desc`) !== `history.m${milestone.id}_desc` ? t(`history.m${milestone.id}_desc`) : milestone.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HistoryTimeline({ initialMilestones = MILESTONES }: { initialMilestones?: Milestone[] }) {
  const { t } = useLanguage();
  const [selectedCard, setSelectedCard] = useState<Milestone | null>(null);

  return (
    <section className="w-full min-h-[100dvh] bg-transparent py-8 px-4 sm:px-6 md:px-8 flex flex-col items-center">
      
      {/* Header Section */}
      <div className="text-center mb-10 mt-4">
        <h1 className="text-4xl md:text-5xl font-bold text-[#ffcc00] mb-4 drop-shadow-lg">
          {t('history.title')}
        </h1>
        <p className="text-base md:text-lg text-[#fdfbf6]/90 leading-relaxed max-w-2xl mx-auto">
          {t('history.subtitle')}
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative w-full max-w-4xl mx-auto">
        {(initialMilestones || []).map((milestone, index) => (
          <TimelineItem 
            key={milestone?.id || index} 
            milestone={milestone}
            index={index}
            isLast={index === (initialMilestones?.length || 0) - 1} 
            onSelect={setSelectedCard}
          />
        ))}
      </div>
      
      {/* Cinematic Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setSelectedCard(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#3b0918] border border-[#ffcc00]/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 z-20 text-[#ffcc00] p-2 bg-black/20 rounded-full hover:bg-black/50 transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              {/* Modal Image */}
              <div className="relative h-48 md:h-64 w-full shrink-0">
                <Image
                  src={selectedCard.photoUrl}
                  alt={selectedCard.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3b0918] to-transparent"></div>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8 overflow-y-auto">
                <h3 className="text-3xl font-bold text-[#ffcc00] mb-2">{selectedCard.title}</h3>
                
                {/* Dates Row */}
                {selectedCard.aagmanDate && (
                  <div className="border-y border-[#ffcc00]/20 py-3 my-4 flex justify-center items-center bg-black/10 rounded-lg px-4">
                    <span className="text-[#fdfbf6] font-medium text-lg">
                      Aagman: <span className="text-[#ffcc00] font-bold ml-2">{selectedCard.aagmanDate}</span>
                    </span>
                  </div>
                )}

                <p className="text-[#fdfbf6]/90 leading-relaxed mb-6">
                  {selectedCard.description}
                </p>

                {/* Footer/CTA */}
                <div className="mt-6">
                  <Link href={`/gallery?year=${selectedCard.year}`} className="block w-full group">
                    <div className="w-full py-4 bg-gradient-to-r from-[#ffcc00] to-[#e6b800] text-[#3b0918] font-bold rounded-xl shadow-lg group-hover:brightness-110 group-hover:scale-[1.02] transition-all flex items-center justify-center gap-2 text-lg">
                      View {selectedCard.year} Gallery
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
