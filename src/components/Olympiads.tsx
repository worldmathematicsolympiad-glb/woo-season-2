import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const olympiads = [
  {
    code: 'WPO',
    name: 'World Physics Olympiad',
    icon: '⚛️',
    color: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]',
    accent: 'text-blue-300',
    accentBg: 'bg-blue-500/10',
    description:
      'Dive deep into the fundamental laws of the universe — mechanics, thermodynamics, electromagnetism, optics, and quantum phenomena.',
    topics: ['Classical Mechanics', 'Electrodynamics', 'Quantum Physics'],
    difficulty: 4,
  },
  {
    code: 'WCO',
    name: 'World Chemistry Olympiad',
    icon: '🧪',
    color: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]',
    accent: 'text-green-300',
    accentBg: 'bg-green-500/10',
    description:
      'Explore the composition, reactions, and transformation of matter — from atomic structure to complex organic synthesis.',
    topics: ['Organic Chemistry', 'Stoichiometry', 'Molecular Structure'],
    difficulty: 4,
  },
  {
    code: 'WBO',
    name: 'World Biology Olympiad',
    icon: '🧬',
    color: 'from-pink-500/20 to-rose-500/20',
    border: 'border-pink-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.4)]',
    accent: 'text-pink-300',
    accentBg: 'bg-pink-500/10',
    description:
      'The study of life in all its complexity — from cellular biology and genetics to ecology, evolution, and living systems.',
    topics: ['Cell Biology', 'Genetics', 'Ecology & Evolution'],
    difficulty: 4,
  },
  {
    code: 'WSO',
    name: 'World Science Olympiad',
    icon: '🔭',
    color: 'from-purple-500/20 to-violet-500/20',
    border: 'border-purple-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]',
    accent: 'text-purple-300',
    accentBg: 'bg-purple-500/10',
    description:
      'A holistic challenge integrating Physics, Chemistry, and Biology — broad scientific reasoning at a balanced difficulty level.',
    topics: ['Integrated Physics', 'Applied Chemistry', 'Life Sciences'],
    difficulty: 3,
  },
  {
    code: 'WJSO',
    name: 'World Junior Science Olympiad',
    icon: '🚀',
    color: 'from-orange-500/20 to-amber-500/20',
    border: 'border-orange-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]',
    accent: 'text-orange-300',
    accentBg: 'bg-orange-500/10',
    description:
      'Interdisciplinary challenge combining Science, Mathematics, and practical experimental reasoning for junior scientists.',
    topics: ['Science Fundamentals', 'Mathematics', 'Experimental Logic'],
    difficulty: 3,
  },
  {
    code: 'WMO',
    name: 'World Mathematics Olympiad',
    icon: '📐',
    color: 'from-cyan-500/20 to-sky-500/20',
    border: 'border-cyan-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]',
    accent: 'text-cyan-300',
    accentBg: 'bg-cyan-500/10',
    description:
      'The pinnacle of logical deduction — problem-solving, quantitative aptitude, and rigorous mathematical proof-writing.',
    topics: ['Number Theory', 'Algebra & Geometry', 'Mathematical Proofs'],
    difficulty: 5,
  },
  {
    code: 'WHO',
    name: 'World Hackathon Olympiad',
    icon: '💻',
    color: 'from-red-500/20 to-orange-500/20',
    border: 'border-red-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]',
    accent: 'text-red-300',
    accentBg: 'bg-red-500/10',
    description:
      'A time-bound innovation marathon — code, debug, and create solutions to real-world engineering and computational problems.',
    topics: ['Coding & Logic', 'Problem Solving', 'Innovation Design'],
    difficulty: 4,
  },
];

function DifficultyBar({ level }: { level: number }) {
  return (
    <div className="flex gap-1 items-center">
      <span className="text-xs text-gray-500 mr-1" style={{ fontFamily: 'Rajdhani' }}>LVL</span>
      {[1, 2, 3, 4, 5].map(i => (
        <div
          key={i}
          className={`h-1.5 w-4 rounded-full transition-all duration-300 ${
            i <= level ? 'bg-cyan-400' : 'bg-white/10'
          }`}
        />
      ))}
    </div>
  );
}

function OlympiadCard({ o, index }: { o: typeof olympiads[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{
        transform: hovered
          ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(10px)`
          : 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`
        relative rounded-2xl border bg-black/50 backdrop-blur-xl overflow-hidden cursor-default
        ${o.border} ${hovered ? o.glow : ''}
        transition-all duration-300
      `}
    >
      {/* Gradient bg */}
      <div className={`absolute inset-0 bg-gradient-to-br ${o.color} opacity-0 hover:opacity-100 transition-opacity duration-400`} />

      {/* Animated corner accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-40" />

      {/* Top shine on hover */}
      {hovered && (
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      )}

      <div className="relative p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl ${o.accentBg} border border-white/10 flex items-center justify-center text-2xl flex-shrink-0 shadow-inner`}>
              {o.icon}
            </div>
            <div>
              <div
                className={`text-xl font-black ${o.accent} tracking-wider`}
                style={{ fontFamily: 'Orbitron' }}
              >
                {o.code}
              </div>
              <div
                className="text-xs text-gray-400 leading-tight"
                style={{ fontFamily: 'Rajdhani' }}
              >
                {o.name.replace(o.code + ' ', '').replace(o.code, '')}
              </div>
            </div>
          </div>
          <DifficultyBar level={o.difficulty} />
        </div>

        {/* Description */}
        <p
          className="text-gray-400 text-sm leading-relaxed mb-4"
          style={{ fontFamily: 'Inter' }}
        >
          {o.description}
        </p>

        {/* Topic tags */}
        <div className="flex flex-wrap gap-1.5">
          {o.topics.map(topic => (
            <span
              key={topic}
              className={`px-2.5 py-1 rounded-full text-xs ${o.accentBg} ${o.accent} border border-white/5`}
              style={{ fontFamily: 'Rajdhani' }}
            >
              {topic}
            </span>
          ))}
        </div>

        {/* Bottom: full name */}
        <div className={`mt-4 pt-3 border-t border-white/5 text-xs ${o.accent} font-semibold tracking-wider`}
          style={{ fontFamily: 'Rajdhani' }}>
          {o.name}
        </div>
      </div>
    </motion.div>
  );
}

export default function Olympiads() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="olympiads" ref={ref} className="relative z-10 py-20 sm:py-28 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/3 w-[400px] h-[400px] rounded-full bg-blue-700/8 blur-[120px]" />
        <div className="absolute left-0 bottom-1/3 w-[400px] h-[400px] rounded-full bg-purple-700/8 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div
            className="inline-block text-xs sm:text-sm font-semibold tracking-[0.3em] text-cyan-400 mb-4 uppercase"
            style={{ fontFamily: 'Rajdhani' }}
          >
            ── The Seven Challenges ──
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: 'Orbitron' }}
          >
            Choose Your <span className="text-cyan-400">Discipline</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base" style={{ fontFamily: 'Inter' }}>
            Seven specialized Olympiads designed to foster deep understanding and critical thinking.
            You can register for <span className="text-cyan-300">multiple Olympiads</span> — compete for the WOO Certificate!
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {olympiads.slice(0, 4).map((o, i) => (
            <OlympiadCard key={o.code} o={o} index={i} />
          ))}
          {/* Center the last 3 on lg+ */}
          <div className="lg:col-span-3 xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {olympiads.slice(4).map((o, i) => (
              <OlympiadCard key={o.code} o={o} index={i + 4} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10 sm:mt-14"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm"
            style={{ fontFamily: 'Rajdhani' }}>
            <span className="text-lg">🏆</span>
            <span className="tracking-wider">
              Participate in <strong>6+</strong> Olympiads to earn the exclusive{' '}
              <strong>WOO Certificate</strong>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
