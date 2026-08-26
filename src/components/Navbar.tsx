'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.gallery'), path: '/gallery' },
    { name: t('nav.history'), path: '/history' },
    { name: t('nav.schedule'), path: '/schedule' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2a0610] border-b border-[#ffcc00]/20 px-4 py-3 flex items-center justify-between shadow-md">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20">
            <Image src="/logo.jpg" alt="Vighnraj Logo" fill className="object-cover" sizes="40px" />
          </div>
        </Link>

        {/* Center: Desktop Links (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-8 text-[#fdfbf6] font-semibold">
          {navLinks.map((link) => {
            const isActive = pathname === link.path || (link.path !== '/' && pathname?.startsWith(link.path));
            return (
              <Link key={link.name} href={link.path} className={`relative hover:text-[#ffcc00] transition-colors py-1 ${isActive ? 'text-[#ffcc00]' : ''}`}>
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="desktopActiveTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#ffcc00] rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Language Selector & Hamburger */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <div 
              className="flex items-center gap-1 cursor-pointer text-[#fdfbf6] hover:text-[#ffcc00] transition-colors" 
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
              </svg>
              <span className="text-sm font-semibold">{locale === 'en' ? 'EN' : locale === 'gu' ? 'GUJ' : 'HIN'}</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-3 h-3 transition-transform duration-200 ${isLangDropdownOpen ? 'rotate-180' : ''}`}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </div>
            
            <AnimatePresence>
              {isLangDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-3 w-36 bg-[#3b0918]/95 backdrop-blur-md border border-[#ffcc00]/20 rounded-xl shadow-xl overflow-hidden flex flex-col z-50"
                >
                  <button 
                    onClick={() => { setLocale('en'); setIsLangDropdownOpen(false); }}
                    className={`px-4 py-3 text-sm text-left hover:bg-white/10 transition-colors ${locale === 'en' ? 'text-[#ffcc00] font-bold' : 'text-[#fdfbf6]'}`}
                  >
                    English (EN)
                  </button>
                  <button 
                    onClick={() => { setLocale('gu'); setIsLangDropdownOpen(false); }}
                    className={`px-4 py-3 text-sm text-left hover:bg-white/10 transition-colors border-t border-white/5 ${locale === 'gu' ? 'text-[#ffcc00] font-bold' : 'text-[#fdfbf6]'}`}
                  >
                    ગુજરાતી (GUJ)
                  </button>
                  <button 
                    onClick={() => { setLocale('hi'); setIsLangDropdownOpen(false); }}
                    className={`px-4 py-3 text-sm text-left hover:bg-white/10 transition-colors border-t border-white/5 ${locale === 'hi' ? 'text-[#ffcc00] font-bold' : 'text-[#fdfbf6]'}`}
                  >
                    हिन्दी (HIN)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Hamburger (Mobile Only) */}
          <motion.button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden text-[#fdfbf6] p-1 hover:text-[#ffcc00] transition-colors"
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
            className="md:hidden fixed top-16 left-0 w-full h-auto py-10 bg-[#3b0918]/90 backdrop-blur-md shadow-2xl border-b border-[#ffcc00]/20 z-40 flex flex-col justify-center items-center"
          >
            <motion.ul
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
                closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
              }}
              className="flex flex-col items-center gap-8"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.path || (link.path !== '/' && pathname?.startsWith(link.path));
                return (
                  <motion.li
                    key={link.name}
                    variants={{
                      open: { opacity: 1, y: 0 },
                      closed: { opacity: 0, y: -20 }
                    }}
                  >
                    <Link 
                      href={link.path} 
                      onClick={() => setIsOpen(false)} 
                      className={`relative flex items-center justify-center text-xl uppercase font-bold transition-colors tracking-wide ${isActive ? 'text-[#ffcc00]' : 'text-[#fdfbf6] hover:text-[#ffcc00]'}`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="mobileActiveTab"
                          className="absolute -left-6 w-2 h-2 rounded-full bg-[#ffcc00]"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                      {link.name}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
