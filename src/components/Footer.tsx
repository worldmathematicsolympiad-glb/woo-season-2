import { motion } from 'framer-motion';

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-black/60 backdrop-blur-xl">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center bg-black/60 shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                <span className="text-cyan-400 font-black" style={{ fontFamily: 'Orbitron' }}>W</span>
              </div>
              <div>
                <div className="text-white font-black text-lg tracking-widest" style={{ fontFamily: 'Orbitron' }}>
                  WOO <span className="text-cyan-400">2026</span>
                </div>
                <div className="text-gray-500 text-xs tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                  World Olympiad Organisation
                </div>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm" style={{ fontFamily: 'Inter' }}>
              The ultimate platform for young scientific minds to compete, collaborate,
              and transcend the boundaries of knowledge on a global stage.
            </p>
            <div className="flex gap-3 mt-5">
              {['📧', '🐦', '📘', '📸'].map((icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-sm hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-200"
                >
                  {icon}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-widest" style={{ fontFamily: 'Rajdhani' }}>
              NAVIGATION
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About WOO', href: '#about' },
                { label: 'Olympiads', href: '#olympiads' },
                { label: 'Format & Structure', href: '#format' },
                { label: 'Schedule', href: '#schedule' },
                { label: 'Awards', href: '#awards' },
                { label: 'Register', href: '#register' },
              ].map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-gray-500 hover:text-cyan-300 text-sm transition-colors duration-200 text-left"
                    style={{ fontFamily: 'Inter' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Olympiads */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-widest" style={{ fontFamily: 'Rajdhani' }}>
              OLYMPIADS
            </h4>
            <ul className="space-y-2.5">
              {['WPO', 'WCO', 'WBO', 'WSO', 'WJSO', 'WMO', 'WHO'].map(code => (
                <li key={code}>
                  <button
                    onClick={() => handleNav('#olympiads')}
                    className="text-gray-500 hover:text-cyan-300 text-sm transition-colors duration-200 text-left font-mono"
                    style={{ fontFamily: 'Rajdhani' }}
                  >
                    {code}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs text-center sm:text-left" style={{ fontFamily: 'Inter' }}>
            © 2026 World Olympiad Organisation. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-600 text-xs" style={{ fontFamily: 'Rajdhani' }}>
              Registration Active · Season 2 · 2026
            </span>
          </div>
          <p className="text-gray-700 text-xs" style={{ fontFamily: 'Inter' }}>
            Built for the cosmos 🌌
          </p>
        </div>
      </div>
    </footer>
  );
}
