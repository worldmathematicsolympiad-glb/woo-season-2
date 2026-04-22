import { motion } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const videoRef = useRef<HTMLIFrameElement>(null);

  const handleRegister = () => {
    const el = document.querySelector('#register');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-start pt-20 sm:pt-24 pb-12 px-4 z-10"
    >
      {/* Top glow orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-10 left-1/4 w-[300px] h-[300px] rounded-full bg-purple-700/10 blur-[100px] pointer-events-none" />

      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="text-center mb-6 sm:mb-8 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm font-medium tracking-[0.2em] mb-4 sm:mb-6 backdrop-blur-sm"
          style={{ fontFamily: 'Rajdhani' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          SEASON 2 · 2026 · REGISTRATION OPEN
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        </motion.div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none tracking-tight"
          style={{ fontFamily: 'Orbitron' }}
        >
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="block text-white drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]"
          >
            WORLD
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(0,240,255,0.5)]"
          >
            OLYMPIAD
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="block text-white drop-shadow-[0_0_30px_rgba(123,47,255,0.4)]"
          >
            ORGANISATION
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-400 font-light tracking-wider max-w-2xl mx-auto"
          style={{ fontFamily: 'Inter' }}
        >
          Explore the Cosmos of Knowledge · Season 2 · 2026
        </motion.p>
      </motion.div>

      {/* Video Player */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9, ease: 'easeOut' }}
        className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto mb-8 sm:mb-10"
      >
        {/* Outer glow wrapper */}
        <div className="relative rounded-2xl sm:rounded-3xl p-[1.5px] bg-gradient-to-br from-cyan-400/60 via-blue-500/40 to-purple-600/60 shadow-[0_0_40px_rgba(0,240,255,0.25),0_0_80px_rgba(123,47,255,0.15)]">
          {/* Glass inner */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-black/60 backdrop-blur-xl">
            {/* Corner accents */}
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-400 z-10 rounded-tl" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-cyan-400 z-10 rounded-tr" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-purple-400 z-10 rounded-bl" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-purple-400 z-10 rounded-br" />

            {/* YouTube Video Embed */}
            <div className="relative w-full" style={{ aspectRatio: '9/16', maxHeight: '560px' }}>
              <iframe
                ref={videoRef}
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/QtH9K5LTF5U?loop=1&autoplay=1&fs=0&disablekb=1&controls=0&modestbranding=1&mute=1&playlist=QtH9K5LTF5U"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen={false}
                className="block w-full h-full"
                title="World Olympiad Organisation"
                style={{ minHeight: '280px' }}
              />
            </div>

            {/* Bottom overlay label */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pointer-events-none">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white/80 text-xs tracking-widest" style={{ fontFamily: 'Rajdhani' }}>
                  WOO · OFFICIAL LAUNCH VIDEO
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating stats below video */}
        <div className="flex justify-center gap-4 sm:gap-6 mt-5">
          {[
            { label: '7', sub: 'Olympiads' },
            { label: '100%', sub: 'Online' },
            { label: 'FREE', sub: 'Entry' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div
                className="text-lg sm:text-xl font-bold text-cyan-300"
                style={{ fontFamily: 'Orbitron' }}
              >
                {stat.label}
              </div>
              <div className="text-xs text-gray-500 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="flex flex-col sm:flex-row gap-4 items-center"
      >
        <button
          onClick={handleRegister}
          className="group relative px-8 sm:px-12 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg tracking-widest text-black bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all duration-300 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_45px_rgba(0,240,255,0.7)] hover:scale-105 active:scale-95"
          style={{ fontFamily: 'Orbitron' }}
        >
          <span className="relative z-10">🚀 REGISTER NOW</span>
          <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
        <button
          onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-8 sm:px-12 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg tracking-wider text-cyan-300 border border-cyan-500/40 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-400 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:scale-105 active:scale-95"
          style={{ fontFamily: 'Rajdhani' }}
        >
          Explore Mission ↓
        </button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
