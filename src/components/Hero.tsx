import { Sparkles, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onLaunchClick: () => void;
}

export default function Hero({ onLaunchClick }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 pt-32 pb-16 select-none overflow-hidden">
      {/* Background Glowing Blobs matching High Density Theme */}
      <div className="absolute top-[-10%] right-[-10%] w-[450px] h-[450px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[450px] h-[450px] bg-cyan-600/20 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Subtle Digital Core Mesh */}
      <div className="absolute inset-x-0 top-0 h-[800px] bg-cyber-grid mix-blend-color-dodge opacity-60 pointer-events-none" />

      {/* Decorative Radial Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0a0a0f]/80 to-[#0a0a0f] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        
        {/* Futuristic Top Pill Accent matching code style */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-[#6366f1] font-bold mb-8 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
        >
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span>System Status: Online</span>
        </motion.div>

        {/* Master Heading from High Density specification */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans font-black text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-tight text-white mb-6 uppercase"
          style={{ fontFamily: "'Arial Black', sans-serif" }}
        >
          Architect Your <br className="hidden md:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 glow-text-primary inline-block">
            IT Destiny
          </span> <br />
          with AI Intelligence
        </motion.h1>

        {/* Responsive Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-slate-400/80 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10 font-sans"
        >
          A tailored ecosystem mapping skills, personalized learning roadmaps, and career trajectories built for <span className="text-white font-medium">Freshers</span>, <span className="text-white font-medium">Career Shifters</span>, and <span className="text-white font-medium">Resilient Professionals</span>.
        </motion.p>

        {/* Action Button Suite */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          {/* Main Launch Platform button with complex glow and interactive states */}
          <button 
            onClick={onLaunchClick}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 font-bold shadow-[0_0_30px_rgba(99,102,241,0.4)] flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] text-white text-sm uppercase tracking-widest font-sans"
          >
            <span>Launch Platform</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>

          {/* Secondary trust badges for high fidelity hackathon vibe */}
          <div className="flex items-center gap-2 text-xs text-white/45 font-mono py-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>AI-Driven Analysis Enabled</span>
          </div>
        </motion.div>

        {/* Decorative cyber grid telemetry panel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mt-14 max-w-md mx-auto flex items-center justify-between border border-white/10 bg-white/[0.01] rounded-lg px-4 py-2 text-[10px] font-mono text-slate-500 tracking-wider"
        >
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            SYS: STABLE
          </span>
          <span>LATENCY: 14ms</span>
          <span>ONBOARDING ENG_v4.5</span>
        </motion.div>

      </div>
    </section>
  );
}
