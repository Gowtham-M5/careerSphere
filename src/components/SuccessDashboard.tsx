import { 
  Building, 
  MapPin, 
  Award, 
  Sparkles, 
  BookOpen, 
  Users, 
  TrendingUp, 
  FileText, 
  CheckCircle,
  RefreshCw,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Zap,
  Cpu
} from 'lucide-react';
import { motion } from 'motion/react';
import { FullOnboardingData } from '../types';

interface SuccessDashboardProps {
  onboardingData: FullOnboardingData;
  onReset: () => void;
}

export default function SuccessDashboard({ onboardingData, onReset }: SuccessDashboardProps) {
  const { category, auth, fresherData, shifterData, laidoffData } = onboardingData;

  // Custom data states based on class selected
  const getBannerDetails = () => {
    switch (category) {
      case 'fresher':
        return {
          title: fresherData.letAiRecommend ? 'GenAI Self-Direct Career Vector' : fresherData.targetJobRole,
          trackName: 'Academy Graduate Track',
          accentColor: 'from-cyan-400 to-blue-500 text-cyan-400 border-cyan-500/20',
          desc: 'Our AI model analyzed your background and recommended an optimized, high-growth modern pathway.'
        };
      case 'shifter':
        return {
          title: `Legacy: ${shifterData.currentDomain} ➜ Destination: ${shifterData.targetDomain}`,
          trackName: 'Lateral Pivot Strategy',
          accentColor: 'from-indigo-400 to-purple-500 text-purple-400 border-purple-500/20',
          desc: 'Bridge credentials mapped. Leveraging transferable competencies and building specialized IT capability modules.'
        };
      case 'laidoff':
        return {
          title: laidoffData.lastRoleHeld,
          trackName: 'Rapid Market Re-Entry',
          accentColor: 'from-pink-400 to-purple-500 text-pink-400 border-pink-500/20',
          desc: 'Engineered for rapid authority validation, skills recalibration, and enterprise placement.'
        };
      default:
        return {
          title: 'Unconfigured Trajectory Node',
          trackName: 'General IT Core',
          accentColor: 'from-slate-500 to-slate-450 text-slate-400 border-white/10',
          desc: 'Setup complete.'
        };
    }
  };

  const details = getBannerDetails();

  // Simulated AI roadmap nodes based on selections
  const getSimulatedRoadmap = () => {
    switch (category) {
      case 'fresher':
        return [
          { step: '01', title: 'Verify Foundational AI & JS Runtime', desc: 'Secure competence in micro-services architectures and functional TypeScript patterns.' },
          { step: '02', title: 'Build Generative Portfolio Project', desc: 'Construct a fully responsive app utilizing vectorized model endpoints and server schemas.' },
          { step: '03', title: 'Complete Hackathon Placement Assessment', desc: 'Engage in automated coding evaluation matrices to unlock fast-tracked recruiter routing.' }
        ];
      case 'shifter':
        return [
          { step: '01', title: 'Map Skill Deficits & Parallels', desc: 'Identify prior project achievements and describe them using tech frameworks syntax.' },
          { step: '02', title: 'Core Tech Stack Drills', desc: 'Achieve expert confidence in database routing, cloud hosting, and continuous deployment systems.' },
          { step: '03', title: 'Construct Sandbox Repositories', desc: 'Demonstrate live codebases validating your target sector. Ready for recruiter audits.' }
        ];
      case 'laidoff':
        return [
          { step: '01', title: 'Calibrate Credentials with 2026 Tech demands', desc: 'Add cutting-edge paradigms (vector caches, platform governance) to your professional tags.' },
          { step: '02', title: 'Launch Technical Mentorship Stream', desc: 'Guide incoming Freshers. Solidify network authority while earning premium platform credits.' },
          { step: '03', title: 'Route to Accelerated Enterprise Pipeline', desc: 'Engage premium member organizations looking for experienced technical anchors.' }
        ];
      default:
        return [];
    }
  };

  const roadmapNodes = getSimulatedRoadmap();

  return (
    <div className="relative max-w-6xl mx-auto px-6 py-28 select-none">
      {/* Dynamic Ambient Background Blur */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header section (Profile overview card) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#0b0c13] rounded-2xl p-6 sm:p-8 border border-white/10 mb-8 relative overflow-hidden shadow-2xl"
      >
        {/* Decorative corner flash */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 via-transparent to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl bg-[#0d0d14] border border-indigo-500 flex items-center justify-center shadow-lg">
              <Cpu className="w-8 h-8 text-indigo-400" />
              <div className="absolute inset-0 rounded-2xl bg-indigo-500/20 blur-[6px] -z-10 animate-ping duration-3000" />
            </div>
            
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-sans font-bold tracking-widest uppercase text-cyan-400 bg-cyan-500/5 border border-cyan-500/20 px-2 py-0.5 rounded-md">
                  Profile Database Loaded
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  UID: {auth.usernameOrEmail.substring(0, 8)}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                Pilot Dashboard
              </h1>
              <p className="text-slate-400 text-xs mt-0.5 font-mono">
                Master identity: <span className="text-white font-medium">{auth.usernameOrEmail}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-4 py-2 text-xs font-sans uppercase tracking-wider text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Reset Trajectory</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Grid containing Profile Analytics & Interactive Roadmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: AI Calibration Profile Meta */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#0b0c13] rounded-2xl border border-white/10 p-6 flex flex-col shadow-lg"
          >
            <h3 className="font-sans font-bold text-white text-xs tracking-wider uppercase mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>AI Target Profile</span>
            </h3>

            <div className="mb-5">
              <span className="text-[10px] font-sans tracking-widest text-[#06b6d4] uppercase font-bold block mb-1">
                Selected Class Category
              </span>
              <p className="text-lg font-black text-indigo-400 uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                {details.trackName}
              </p>
            </div>

            <div className="mb-5">
              <span className="text-[10px] font-sans tracking-widest text-[#06b6d4] uppercase font-bold block mb-1">
                Calibrated Trajectory Role
              </span>
              <p className="text-sm font-semibold text-white">
                {details.title}
              </p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {details.desc}
              </p>
            </div>

            {/* Resume verification module */}
            <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 mt-auto">
              <div className="flex items-center gap-2.5 mb-2">
                <FileText className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] font-sans font-bold text-slate-400 uppercase tracking-widest">Uploaded Blueprint Resume</span>
              </div>
              {onboardingData.fresherData.resumeName || onboardingData.shifterData.resumeName || onboardingData.laidoffData.resumeName ? (
                <div>
                  <p className="text-xs font-bold text-white truncate">
                    {onboardingData.fresherData.resumeName || onboardingData.shifterData.resumeName || onboardingData.laidoffData.resumeName}
                  </p>
                  <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1 mt-1">
                    <span className="inline-block w-1 h-1 rounded-full bg-cyan-400 animate-ping" />
                    AI Core Parsed Successfully (Complied 2026 demands)
                  </span>
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No resume upload. Trajectory maps created via input data parameters.</p>
              )}
            </div>
          </motion.div>

          {/* Calibrated stats widget to look high-end */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#0b0c13] rounded-2xl border border-white/10 p-6 shadow-lg"
          >
            <h3 className="font-sans font-bold text-white text-xs tracking-wider uppercase mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              <span>Competency Scoring</span>
            </h3>

            <div className="space-y-4 font-sans">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-mono">
                  <span>Profile Optimization Matrix</span>
                  <span className="text-cyan-400">92% Verified</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full" style={{ width: '92%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-mono">
                  <span>Target Competency Affinity</span>
                  <span className="text-purple-400">85% Matching</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

              {category === 'laidoff' && laidoffData.openToMentorship && (
                <div className="p-3 bg-purple-950/20 border border-purple-500/20 rounded-xl flex items-center gap-2.5 text-[11px] text-purple-400">
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  <span>Paid mentoring core activated. Priority routing triggered!</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Dashboard Body: Modular roadmap items (2 cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-[#0b0c13] rounded-2xl border border-white/10 p-6 sm:p-8 shadow-lg"
          >
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/10">
              <h3 className="font-sans font-extrabold text-white text-base tracking-wider uppercase flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                <span>Next-Tier Roadmap Milestones</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-500">Node Sync: Offline-Local</span>
            </div>

            <div className="space-y-6 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
              {roadmapNodes.map((node, i) => (
                <div key={node.step} className="flex gap-4 relative">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#0d0d14] border border-indigo-500/40 flex items-center justify-center font-bold text-xs text-cyan-400 relative z-10 hover:border-cyan-400 transition-colors">
                    {node.step}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-white text-sm tracking-wide mt-1 hover:text-cyan-400 select-none transition-colors">
                      {node.title}
                    </h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      {node.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Custom Action Area inside successes */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="bg-[#0b0c13] rounded-2xl border border-white/10 p-5 hover:border-cyan-500/30 transition-all duration-300 shadow-lg">
              <span className="text-[10px] font-sans text-slate-500 font-bold block uppercase mb-1">Study Companion</span>
              <h4 className="font-sans font-bold text-white text-sm mb-2">Generative QA Platform</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Practice complex architecture interviews against our interactive sandbox system matching standard software pipelines.
              </p>
              <button 
                onClick={() => alert("CareerAI Hackathon Prototype - Generative interview sandbox is fully configured but inactive on live preview server without direct Firebase integration.")}
                className="w-full text-xs font-sans text-center py-2 border border-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/5 hover:border-cyan-400 transition-all cursor-pointer font-semibold"
              >
                Access Sandbox
              </button>
            </div>

            <div className="bg-[#0b0c13] rounded-2xl border border-white/10 p-5 hover:border-indigo-500/30 transition-all duration-300 shadow-lg">
              <span className="text-[10px] font-sans text-slate-500 font-bold block uppercase mb-1">Peer Matrix Network</span>
              <h4 className="font-sans font-bold text-white text-sm mb-2">Community Exchange Core</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Review available peer circles, study sessions, and mentoring databases compiled specifically for 2026 graduates.
              </p>
              <button 
                onClick={() => alert("CareerAI Hackathon Prototype - Community Exchanges are ready on the local node. No cloud network active.")}
                className="w-full text-xs font-sans text-center py-2 border border-indigo-500/20 text-indigo-400 rounded-lg hover:bg-indigo-500/5 hover:border-indigo-500 transition-all cursor-pointer font-semibold"
              >
                Enter Circle Console
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
