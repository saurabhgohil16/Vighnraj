'use client';
import { useLanguage } from '@/context/LanguageContext';

export default function Schedule() {
  const { t, formatNumber } = useLanguage();

  const events = [
    { key: 'mandap' },
    { key: 'aagman', time: '11-09-2026, 7:00 PM' },
    { key: 'aarti' },
    { key: 'visargan' }
  ];

  return (
    <div className="min-h-screen bg-[#3b0918] pt-8 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#ffcc00] mb-4 drop-shadow-lg">{t('schedule.title')}</h1>
          <p className="text-[#fdfbf6]/80 text-lg max-w-2xl mx-auto">{t('schedule.subtitle')}</p>
          <div className="h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-[#ffcc00]/50 to-transparent my-6"></div>
        </div>

        <div className="relative pr-4 md:pr-0">
          {/* Central Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-[#ffcc00]/50 -translate-x-1/2 rounded-full"></div>

          <div className="space-y-8 md:space-y-12">
            {events.map((event, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-[#ffcc00] rounded-full border-4 border-[#3b0918] shadow-[0_0_10px_rgba(255,204,0,0.8)] -translate-x-1/2 z-10"></div>
                
                {/* Content Card */}
                <div className={`ml-12 md:ml-0 w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className="bg-[#fdfbf6] p-6 rounded-2xl shadow-xl hover:scale-[1.02] transition-transform duration-300 border border-[#ffcc00]/20 group">
                    <h3 className="text-xl md:text-2xl font-bold text-[#3b0918] mb-2">{t(`schedule.${event.key}`)}</h3>
                    {event.time && (
                      <p className="text-[#3b0918]/80 font-semibold">{formatNumber(event.time)}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
