'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const { t, formatNumber } = useLanguage();
  const targetDate = new Date('2026-09-11T19:00:00+05:30').getTime();

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const calculateTimeLeft = () => {
      const difference = targetDate - new Date().getTime();
      
      if (difference <= 0) {
        setIsExpired(true);
        setTimeLeft(null);
        if (timer) clearInterval(timer);
        return;
      }
      
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      });
    };

    calculateTimeLeft(); // initial call
    timer = setInterval(calculateTimeLeft, 1000);
    
    return () => clearInterval(timer);
  }, [targetDate]);

  if (isExpired) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 1, ease: 'easeOut' }} 
        className="flex flex-col items-center justify-center text-center space-y-4 mt-6"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-[#ffcc00] drop-shadow-[0_0_15px_rgba(255,204,0,0.5)]">
          GANPATI BAPPA MORYA!
        </h2>
        <p className="text-xl md:text-2xl text-[#fdfbf6] font-medium">
          Vighnraj Sarkar Padhaar Chuke Hain
        </p>
        <Link href="/gallery">
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }} 
            className="mt-4 px-8 py-3 bg-[#ffcc00] text-[#3b0918] font-bold rounded-full shadow-lg"
          >
            View Aagman Glimpses
          </motion.button>
        </Link>
      </motion.div>
    );
  }

  if (!timeLeft) {
    return <div className="mt-6 min-h-[80px]"></div>; // placeholder to prevent layout shift
  }

  const padNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="mt-6 flex justify-between w-full max-w-sm gap-2">
      {[
        { label: t('countdown.days'), value: timeLeft.days },
        { label: t('countdown.hours'), value: timeLeft.hours },
        { label: t('countdown.mins'), value: timeLeft.minutes },
        { label: t('countdown.secs'), value: timeLeft.seconds }
      ].map((item, index) => (
        <div 
          key={index} 
          className="flex-1 flex flex-col items-center justify-center bg-[#2a0610] border border-[#ffcc00]/30 rounded-xl py-3 shadow-lg"
        >
          <span className="text-[#ffcc00] font-bold text-2xl drop-shadow-[0_0_8px_rgba(255,204,0,0.4)]">
            {formatNumber(padNumber(item.value))}
          </span>
          <span className="text-[10px] text-[#fdfbf6] mt-1 font-medium tracking-wider">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
