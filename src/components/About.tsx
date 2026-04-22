import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const stats = [
  { value: '7', label: 'Disciplines', icon: '🔬' },
  { value: '2', label: 'Age Groups', icon: '👥' },
  { value: '100%', label: 'Free Entry', icon: '🎯' },
  { value: '∞', label: 'Potential', icon: '🌌' },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="relative z-10 py-20 sm:py-28 px-4">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/4 top-1/2 w-[500px] h-[500px] rounded-full bg-purple-700/8 blur-[150px]" />
        <div className="absolute right-1/4 top-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 sm:mb-18"
        >
          <div
            className="inline-block text-xs sm:text-sm font-semibold tracking-[0.3em] text-cyan-400 mb-4 uppercase"
            style={{ fontFamily: 'Rajdhani' }}
          >
            ── Mission Briefing ──
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: 'Orbitron' }}
          >
            About <span className="text-cyan-400">WOO</span>
          </h2>
        </motion.div>

        {/* Main content card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl p-8 sm:p-12 mb-12 shadow-[0_0_60px_rgba(0,240,255,0.05)]"
        >
          {/* Top gradient bar */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-xl">
                  🌌
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white"
                  style={{ fontFamily: 'Orbitron' }}
                >
                  Our Mission
                </h3>
              </div>
              <p
                className="text-gray-300 text-base sm:text-lg leading-relaxed mb-5"
                style={{ fontFamily: 'Inter' }}
              >
                The <span className="text-cyan-300 font-semibold">World Olympiad Organisation (WOO)</span> is
                the ultimate frontier for young intellectual explorers. We unite the brightest STEM minds across
                the globe to compete, collaborate, and transcend the boundaries of conventional education.
              </p>
              <p
                className="text-gray-400 text-sm sm:text-base leading-relaxed"
                style={{ fontFamily: 'Inter' }}
              >
                Through seven rigorous, scientifically-curated Olympiads, we challenge students to think
                beyond textbooks — to reason, innovate, and prove their mastery at an international level.
                All conducted entirely <span className="text-purple-300 font-medium">online</span>, making
                global competition accessible to every aspiring scientist and mathematician on Earth.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: '⚡',
                  title: 'Scientifically Rigorous',
                  desc: 'Questions designed by expert educators pushing the frontiers of K-10 academic achievement.',
                },
                {
                  icon: '🌐',
                  title: 'Globally Accessible',
                  desc: '100% online platform — compete from anywhere on the planet with zero barriers.',
                },
                {
                  icon: '🏆',
                  title: 'Recognized Excellence',
                  desc: 'Certificates, medals, and global recognition for top performers in every category.',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl border border-white/5 bg-white/3 hover:border-cyan-500/30 hover:bg-white/5 transition-all duration-300 group"
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <div
                      className="text-white font-semibold text-sm mb-1 group-hover:text-cyan-300 transition-colors"
                      style={{ fontFamily: 'Rajdhani' }}
                    >
                      {item.title}
                    </div>
                    <div className="text-gray-400 text-xs leading-relaxed" style={{ fontFamily: 'Inter' }}>
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              className="relative text-center p-6 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(0,240,255,0.1)] transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div
                className="text-3xl sm:text-4xl font-black text-cyan-300 mb-1"
                style={{ fontFamily: 'Orbitron' }}
              >
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
