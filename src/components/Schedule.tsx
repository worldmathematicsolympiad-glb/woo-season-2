import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const events = [
  {
    date: '26 Jan 2026',
    label: 'Registration Opens',
    desc: 'Portal goes live. Early bird access available for all Olympiads.',
    icon: '🚀',
    color: 'cyan',
  },
  {
    date: '2 May 2026',
    label: 'Registration Deadline',
    desc: 'Final closing of the registration form. Last chance to enroll!',
    icon: '⏳',
    color: 'orange',
    highlight: true,
  },
  {
    date: '3 May 2026',
    label: 'WJSO',
    desc: 'World Junior Science Olympiad · Online · 6:00 AM – 11:00 PM IST',
    icon: '🚀',
    color: 'orange',
  },
  {
    date: '10 May 2026',
    label: 'WMO',
    desc: 'World Mathematics Olympiad · Online · 6:00 AM – 11:00 PM IST',
    icon: '📐',
    color: 'cyan',
  },
  {
    date: '17 May 2026',
    label: 'WSO',
    desc: 'World Science Olympiad · Online · 6:00 AM – 11:00 PM IST',
    icon: '🔭',
    color: 'purple',
  },
  {
    date: '24 May 2026',
    label: 'WCO',
    desc: 'World Chemistry Olympiad · Online · 6:00 AM – 11:00 PM IST',
    icon: '🧪',
    color: 'green',
  },
  {
    date: '31 May 2026',
    label: 'WBO',
    desc: 'World Biology Olympiad · Online · 6:00 AM – 11:00 PM IST',
    icon: '🧬',
    color: 'pink',
  },
  {
    date: '7 June 2026',
    label: 'WPO',
    desc: 'World Physics Olympiad · Online · 6:00 AM – 11:00 PM IST',
    icon: '⚛️',
    color: 'blue',
  },
  {
    date: '14 June 2026',
    label: 'WHO',
    desc: 'World Hackathon Olympiad · Full-day flexible access · 6:00 AM – 11:00 PM IST',
    icon: '💻',
    color: 'red',
  },
  {
    date: '16 June 2026',
    label: 'Results Declaration',
    desc: 'All results published on the WOO portal. Certificates issued.',
    icon: '🏆',
    color: 'yellow',
  },
];

type ColorKey = 'cyan' | 'orange' | 'purple' | 'green' | 'pink' | 'blue' | 'red' | 'yellow';

const colorMap: Record<ColorKey, { text: string; border: string; bg: string; dot: string; shadow: string }> = {
  cyan:   { text: 'text-cyan-300',   border: 'border-cyan-500/50',   bg: 'bg-cyan-500/10',   dot: 'bg-cyan-400',   shadow: 'shadow-[0_0_16px_rgba(0,240,255,0.6)]'   },
  orange: { text: 'text-orange-300', border: 'border-orange-500/50', bg: 'bg-orange-500/10', dot: 'bg-orange-400', shadow: 'shadow-[0_0_16px_rgba(249,115,22,0.6)]'  },
  purple: { text: 'text-purple-300', border: 'border-purple-500/50', bg: 'bg-purple-500/10', dot: 'bg-purple-400', shadow: 'shadow-[0_0_16px_rgba(139,92,246,0.6)]'  },
  green:  { text: 'text-green-300',  border: 'border-green-500/50',  bg: 'bg-green-500/10',  dot: 'bg-green-400',  shadow: 'shadow-[0_0_16px_rgba(16,185,129,0.6)]'  },
  pink:   { text: 'text-pink-300',   border: 'border-pink-500/50',   bg: 'bg-pink-500/10',   dot: 'bg-pink-400',   shadow: 'shadow-[0_0_16px_rgba(236,72,153,0.6)]'  },
  blue:   { text: 'text-blue-300',   border: 'border-blue-500/50',   bg: 'bg-blue-500/10',   dot: 'bg-blue-400',   shadow: 'shadow-[0_0_16px_rgba(59,130,246,0.6)]'  },
  red:    { text: 'text-red-300',    border: 'border-red-500/50',    bg: 'bg-red-500/10',    dot: 'bg-red-400',    shadow: 'shadow-[0_0_16px_rgba(239,68,68,0.6)]'    },
  yellow: { text: 'text-yellow-300', border: 'border-yellow-500/50', bg: 'bg-yellow-500/10', dot: 'bg-yellow-400', shadow: 'shadow-[0_0_16px_rgba(234,179,8,0.6)]'   },
};

function TimelineItem({ event, index }: { event: typeof events[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const c = colorMap[event.color as ColorKey];
  const isRight = index % 2 === 1;

  return (
    <div ref={ref} className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-0 py-1">

      {/* LEFT card (even index on desktop) */}
      <div className={`${isRight ? 'invisible pointer-events-none' : ''} hidden md:flex justify-end pr-8`}>
        {!isRight && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.04 }}
            className={`relative max-w-xs w-full p-4 sm:p-5 rounded-2xl border bg-black/50 backdrop-blur-xl ${c.border} hover:${c.shadow} transition-all duration-300`}
          >
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold mb-2 ${c.bg} border ${c.border} ${c.text}`}
              style={{ fontFamily: 'Orbitron' }}>
              <span>{event.icon}</span><span>{event.date}</span>
            </div>
            <div className={`font-black text-base mb-1 ${c.text}`} style={{ fontFamily: 'Orbitron' }}>{event.label}</div>
            <p className="text-gray-400 text-xs leading-relaxed" style={{ fontFamily: 'Inter' }}>{event.desc}</p>
          </motion.div>
        )}
      </div>

      {/* Center dot */}
      <div className="flex flex-col items-center relative z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.35, delay: index * 0.04 + 0.15 }}
          className={`w-4 h-4 rounded-full border-2 border-black ${c.dot} ${c.shadow} flex-shrink-0`}
        />
      </div>

      {/* RIGHT card (odd index on desktop) */}
      <div className={`${!isRight ? 'invisible pointer-events-none' : ''} hidden md:flex justify-start pl-8`}>
        {isRight && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.04 }}
            className={`relative max-w-xs w-full p-4 sm:p-5 rounded-2xl border bg-black/50 backdrop-blur-xl ${c.border} hover:${c.shadow} transition-all duration-300`}
          >
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold mb-2 ${c.bg} border ${c.border} ${c.text}`}
              style={{ fontFamily: 'Orbitron' }}>
              <span>{event.icon}</span><span>{event.date}</span>
            </div>
            <div className={`font-black text-base mb-1 ${c.text}`} style={{ fontFamily: 'Orbitron' }}>{event.label}</div>
            <p className="text-gray-400 text-xs leading-relaxed" style={{ fontFamily: 'Inter' }}>{event.desc}</p>
          </motion.div>
        )}
      </div>

      {/* MOBILE: always show card spanning full row */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.04 }}
        className={`md:hidden col-span-3 ml-8 p-4 rounded-2xl border bg-black/50 backdrop-blur-xl ${c.border} transition-all duration-300`}
      >
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold mb-2 ${c.bg} border ${c.border} ${c.text}`}
          style={{ fontFamily: 'Orbitron' }}>
          <span>{event.icon}</span><span>{event.date}</span>
        </div>
        <div className={`font-black text-base mb-1 ${c.text}`} style={{ fontFamily: 'Orbitron' }}>{event.label}</div>
        <p className="text-gray-400 text-xs leading-relaxed" style={{ fontFamily: 'Inter' }}>{event.desc}</p>
      </motion.div>
    </div>
  );
}

export default function Schedule() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="schedule" ref={ref} className="relative z-10 py-20 sm:py-28 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 w-72 h-[600px] rounded-full bg-cyan-700/5 blur-[120px]" />
        <div className="absolute right-0 top-1/3 w-72 h-[600px] rounded-full bg-purple-700/5 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <div className="inline-block text-xs sm:text-sm font-semibold tracking-[0.3em] text-cyan-400 mb-4 uppercase" style={{ fontFamily: 'Rajdhani' }}>
            ── Galactic Calendar ──
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron' }}>
            Mission <span className="text-cyan-400">Timeline</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base" style={{ fontFamily: 'Inter' }}>
            All exams are online with flexible access from <span className="text-cyan-300">6:00 AM</span> to <span className="text-cyan-300">11:00 PM IST</span> on the given date.
          </p>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical center line — desktop */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/70 via-purple-500/50 to-cyan-500/20 origin-top"
            style={{ transform: 'translateX(-50%)' }}
          />
          {/* Vertical left line — mobile */}
          <div className="md:hidden absolute left-3.5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/70 via-purple-500/50 to-cyan-500/20" />

          {/* Mobile dot column */}
          <div className="md:hidden absolute left-0 top-0 bottom-0 w-7 flex flex-col">
            {events.map((_, i) => (
              <div key={i} className="flex-1 flex items-center justify-center">
              </div>
            ))}
          </div>

          <div className="space-y-4 md:space-y-2 relative">
            {events.map((event, i) => (
              <TimelineItem key={event.label + event.date} event={event} index={i} />
            ))}
          </div>
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/3 text-gray-400 text-xs sm:text-sm"
            style={{ fontFamily: 'Inter' }}>
            <span className="text-base">🌐</span>
            All exams via the WOO Online Portal · Results on{' '}
            <strong className="text-cyan-300">16 June 2026</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
