import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const olympiadOptions = [
  { code: 'WPO', label: 'WPO – World Physics Olympiad', icon: '⚛️' },
  { code: 'WCO', label: 'WCO – World Chemistry Olympiad', icon: '🧪' },
  { code: 'WBO', label: 'WBO – World Biology Olympiad', icon: '🧬' },
  { code: 'WSO', label: 'WSO – World Science Olympiad', icon: '🔭' },
  { code: 'WJSO', label: 'WJSO – World Junior Science Olympiad', icon: '🚀' },
  { code: 'WMO', label: 'WMO – World Mathematics Olympiad', icon: '📐' },
  { code: 'WHO', label: 'WHO – World Hackathon Olympiad', icon: '💻' },
];

const classOptions = ['Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];

export default function RegisterForm() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedOlympiads, setSelectedOlympiads] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const toggleOlympiad = (code: string) => {
    setSelectedOlympiads(prev =>
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedOlympiads.length === 0) {
      setError('Please select at least one Olympiad.');
      return;
    }
    setError('');
    setSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set('olympiads', selectedOlympiads.join(', '));

    try {
      const response = await fetch('https://formspree.io/f/xqaygvgp', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        setError('Submission failed. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="register" ref={ref} className="relative z-10 py-20 sm:py-28 px-4">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 -translate-x-1/2 top-1/4 w-[700px] h-[700px] rounded-full bg-cyan-500/5 blur-[150px]" />
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-purple-700/8 blur-[120px]" />
        <div className="absolute left-0 top-1/2 w-[300px] h-[300px] rounded-full bg-blue-700/8 blur-[100px]" />
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-block text-xs sm:text-sm font-semibold tracking-[0.3em] text-cyan-400 mb-4 uppercase" style={{ fontFamily: 'Rajdhani' }}>
            ── Secure Your Free Spot ──
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron' }}>
            Launch <span className="text-cyan-400">Registration</span>
          </h2>

          {/* Pricing */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-500 line-through text-xl font-bold" style={{ fontFamily: 'Rajdhani' }}>₹50</span>
              <span className="text-xs text-gray-600" style={{ fontFamily: 'Inter' }}>per Olympiad</span>
            </div>
            <motion.div
              animate={{ scale: [1, 1.05, 1], textShadow: ['0 0 10px #00ff88', '0 0 30px #00ff88', '0 0 10px #00ff88'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="px-5 py-2 rounded-xl border-2 border-green-500/60 bg-green-500/15 text-green-300 font-black text-2xl shadow-[0_0_20px_rgba(0,255,136,0.3)]"
              style={{ fontFamily: 'Orbitron' }}
            >
              FREE
            </motion.div>
            <span className="text-xs text-gray-500" style={{ fontFamily: 'Inter' }}>Limited time!</span>
          </div>
        </motion.div>

        {/* Success state */}
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 px-8 rounded-3xl border border-green-500/40 bg-black/60 backdrop-blur-xl shadow-[0_0_60px_rgba(0,255,136,0.1)]"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
              className="text-6xl mb-4 inline-block"
            >
              🚀
            </motion.div>
            <h3 className="text-2xl font-black text-green-300 mb-3" style={{ fontFamily: 'Orbitron' }}>
              Registration Launched!
            </h3>
            <p className="text-gray-400 text-base" style={{ fontFamily: 'Inter' }}>
              Your registration has been submitted successfully. Check your email for confirmation.
              We'll send you all the details about your selected Olympiads.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {selectedOlympiads.map(code => (
                <span key={code} className="px-3 py-1 rounded-full text-sm bg-green-500/10 border border-green-500/30 text-green-300"
                  style={{ fontFamily: 'Rajdhani' }}>
                  ✓ {code}
                </span>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-3xl border border-white/10 bg-black/50 backdrop-blur-xl overflow-hidden shadow-[0_0_80px_rgba(0,240,255,0.06)]"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              {/* Full Name */}
              <div className="group">
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                  FULL NAME *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 text-sm outline-none focus:border-cyan-500/60 focus:bg-white/8 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300"
                  style={{ fontFamily: 'Inter' }}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 text-sm outline-none focus:border-cyan-500/60 focus:bg-white/8 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300"
                  style={{ fontFamily: 'Inter' }}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                  PHONE NUMBER *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+91 00000 00000"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 text-sm outline-none focus:border-cyan-500/60 focus:bg-white/8 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300"
                  style={{ fontFamily: 'Inter' }}
                />
              </div>

              {/* Class + Group row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                    CLASS *
                  </label>
                  <select
                    name="class"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white text-sm outline-none focus:border-cyan-500/60 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300 appearance-none cursor-pointer"
                    style={{ fontFamily: 'Inter' }}
                  >
                    <option value="">Select Class</option>
                    {classOptions.map(c => (
                      <option key={c} value={c} className="bg-black">{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                    GROUP *
                  </label>
                  <select
                    name="group"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white text-sm outline-none focus:border-cyan-500/60 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300 appearance-none cursor-pointer"
                    style={{ fontFamily: 'Inter' }}
                  >
                    <option value="">Select Group</option>
                    <option value="Epsilon (Classes 5-7)" className="bg-black">🌱 Epsilon (Classes 5–7)</option>
                    <option value="Zeta (Classes 8-10)" className="bg-black">🌟 Zeta (Classes 8–10)</option>
                  </select>
                </div>
              </div>

              {/* Olympiad Selection */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                  SELECT OLYMPIADS * ({selectedOlympiads.length} selected)
                  {selectedOlympiads.length >= 6 && (
                    <span className="ml-2 text-green-400">🏆 WOO Certificate eligible!</span>
                  )}
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {olympiadOptions.map(opt => {
                    const isSelected = selectedOlympiads.includes(opt.code);
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => toggleOlympiad(opt.code)}
                        className={`
                          flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left text-sm transition-all duration-200
                          ${isSelected
                            ? 'border-cyan-500/60 bg-cyan-500/10 text-cyan-300 shadow-[0_0_10px_rgba(0,240,255,0.1)]'
                            : 'border-white/10 bg-white/3 text-gray-400 hover:border-white/20 hover:text-gray-300'
                          }
                        `}
                        style={{ fontFamily: 'Inter' }}
                      >
                        <span className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                          isSelected ? 'border-cyan-400 bg-cyan-400' : 'border-gray-600'
                        }`}>
                          {isSelected && <span className="text-black text-xs font-black">✓</span>}
                        </span>
                        <span className="text-lg">{opt.icon}</span>
                        <span className="flex-1">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                {/* Hidden input for olympiads */}
                <input type="hidden" name="olympiads" value={selectedOlympiads.join(', ')} />
              </div>

              {/* Error message */}
              {error && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm"
                  style={{ fontFamily: 'Inter' }}>
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              {/* WOO Certificate note */}
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-purple-500/20 bg-purple-500/5 text-gray-400 text-xs"
                style={{ fontFamily: 'Inter' }}>
                <span>💼</span>
                <span>Select <strong className="text-purple-300">6 or more</strong> Olympiads to qualify for the exclusive <strong className="text-purple-300">WOO Certificate</strong>.</span>
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: submitting ? 1 : 1.02 }}
                whileTap={{ scale: submitting ? 1 : 0.98 }}
                className={`
                  w-full py-4 rounded-xl font-black text-base tracking-widest transition-all duration-300
                  ${submitting
                    ? 'bg-gray-800 border border-gray-600 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black shadow-[0_0_30px_rgba(0,240,255,0.35)] hover:shadow-[0_0_50px_rgba(0,240,255,0.6)] cursor-pointer'
                  }
                `}
                style={{ fontFamily: 'Orbitron' }}
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="inline-block w-4 h-4 border-2 border-gray-500 border-t-gray-300 rounded-full"
                    />
                    Launching...
                  </span>
                ) : (
                  '🚀 Launch Registration'
                )}
              </motion.button>

              {/* Bottom note */}
              <p className="text-center text-gray-600 text-xs" style={{ fontFamily: 'Inter' }}>
                Completely FREE · No credit card required · Registration open until 2 May 2026
              </p>
            </form>
          </motion.div>
        )}
      </div>
    </section>
  );
}
