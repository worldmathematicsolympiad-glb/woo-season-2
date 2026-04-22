import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const epsilonData = {
  label: 'Epsilon',
  classes: 'Classes 5–7',
  emoji: '🌱',
  color: 'cyan',
  subjects: [
    {
      name: 'WPO, WCO, WBO, WSO, WJSO',
      icon: '🔬',
      duration: '45 Minutes',
      rows: [
        { type: 'Total Questions', value: '30 Questions', detail: '25 SCQ + 5 MCQ' },
        { type: 'SCQ (Single Correct)', value: '+2 Correct', detail: '−0.5 Incorrect' },
        { type: 'MCQ (Multi Correct)', value: '+4 Correct', detail: '−2 Incorrect' },
        { type: 'Negative Marking', value: 'YES', detail: 'Applies to both types' },
      ],
    },
    {
      name: 'WMO – World Mathematics Olympiad',
      icon: '📐',
      duration: '1 Hour',
      rows: [
        { type: 'Total Questions', value: '31 Questions', detail: '25 SCQ + 5 MSQ + 1 Proof' },
        { type: 'SCQ (Single Correct)', value: '+2 Correct', detail: '−0.5 Incorrect' },
        { type: 'MSQ (Multi-Select)', value: '+4 Correct', detail: '−2 Incorrect' },
        { type: 'Proof Section', value: '+10 Max', detail: '2 given, prove 1 (Step-marking)' },
        { type: 'Negative Marking', value: 'YES (SCQ/MSQ)', detail: 'No negatives on Proof' },
      ],
    },
    {
      name: 'WHO – World Hackathon Olympiad',
      icon: '💻',
      duration: '2 Hours',
      rows: [
        { type: 'Problem Count', value: '5 Problems', detail: 'Real-world challenges' },
        { type: 'Scoring per Problem', value: '10 Marks Max', detail: 'Partial marking allowed' },
        { type: 'Negative Marking', value: 'NONE ✓', detail: 'No penalties for attempts' },
        { type: 'Format', value: 'Creative Coding', detail: 'Logic + Innovation' },
      ],
    },
  ],
};

const zetaData = {
  label: 'Zeta',
  classes: 'Classes 8–10',
  emoji: '🌟',
  color: 'purple',
  subjects: [
    {
      name: 'WPO, WCO, WBO, WSO, WJSO',
      icon: '🔬',
      duration: '1 Hour',
      rows: [
        { type: 'Total Questions', value: '40 Questions', detail: '35 SCQ + 5 MSQ' },
        { type: 'SCQ (Single Correct)', value: '+2 Correct', detail: '−0.5 Incorrect' },
        { type: 'MSQ (Multi-Select)', value: '+4 Correct', detail: '−2 Incorrect' },
        { type: 'Negative Marking', value: 'YES ⚠️', detail: 'Applies to both SCQ & MSQ' },
      ],
    },
    {
      name: 'WMO – World Mathematics Olympiad',
      icon: '📐',
      duration: '2 Hours',
      rows: [
        { type: 'Total Questions', value: '43 Questions', detail: '35 SCQ + 5 MSQ + 3 Proofs' },
        { type: 'SCQ (Single Correct)', value: '+2 Correct', detail: '−0.5 Incorrect' },
        { type: 'MSQ (Multi-Select)', value: '+4 Correct', detail: '−2 Incorrect' },
        { type: 'Proof Section', value: '+10 Max Each', detail: '5 given, prove 3 (Step-marking)' },
        { type: 'Negative Marking', value: 'YES ⚠️ (SCQ/MSQ)', detail: 'No negatives on Proofs' },
      ],
    },
    {
      name: 'WHO – World Hackathon Olympiad',
      icon: '💻',
      duration: '2.5 Hours',
      rows: [
        { type: 'Problem Count', value: '7 Problems', detail: 'Advanced real-world challenges' },
        { type: 'Scoring per Problem', value: '10 Marks Max', detail: 'Partial marking allowed' },
        { type: 'Negative Marking', value: 'NONE ✓', detail: 'No penalties for attempts' },
        { type: 'Format', value: 'Advanced Coding', detail: 'Complex algorithmic problems' },
      ],
    },
  ],
};

function SubjectCard({ subject, color }: { subject: typeof epsilonData.subjects[0]; color: string }) {
  const accentClass = color === 'cyan' ? 'text-cyan-300 border-cyan-500/30 bg-cyan-500/5' : 'text-purple-300 border-purple-500/30 bg-purple-500/5';
  const headerClass = color === 'cyan' ? 'bg-cyan-500/10 border-cyan-500/20' : 'bg-purple-500/10 border-purple-500/20';
  const badgeClass = color === 'cyan' ? 'bg-cyan-400/10 text-cyan-300 border-cyan-500/30' : 'bg-purple-400/10 text-purple-300 border-purple-500/30';

  return (
    <div className={`rounded-2xl border overflow-hidden ${accentClass}`}>
      {/* Card header */}
      <div className={`flex items-center justify-between px-5 py-3 border-b ${headerClass}`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">{subject.icon}</span>
          <span className="font-bold text-white text-sm" style={{ fontFamily: 'Rajdhani' }}>
            {subject.name}
          </span>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full border ${badgeClass} font-semibold`} style={{ fontFamily: 'Rajdhani' }}>
          ⏱ {subject.duration}
        </span>
      </div>
      {/* Rows */}
      <div className="p-4 space-y-2">
        {subject.rows.map(row => (
          <div key={row.type} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
            <span className="text-gray-400 text-xs" style={{ fontFamily: 'Inter' }}>{row.type}</span>
            <div className="text-right">
              <div className="text-white text-sm font-semibold" style={{ fontFamily: 'Rajdhani' }}>{row.value}</div>
              <div className="text-gray-500 text-xs">{row.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Format() {
  const [activeTab, setActiveTab] = useState<'epsilon' | 'zeta'>('epsilon');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const data = activeTab === 'epsilon' ? epsilonData : zetaData;

  return (
    <section id="format" ref={ref} className="relative z-10 py-20 sm:py-28 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-700/5 blur-[150px]" />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-block text-xs sm:text-sm font-semibold tracking-[0.3em] text-cyan-400 mb-4 uppercase" style={{ fontFamily: 'Rajdhani' }}>
            ── Mission Parameters & Scoring ──
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron' }}>
            Format &amp; <span className="text-cyan-400">Structure</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base" style={{ fontFamily: 'Inter' }}>
            Select your age group to view the specific format, duration, and scoring schema.
          </p>
        </motion.div>

        {/* Tab selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-8 sm:mb-12"
        >
          <div className="flex gap-1 p-1.5 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl">
            {(['epsilon', 'zeta'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 sm:px-10 py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base tracking-wider transition-all duration-300 ${
                  activeTab === tab
                    ? tab === 'epsilon'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                      : 'bg-purple-500/20 text-purple-300 border border-purple-500/50 shadow-[0_0_20px_rgba(139,92,246,0.2)]'
                    : 'text-gray-500 hover:text-gray-300 border border-transparent'
                }`}
                style={{ fontFamily: 'Orbitron' }}
              >
                {tab === 'epsilon' ? '🌱' : '🌟'} &nbsp;
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                <div className="text-xs font-normal opacity-70 tracking-normal block">
                  {tab === 'epsilon' ? 'Classes 5–7' : 'Classes 8–10'}
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Negative marking warning for Zeta */}
        <AnimatePresence>
          {activeTab === 'zeta' && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="flex items-start gap-3 px-4 py-3 rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-200 text-sm"
                style={{ fontFamily: 'Inter' }}>
                <span className="text-xl flex-shrink-0">⚠️</span>
                <span>
                  <strong className="text-orange-300">Negative Marking</strong> applies to SCQ and MSQ questions in the Zeta level across all science Olympiads. There is NO negative marking in the WHO (Hackathon) and proof sections of WMO.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 gap-5"
          >
            {/* Group header banner */}
            <div className={`flex items-center gap-4 p-4 rounded-2xl border backdrop-blur-sm ${
              activeTab === 'epsilon'
                ? 'border-cyan-500/20 bg-cyan-500/5'
                : 'border-purple-500/20 bg-purple-500/5'
            }`}>
              <span className="text-4xl">{data.emoji}</span>
              <div>
                <h3 className={`text-xl sm:text-2xl font-black ${
                  activeTab === 'epsilon' ? 'text-cyan-300' : 'text-purple-300'
                }`} style={{ fontFamily: 'Orbitron' }}>
                  Group {data.label}
                </h3>
                <p className="text-gray-400 text-sm" style={{ fontFamily: 'Rajdhani' }}>{data.classes} · Online Olympiad</p>
              </div>
            </div>

            {data.subjects.map(subject => (
              <SubjectCard key={subject.name} subject={subject} color={data.color} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
