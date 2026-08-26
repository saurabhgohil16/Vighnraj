import Image from 'next/image';

export default function Hero() {
  // Generate an array of random particles for the golden dust effect
  const particles = Array.from({ length: 30 }).map((_, i) => {
    const size = Math.random() * 4 + 2; // Size between 2px and 6px
    const left = Math.random() * 100; // Position anywhere horizontally
    const duration = Math.random() * 8 + 6; // Duration between 6s and 14s
    const delay = Math.random() * 5; // Initial delay
    const opacity = Math.random() * 0.5 + 0.3; // Random base opacity

    return { id: i, size, left, duration, delay, opacity };
  });

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-brand-onyx">
      
      {/* 1. Cinematic Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#FF6B00]/5 via-brand-onyx to-brand-onyx z-0" />
      
      {/* Central Golden Glow / Halo behind the logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bg-brand-gold/15 blur-[80px] rounded-full z-0 pointer-events-none" />

      {/* 2. Floating Golden Particles (Anti-gravity dust/diyas) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute bottom-0 rounded-full bg-brand-gold animate-particle-up shadow-[0_0_10px_rgba(255,215,0,0.8)]"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              /* Passing custom CSS variables for our animation utility */
              '--duration': `${p.duration}s`,
              '--delay': `${p.delay}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* 3. Main Hero Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 w-full max-w-md mx-auto">
        
        {/* Anti-gravity Logo Levitation Container */}
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 mb-8 animate-float">
          {/* Vighnraj Official Logo */}
          <div className="relative w-full h-full rounded-full border-2 border-white/10 shadow-[0_0_50px_rgba(255,215,0,0.2)] bg-black/60 flex items-center justify-center overflow-hidden">
            <Image 
              src="/logo.jpg" 
              alt="Vighnraj Logo"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 192px, 256px"
              priority
            />
          </div>
        </div>

        {/* Hero Text */}
        <h1 className="font-heading text-5xl sm:text-6xl text-foreground mb-4 tracking-wide drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
          Welcome to <span className="text-brand-gold drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">Vighnraj</span>
        </h1>
        <p className="text-sm sm:text-base text-foreground/80 max-w-sm mx-auto font-sans leading-relaxed mb-10 drop-shadow-md">
          Experience the divine presence. Explore the rich heritage and immersive visual journey of our pandal.
        </p>

        {/* CTA Button */}
        <button className="min-h-[48px] min-w-[44px] px-10 py-3 bg-brand-saffron text-foreground rounded-full font-semibold shadow-[0_0_20px_rgba(255,107,0,0.4)] hover:bg-brand-gold hover:text-brand-onyx hover:shadow-[0_0_30px_rgba(255,215,0,0.6)] transition-all duration-300 transform hover:scale-105">
          Enter Darshan
        </button>
      </div>
    </section>
  );
}
