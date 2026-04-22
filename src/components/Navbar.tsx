import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Olympiads', href: '#olympiads' },
  { label: 'Format', href: '#format' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Awards', href: '#awards' },
  { label: 'Register', href: '#register' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-cyan-500/20 shadow-lg shadow-cyan-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#hero"
            onClick={e => { e.preventDefault(); handleNavClick('#hero'); }}
            className="flex items-center gap-2 group"
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-full border-2 border-cyan-400 flex items-center justify-center bg-black/60 group-hover:shadow-[0_0_15px_#00f0ff] transition-all duration-300">
                <span className="text-cyan-400 font-bold text-sm" style={{ fontFamily: 'Orbitron' }}>W</span>
              </div>
              <div className="absolute -inset-1 rounded-full bg-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
            </div>
            <span
              className="text-white font-bold text-base sm:text-lg tracking-widest hidden sm:block"
              style={{ fontFamily: 'Orbitron' }}
            >
              WOO<span className="text-cyan-400">2026</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                className={`relative px-4 py-2 text-sm font-medium tracking-wider transition-all duration-300 group
                  ${link.label === 'Register'
                    ? 'bg-cyan-500/10 border border-cyan-500/50 rounded-lg text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] ml-2'
                    : 'text-gray-300 hover:text-cyan-300'
                  }`}
                style={{ fontFamily: 'Rajdhani' }}
              >
                {link.label}
                {link.label !== 'Register' && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 bg-cyan-400 group-hover:w-3/4 transition-all duration-300" />
                )}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="lg:hidden relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 p-2 rounded-lg border border-white/10 bg-black/40 backdrop-blur-sm"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-px w-6 bg-cyan-400 origin-center transition-all"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              className="block h-px w-6 bg-cyan-400"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-px w-6 bg-cyan-400 origin-center transition-all"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-black/90 backdrop-blur-xl border-t border-cyan-500/20"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  href={link.href}
                  onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`block px-4 py-3 rounded-lg text-base font-medium tracking-wider transition-all duration-200
                    ${link.label === 'Register'
                      ? 'mt-2 text-center bg-cyan-500/10 border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/20'
                      : 'text-gray-300 hover:text-cyan-300 hover:bg-white/5'
                    }`}
                  style={{ fontFamily: 'Rajdhani' }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
