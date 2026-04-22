import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const awards = [
  {
    icon: '🥇',
    title: 'Global Gold Medal',
    subtitle: 'Supreme Achievement',
    description:
      'Awarded to the top 1% of overall scorers in each age category (Epsilon & Zeta). The pinnacle of WOO recognition.',
    condition: 'Requires minimum 2,000 total participants',
    color: 'from-yellow-500/20 to-amber-500/20',
    border: 'border-yellow-500/40',
    glow: 'hover:shadow-[0_0_40px_rgba(234,179,8,0.35)]',
    accent: 'text-yellow-300',
    bg: 'bg-yellow-500/10',
    rank: 1,
    badge: 'TOP 1%',
    badgeColor: 'bg-yellow-500/20 text-yellow-200 border-yellow-500/40',
  },
  {
    icon: '🏆',
    title: 'Subject Distinction Medal',
    subtitle: 'Olympiad Mastery',
    description:
      'Medals awarded to the Top 3 participants in each individual Olympiad (WPO, WCO, WBO, WSO, WJSO, WMO, WHO).',
    condition: 'Requires minimum 2,000 total participants',
    color: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/40',
    glow: 'hover:shadow-[0_0_40px_rgba(0,240,255,0.3)]',
    accent: 'text-cyan-300',
    bg: 'bg-cyan-500/10',
    rank: 2,
    badge: 'TOP 3',
    badgeColor: 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40',
  },
  {
    icon: '📜',
    title: 'WOO Topper Certificate',
    subtitle: 'Merit Recognition',
    description:
      'Digital certificates for those who top any individual challenge. Certificate rank depends on merit and percentile score.',
    condition: 'Awarded based on percentile performance',
    color: 'from-purple-500/20 to-violet-500/20',
    border: 'border-purple-500/40',
    glow: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]',
    accent: 'text-purple-300',
    bg: 'bg-purple-500/10',
    rank: 3,
    badge: 'MERIT',
    badgeColor: 'bg-purple-500/20 text-purple-200 border-purple-500/40',
  },
  {
    icon: '💼',
    title: 'Exclusive WOO Certificate',
    subtitle: 'Multi-Discipline Honor',
    description:
      'Special digital certificate for students who participated in a minimum of 6 out of the 7 Olympiads. A mark of true intellectual breadth.',
    condition: 'Attempt 6+ Olympiads to qualify',
    color: 'from-emerald-500/20 to-green-500/20',
    border: 'border-emerald-500/40',
    glow: 'hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]',
    accent: 'text-emerald-300',
    bg: 'bg-emerald-500/10',
    rank: 4,
    badge: '6+ EVENTS',
    badgeColor: 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40',
  },
  {
    icon: '🌟',
    title: 'Participation e-Certificate',
    subtitle: 'For Every Explorer',
    description:
      'Every student who completes any of the seven Olympiads earns a digital certificate of participation. Your journey is recognized.',
    condition: 'Complete any single Olympiad',
    color: 'from-sky-500/20 to-indigo-500/20',
    border: 'border-sky-500/40',
    glow: 'hover:shadow-[0_0_40px_rgba(14,165,233,0.3)]',
    accent: 'text-sky-300',
    bg: 'bg-sky-500/10',
    rank: 5,
    badge: 'ALL PARTICIPANTS',
    badgeColor: 'bg-sky-500/20 text-sky-200 border-sky-500/40',
  },
];

function AwardCard({ award, index }: { award: typeof awards[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.93 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`
        relative rounded-2xl border bg-black/50 backdrop-blur-xl overflow-hidden
        ${award.border} ${award.glow}
        transition-all duration-300 cursor-default
      `}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${award.color} opacity-40`} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Rank number watermark */}
      <div className="absolute top-2 right-3 text-6xl sm:text-7xl font-black text-white/3 pointer-events-none select-none"
        style={{ fontFamily: 'Orbitron' }}>
        #{award.rank}
      </div>

      <div className="relative p-5 sm:p-6">
        {/* Badge */}
        <div className="flex items-start justify-between mb-4">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border tracking-wider ${award.badgeColor}`}
            style={{ fontFamily: 'Rajdhani' }}>
            {award.badge}
          </span>
        </div>

        {/* Icon + Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-14 h-14 rounded-2xl ${award.bg} border border-white/10 flex items-center justify-center text-3xl shadow-inner flex-shrink-0`}>
            {award.icon}
          </div>
          <div>
            <h3 className={`font-black text-base sm:text-lg ${award.accent}`} style={{ fontFamily: 'Orbitron' }}>
              {award.title}
            </h3>
            <p className="text-gray-500 text-xs tracking-wider" style={{ fontFamily: 'Rajdhani' }}>
              {award.subtitle}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm leading-relaxed mb-4" style={{ fontFamily: 'Inter' }}>
          {award.description}
        </p>

        {/* Condition */}
        <div className={`flex items-start gap-2 p-2.5 rounded-lg ${award.bg} border border-white/5 text-xs`}
          style={{ fontFamily: 'Inter' }}>
          <span className="flex-shrink-0 mt-0.5">📋</span>
          <span className="text-gray-400">{award.condition}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Awards() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="awards" ref={ref} className="relative z-10 py-20 sm:py-28 px-4">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[800px] h-[500px] rounded-full bg-yellow-700/5 blur-[150px]" />
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-purple-700/8 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block text-xs sm:text-sm font-semibold tracking-[0.3em] text-cyan-400 mb-4 uppercase" style={{ fontFamily: 'Rajdhani' }}>
            ── Recognition & Glory ──
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron' }}>
            Awards &amp; <span className="text-yellow-400">Recognition</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base" style={{ fontFamily: 'Inter' }}>
            Excellence is recognized and celebrated. From global medals to digital certificates,
            every participant's achievement is honored.
          </p>
        </motion.div>

        {/* Awards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {awards.slice(0, 3).map((award, i) => (
            <AwardCard key={award.title} award={award} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {awards.slice(3).map((award, i) => (
            <AwardCard key={award.title} award={award} index={i + 3} />
          ))}
        </div>

        {/* Medal condition note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 sm:mt-14 text-center"
        >
          <div className="inline-flex items-start gap-3 px-6 py-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 max-w-2xl text-left"
            style={{ fontFamily: 'Inter' }}>
            <span className="text-xl flex-shrink-0">⭐</span>
            <p className="text-gray-400 text-sm">
              <strong className="text-yellow-300">Physical Medals & Trophies Note:</strong> Gold medals and subject distinction medals will be physically awarded only if the total participant count reaches a minimum of{' '}
              <strong className="text-white">2,000 participants</strong>. Digital certificates are unconditional and will be issued to all qualifying participants.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
