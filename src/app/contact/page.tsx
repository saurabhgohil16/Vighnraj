'use client';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch('https://formsubmit.co/ajax/crickhights4@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-[#3b0918] pt-8 pb-2 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">

          {/* Left Column: Info, Socials & Map */}
          <div className="flex flex-col">
            <h1 className="text-4xl md:text-5xl font-bold text-[#ffcc00] mb-4 drop-shadow-lg">{t('contact.title')}</h1>
            <p className="text-[#fdfbf6]/80 text-lg mb-2">{t('contact.subtitle')}</p>
            <div className="h-px w-full max-w-2xl bg-gradient-to-r from-[#ffcc00]/50 to-transparent my-6"></div>

            <div className="mb-8">
              <h3 className="text-xl text-[#ffcc00] font-semibold mb-4">Follow Us on Instagram</h3>
              <div className="flex flex-col gap-4">
                {/* Card 1: Vighnraj Group */}
                <a
                  href="https://www.instagram.com/vighnraj_ganesh_utsav?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-[#ffcc00]/20 bg-black/20 hover:bg-[#3b0918]/80 hover:border-[#ffcc00]/50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center text-white shrink-0 shadow-md">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#fdfbf6]/60 text-xs font-medium">Official Page</span>
                      <span className="text-[#ffcc00] font-semibold text-lg leading-tight">@vighnraj_ganesh_utsav</span>
                    </div>
                  </div>
                  <div className="px-4 py-1.5 text-xs font-bold rounded-full border border-[#ffcc00] text-[#ffcc00] group-hover:bg-[#ffcc00] group-hover:text-[#3b0918] transition-colors whitespace-nowrap ml-2">
                    View
                  </div>
                </a>

                {/* Card 2: Video Edits */}
                <a
                  href="https://www.instagram.com/gohil_.editz?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-[#ffcc00]/20 bg-black/20 hover:bg-[#3b0918]/80 hover:border-[#ffcc00]/50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center text-white shrink-0 shadow-md">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#fdfbf6]/60 text-xs font-medium">Video Edits</span>
                      <span className="text-[#ffcc00] font-semibold text-lg leading-tight">@gohil_.editz</span>
                    </div>
                  </div>
                  <div className="px-4 py-1.5 text-xs font-bold rounded-full border border-[#ffcc00] text-[#ffcc00] group-hover:bg-[#ffcc00] group-hover:text-[#3b0918] transition-colors whitespace-nowrap ml-2">
                    Follow
                  </div>
                </a>
              </div>
            </div>

            {/* Interactive Google Map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d786.0049509973161!2d72.80880369499415!3d21.15938129918557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f0067a3e657%3A0x1fab646c4999d25d!2sAlthan%20Bhatar%20Tenament!5e0!3m2!1sen!2sin!4v1787605036147!5m2!1sen!2sin"
              className="w-full h-64 md:h-80 rounded-xl border border-[#ffcc00]/30 shadow-lg mt-auto grayscale-[20%]"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Right Column: Contact Form */}
          <div className="flex flex-col justify-center">
            <div className="bg-black/10 p-6 md:p-10 rounded-2xl border border-[#ffcc00]/20 shadow-xl backdrop-blur-sm">
              <form
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* FormSubmit Configuration */}
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="New Message from Vighnraj Mandal Website!" />

                <div>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={t('contact.name')}
                    className="w-full bg-transparent border-b border-[#ffcc00]/30 py-3 text-[#fdfbf6] focus:outline-none focus:border-[#ffcc00] transition-colors placeholder-[#fdfbf6]/50"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder={t('contact.phoneInput')}
                    className="w-full bg-transparent border-b border-[#ffcc00]/30 py-3 text-[#fdfbf6] focus:outline-none focus:border-[#ffcc00] transition-colors placeholder-[#fdfbf6]/50"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder={t('contact.message')}
                    className="w-full bg-transparent border-b border-[#ffcc00]/30 py-3 text-[#fdfbf6] focus:outline-none focus:border-[#ffcc00] transition-colors resize-none placeholder-[#fdfbf6]/50"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-[#ffcc00] text-[#3b0918] font-bold text-lg py-4 rounded-full hover:bg-[#fdfbf6] hover:scale-[1.02] transition-all shadow-[0_0_15px_rgba(255,204,0,0.3)] mt-4 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Sending...' : t('contact.submit')}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {(status === 'success' || status === 'error') && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl text-white font-medium ${status === 'success' ? 'bg-green-600' : 'bg-red-600'
              }`}
          >
            {status === 'success' ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                <span>Message sent successfully!</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="15" x2="9" y1="9" y2="15" /><line x1="9" x2="15" y1="9" y2="15" /></svg>
                <span>Failed to send message. Please try again.</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
