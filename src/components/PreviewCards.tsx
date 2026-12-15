import { GraduationCap, RefreshCw, ShieldAlert, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const PREVIEWS = [
  {
    category: 'fresher',
    title: 'Student Node',
    subtitle: 'Nurturing Academic Potential',
    icon: GraduationCap,
    glowColor: 'group-hover:border-indigo-500/40 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)] bg-indigo-500/[0.02]',
    iconColor: 'text-indigo-400 bg-indigo-500/10',
    borderColor: 'border-white/10',
    description: 'Bridges academic theoretical foundations with specific, deployable modern skills that hiring managers in 2026 seek.',
    bullets: [
      'Interactive IT Career Roadmaps',
      'Interactive Resume Analyzer & Builder',
      'Target Job Competency Evaluator'
    ],
    tag: 'Academic Track'
  },
  {
    category: 'shifter',
    title: 'Shifter Blueprint',
    subtitle: 'Streamlining Lateral Shifts',
    icon: RefreshCw,
    glowColor: 'group-hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] bg-cyan-550/[0.02]',
    iconColor: 'text-cyan-400 bg-cyan-500/10',
    borderColor: 'border-white/10',
    description: 'Extracts transferable skills from non-IT background matrices and translates them into matching software specializations.',
    bullets: [
      'Transferable Skill Mapper Matrix',
      'Bridge Skill Deficit Tracker',
      'Parallel Shift Safe Triggers'
    ],
    tag: 'Pivot Strategy'
  },
  {
    category: 'laidoff',
    title: 'Recovery Node',
    subtitle: 'Accelerating Market Re-Entry',
    icon: ShieldAlert,
    glowColor: 'group-hover:border-pink-500/40 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] bg-pink-500/[0.02]',
    iconColor: 'text-pink-400 bg-pink-500/10',
    borderColor: 'border-white/10',
    description: 'Engineered for resilient experienced professionals to audit market gaps, calibrate skills, and engage matching roles with speed.',
    bullets: [
      'Direct Mentorship Compensation Engine',
      'Target Skill Calibration Tracker',
      'Fast-Track Tech Authority Validation'
    ],
    tag: 'Rapid Recovery'
  }
];

export default function PreviewCards({ onCardClick }: { onCardClick: (category: string) => void }) {
  return (
    <section id="features" className="relative max-w-7xl mx-auto px-6 py-20 select-none">
      
      {/* Decorative lines & elements to elevate fidelity */}
      <div className="text-center mb-16 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
        <span className="text-xs font-orbitron font-extrabold uppercase tracking-widest text-indigo-400 block mb-2">
          Platform Blueprint Nodes
        </span>
        <h2 className="text-3xl sm:text-4xl font-sans font-black text-white uppercase tracking-wider" style={{ fontFamily: "'Arial Black', sans-serif" }}>
          Tailored Career Pipelines
        </h2>
        <p className="text-slate-400 mt-2 max-w-xl mx-auto text-sm">
          Select your current professional lifecycle bracket below to preview our intelligent mapping nodes and curriculum templates.
        </p>
      </div>

      {/* Grid containing the preview cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PREVIEWS.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={card.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => onCardClick(card.category)}
              className={`group relative rounded-2xl border ${card.borderColor} bg-white/5 backdrop-blur-xl p-6 sm:p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:scale-[1.02] ${card.glowColor}`}
            >
              
              {/* Backglow accent line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Card Header Tag */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-orbitron tracking-widest text-slate-500 font-bold uppercase">
                  {card.tag}
                </span>
                <span className="text-[10px] font-mono text-white/20 select-none">
                  0{idx + 1} // NODE
                </span>
              </div>

              {/* Title, Subtitle, and Icon */}
              <div className="flex items-center gap-4 mb-5">
                <div className={`p-3.5 rounded-xl transition-all duration-300 group-hover:scale-105 ${card.iconColor}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-orbitron font-extrabold text-white text-lg tracking-wide group-hover:text-white transition-colors">
                    {card.title}
                  </h3>
                  <span className="text-xs text-slate-400 font-medium block">
                    {card.subtitle}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
                {card.description}
              </p>

              {/* Feature/Bullet List */}
              <div className="border-t border-white/5 pt-5 mb-6">
                <span className="text-[10px] font-orbitron tracking-widest text-indigo-400 block mb-3 uppercase font-bold">
                  Core Modules
                </span>
                <ul className="space-y-2.5">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-indigo-500/60 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Launch CTA Action Indicator */}
              <div className="flex items-center justify-between text-xs font-orbitron tracking-wider text-white mt-auto pt-2 group-hover:text-cyan-400 transition-colors">
                <span className="font-bold uppercase text-[11px]">Explore Blueprint</span>
                <div className="flex items-center gap-1">
                  <span className="text-slate-400 text-[10px] block opacity-0 group-hover:opacity-100 transition-opacity duration-300">OPEN CONTAINER</span>
                  <div className="w-6 h-6 rounded-full bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-all">
                    <Sparkles className="w-3 h-3 text-white group-hover:text-cyan-400" />
                  </div>
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
