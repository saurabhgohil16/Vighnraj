'use client';

import { motion } from 'framer-motion';

export default function ElephantBackground() {
  const goldFilter = 'invert(75%) sepia(85%) saturate(700%) hue-rotate(350deg) brightness(105%) contrast(105%)';

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Left Elephant Div */}
      <motion.div
        initial={{ x: '-100%', y: 0 }}
        animate={{ x: '0%', y: [0, -15, 0] }}
        transition={{ 
          x: { duration: 2, ease: 'easeOut' }, 
          y: { repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 2 } 
        }}
        className="absolute top-1/4 left-0 w-[50vw] h-[50vw] md:w-[35vw] md:h-[35vw] opacity-[0.15] scale-x-[-1]"
        style={{
          backgroundImage: 'url("/haathi.png")',
          backgroundPosition: 'left center',
          backgroundSize: '200% 100%',
          backgroundRepeat: 'no-repeat',
          filter: goldFilter,
        }}
      />

      {/* Right Elephant Div */}
      <motion.div
        initial={{ x: '100%', y: 0 }}
        animate={{ x: '0%', y: [0, -15, 0] }}
        transition={{ 
          x: { duration: 2, ease: 'easeOut' }, 
          y: { repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 2 } 
        }}
        className="absolute top-1/4 right-0 w-[50vw] h-[50vw] md:w-[35vw] md:h-[35vw] opacity-[0.15] scale-x-[-1]"
        style={{
          backgroundImage: 'url("/haathi.png")',
          backgroundPosition: 'right center',
          backgroundSize: '200% 100%',
          backgroundRepeat: 'no-repeat',
          filter: goldFilter,
        }}
      />

      {/* Blending Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3b0918] via-[#3b0918]/70 to-[#3b0918] z-10"></div>
    </div>
  );
}
