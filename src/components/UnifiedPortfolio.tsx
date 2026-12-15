import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Award, 
  Cpu, 
  Terminal, 
  Layers, 
  Github, 
  Linkedin, 
  ExternalLink,
  Zap,
  Activity,
  Briefcase,
  GraduationCap,
  Check,
  Calendar,
  TrendingUp,
  AlertCircle,
  Server,
  Network,
  Shield,
  Workflow,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../App';

interface UserSessionState {
  name: string;
  category: 'fresher' | 'shifter' | 'laidoff' | '';
  onboardingData: {
    targetRole: string; // All categories
    currentRole: string; // Shifter only
    previousCompany: string; // Laid-off only
    yearsOfExperience: string | number; // Laid-off only
    coreSkills: string[]; // Shifter & Laid-off arrays
    userEnteredProjects: Array<{
      title: string;
      description: string;
      metrics?: string[]; // Optional metrics tags
    }>; // Laid-off typed production projects
    // Allow optional older form fields as fallbacks
    collegeName?: string;
    degree?: string;
    institution?: string;
    major?: string;
    gitHubUrl?: string;
    linkedInUrl?: string;
    githubUrl?: string;
    linkedinUrl?: string;
  };
  platformActivity: {
    registeredHackathons: Array<{
      title: string;
      status?: string;
      date?: string;
      role?: string;
      description?: string;
    }>; // Synced directly from platform actions (Fresher only)
    completedDSAQuestions: string[]; // Tracking array
  };
}

interface UnifiedPortfolioProps {
  userEmail?: string;
  onboardingData?: any;
  category?: 'fresher' | 'shifter' | 'laidoff';
  userSessionState?: UserSessionState;
}

// Elegant state-driven empty status placeholder component
const EmptyStatePlaceholder = ({ label }: { label: string }) => (
  <div className="flex flex-col items-center justify-center p-8 bg-white/[0.01] border border-white/[0.04] rounded-2xl relative overflow-hidden select-none" id={`empty-placeholder-${label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
    <div className="absolute inset-0 bg-radial-gradient from-cyan-500/5 to-transparent blur-xl pointer-events-none" />
    <AlertCircle className="w-8 h-8 text-slate-600 animate-pulse mb-3" />
    <span className="text-xs font-mono text-slate-400 tracking-wider font-semibold">
      {label}
    </span>
  </div>
);

export default function UnifiedPortfolio({ userEmail, onboardingData, category, userSessionState }: UnifiedPortfolioProps) {
  
  // Real-time reactive assembly of session state fallback if parent hasn't passed it
  const [resolvedState, setResolvedState] = useState<UserSessionState>(() => {
    return userSessionState || constructFallbackSessionState();
  });

  function constructFallbackSessionState(): UserSessionState {
    const defaultState: UserSessionState = {
      name: '',
      category: 'fresher',
      onboardingData: {
        targetRole: '',
        currentRole: '',
        previousCompany: '',
        yearsOfExperience: '',
        coreSkills: [],
        userEnteredProjects: []
      },
      platformActivity: {
        registeredHackathons: [],
        completedDSAQuestions: []
      }
    };

    if (!userEmail) return defaultState;

    try {
      // 1. Resolve Category
      const savedCategory = (localStorage.getItem(`user_category_${userEmail}`) || onboardingData?.category || 'fresher') as 'fresher' | 'shifter' | 'laidoff';
      defaultState.category = savedCategory;

      // 2. Resolve Name
      let resolvedName = onboardingData?.auth?.usernameOrEmail?.split('@')[0] || userEmail.split('@')[0] || '';
      resolvedName = resolvedName.charAt(0).toUpperCase() + resolvedName.slice(1);
      if (!resolvedName || resolvedName === 'Guest') resolvedName = 'Candidate';
      defaultState.name = resolvedName;

      // 3. Resolve Onboarding Data
      const onboardingKey = `user_onboarding_data_${userEmail}`;
      const savedOnboarding = localStorage.getItem(onboardingKey);
      let parsedOnboarding = onboardingData;
      if (savedOnboarding) {
        try {
          parsedOnboarding = JSON.parse(savedOnboarding);
        } catch (e) {}
      }

      if (parsedOnboarding) {
        if (savedCategory === 'fresher') {
          defaultState.onboardingData.targetRole = parsedOnboarding.fresherData?.targetJobRole || 'Frontend Development';
          defaultState.onboardingData.collegeName = parsedOnboarding.fresherData?.collegeName || 'Vidyavardhaka College of Engineering';
          defaultState.onboardingData.degree = parsedOnboarding.fresherData?.degree || 'B.E. Computer Science & Engineering';
        } else if (savedCategory === 'shifter') {
          defaultState.onboardingData.targetRole = parsedOnboarding.shifterData?.targetDomain || 'Cloud Systems Engineer';
          defaultState.onboardingData.currentRole = parsedOnboarding.shifterData?.currentDomain || 'Mechanical Engineering';
          defaultState.onboardingData.coreSkills = parsedOnboarding.shifterData?.coreSkills || [];
        } else if (savedCategory === 'laidoff') {
          defaultState.onboardingData.targetRole = parsedOnboarding.laidoffData?.lastRoleHeld || 'Senior Lead Engineer';
          defaultState.onboardingData.previousCompany = parsedOnboarding.laidoffData?.previousCompany || '';
          defaultState.onboardingData.yearsOfExperience = parsedOnboarding.laidoffData?.yearsOfExperience || 0;
          defaultState.onboardingData.coreSkills = parsedOnboarding.laidoffData?.coreSkills || [];
        }
      }

      // 5. Port GitHub / LinkedIn from local caching
      const savedPortfolioKey = `shared_portfolio_v1_${userEmail}`;
      const savedPortfolioStr = localStorage.getItem(savedPortfolioKey);
      if (savedPortfolioStr) {
        try {
          const parsedPort = JSON.parse(savedPortfolioStr);
          if (parsedPort) {
            defaultState.onboardingData.gitHubUrl = parsedPort.gitHubUrl || 'https://github.com/active-builder';
            defaultState.onboardingData.linkedInUrl = parsedPort.linkedInUrl || 'https://linkedin.com/in/active-builder';
            // Also port over custom skills if they exist in portfolio
            if (Array.isArray(parsedPort.skills) && parsedPort.skills.length > 0) {
              defaultState.onboardingData.coreSkills = parsedPort.skills;
            }
          }
        } catch (err) {}
      }

      // 4. Resolve Platform Activity Trackers (DSA Completed Questions, Hackathons Completed)
      if (savedPortfolioStr) {
        try {
          const parsedPortfolio = JSON.parse(savedPortfolioStr);
          if (parsedPortfolio && Array.isArray(parsedPortfolio.completedCredentials)) {
            const credentials = parsedPortfolio.completedCredentials;
            
            // Map DSA
            defaultState.platformActivity.completedDSAQuestions = credentials
              .filter((c: any) => c.type === 'dsa')
              .map((c: any) => c.title);

            // Map Hackathons
            defaultState.platformActivity.registeredHackathons = credentials
              .filter((c: any) => c.type === 'hackathon')
              .map((c: any) => ({
                title: c.title,
                status: 'Verified Success',
                date: c.timestamp || '2026',
                role: 'Contender',
                description: c.subtitle || 'Platform integrated hackathon performance validated.'
              }));
          }
        } catch (err) {}
      }

      // Try to check if there is custom laid-off portfolio data with custom experiences / skills
      const customLaidoffKey = `laidoff_portfolio_data_${userEmail}`;
      const savedLaidoffPort = localStorage.getItem(customLaidoffKey);
      if (savedLaidoffPort) {
        try {
          const parsedLaidoff = JSON.parse(savedLaidoffPort);
          if (parsedLaidoff) {
            if (savedCategory === 'laidoff') {
              defaultState.onboardingData.previousCompany = defaultState.onboardingData.previousCompany || parsedLaidoff.fullName || '';
              // Experiences converted to userEnteredProjects
              if (Array.isArray(parsedLaidoff.experiences) && parsedLaidoff.experiences.length > 0) {
                defaultState.onboardingData.userEnteredProjects = parsedLaidoff.experiences.map((exp: any) => ({
                  title: `${exp.role || 'Infrastructure Architect'} at ${exp.company || 'Enterprise Corp'}`,
                  description: `Held technical system role orchestrating organizational architectures during a continuous tenure of ${exp.years || 3} years.`,
                  metrics: [`${exp.years || 3} Years Active`, 'Performance Core']
                }));
              }
              // Skills
              if (parsedLaidoff.primaryTechStack) {
                const skillsList = parsedLaidoff.primaryTechStack.split(',').map((s: string) => s.trim()).filter(Boolean);
                defaultState.onboardingData.coreSkills = skillsList;
              }
            }
          }
        } catch (e) {}
      }

    } catch (e) {}

    return defaultState;
  }

  // Update effect if props change, running asynchronous Firestore integration fetch
  useEffect(() => {
    if (userSessionState) {
      setResolvedState(userSessionState);
      return;
    }

    if (!userEmail) return;

    let active = true;

    async function loadPortfolioFromFirestore() {
      try {
        const { data: userData } = await supabase
          .from('users')
          .select('*')
          .eq('email', userEmail)
          .single();
        if (!active) return;

        if (userData) {
          const category = userData.category || 'fresher';

          const state: UserSessionState = {
            name: userEmail.split('@')[0],
            category: category,
            onboardingData: {
              targetRole: '',
              currentRole: '',
              previousCompany: '',
              yearsOfExperience: '',
              coreSkills: [],
              userEnteredProjects: []
            },
            platformActivity: {
              registeredHackathons: [],
              completedDSAQuestions: []
            }
          };

          // Resolve Name
          let resolvedName = userData.auth?.usernameOrEmail?.split('@')[0] || userEmail.split('@')[0] || '';
          resolvedName = resolvedName.charAt(0).toUpperCase() + resolvedName.slice(1);
          if (!resolvedName || resolvedName === 'Guest') resolvedName = 'Candidate';
          state.name = resolvedName;

          // Onboarding Data
          if (category === 'fresher') {
            state.onboardingData.targetRole = userData.fresherData?.targetJobRole || 'Frontend Development';
            state.onboardingData.collegeName = userData.fresherData?.collegeName || 'Vidyavardhaka College of Engineering';
            state.onboardingData.degree = userData.fresherData?.degree || 'B.E. Computer Science & Engineering';
          } else if (category === 'shifter') {
            state.onboardingData.targetRole = userData.shifterData?.targetDomain || 'Cloud Systems Engineer';
            state.onboardingData.currentRole = userData.shifterData?.currentDomain || 'Mechanical Engineering';
            state.onboardingData.coreSkills = userData.shifterData?.coreSkills || [];
          } else if (category === 'laidoff') {
            state.onboardingData.targetRole = userData.laidoffData?.lastRoleHeld || 'Senior Lead Engineer';
            state.onboardingData.previousCompany = userData.laidoffData?.previousCompany || '';
            state.onboardingData.yearsOfExperience = userData.laidoffData?.yearsOfExperience || 0;
            state.onboardingData.coreSkills = userData.laidoffData?.coreSkills || [];
          }

          // Shared Portfolio from Firestore
          const sharedPortfolio = userData.sharedPortfolio;
          if (sharedPortfolio) {
            state.onboardingData.gitHubUrl = sharedPortfolio.gitHubUrl || 'https://github.com/active-builder';
            state.onboardingData.linkedInUrl = sharedPortfolio.linkedInUrl || 'https://linkedin.com/in/active-builder';
            if (Array.isArray(sharedPortfolio.skills) && sharedPortfolio.skills.length > 0) {
              state.onboardingData.coreSkills = sharedPortfolio.skills;
            }

            if (Array.isArray(sharedPortfolio.completedCredentials)) {
              const credentials = sharedPortfolio.completedCredentials;
              // Map DSA
              state.platformActivity.completedDSAQuestions = credentials
                .filter((c: any) => c.type === 'dsa')
                .map((c: any) => c.title);

              // Map Hackathons
              state.platformActivity.registeredHackathons = credentials
                .filter((c: any) => c.type === 'hackathon')
                .map((c: any) => ({
                  title: c.title,
                  status: 'Verified Success',
                  date: c.timestamp || '2026',
                  role: 'Contender',
                  description: c.subtitle || 'Platform integrated hackathon performance validated.'
                }));
            }
          }

          // Custom Laid-Off Portfolio from Firestore
          const laidoffPortfolio = userData.laidoffPortfolioData;
          if (laidoffPortfolio && category === 'laidoff') {
            state.onboardingData.previousCompany = state.onboardingData.previousCompany || laidoffPortfolio.fullName || '';
            if (Array.isArray(laidoffPortfolio.experiences) && laidoffPortfolio.experiences.length > 0) {
              state.onboardingData.userEnteredProjects = laidoffPortfolio.experiences.map((exp: any) => ({
                title: `${exp.role || 'Infrastructure Architect'} at ${exp.company || 'Enterprise Corp'}`,
                description: `Held technical system role orchestrating organizational architectures during a continuous tenure of ${exp.years || 3} years.`,
                metrics: [`${exp.years || 3} Years Active`, 'Performance Core']
              }));
            }
            if (laidoffPortfolio.primaryTechStack) {
              const skillsList = laidoffPortfolio.primaryTechStack.split(',').map((s: string) => s.trim()).filter(Boolean);
              state.onboardingData.coreSkills = skillsList;
            }
          }

          setResolvedState(state);
        } else {
          // If Supabase is still initializing or doc doesn't exist, use fallback
          setResolvedState(constructFallbackSessionState());
        }
      } catch (err) {
        console.error("Error loading portfolio from Supabase asynchronously:", err);
        setResolvedState(constructFallbackSessionState());
      }
    }

    loadPortfolioFromFirestore();

    return () => {
      active = false;
    };
  }, [userEmail, onboardingData, category, userSessionState]);

  const activeCategory = resolvedState.category || 'fresher';
  const name = resolvedState.name;
  const onboarding = resolvedState.onboardingData || {};
  const platform = resolvedState.platformActivity || {};

  // Aesthetic Visual Themes Matching Cyberpunk Specs
  const themeConfig = {
    fresher: {
      badgeTitle: "Verified Academic Tech Profile",
      badgeStyle: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      glowStyle: "shadow-[0_0_35px_rgba(16,185,129,0.12)] border-emerald-500/20",
      accentText: "text-emerald-400",
      accentBg: "bg-emerald-500/5",
      borderTheme: "border-emerald-500/10"
    },
    shifter: {
      badgeTitle: "Cross-Domain Career Shifter",
      badgeStyle: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      glowStyle: "shadow-[0_0_35px_rgba(168,85,247,0.12)] border-purple-500/20",
      accentText: "text-purple-400",
      accentBg: "bg-purple-500/5",
      borderTheme: "border-purple-500/10"
    },
    laidoff: {
      badgeTitle: "Senior Enterprise Alumnus // Systems Track",
      badgeStyle: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
      glowStyle: "shadow-[0_0_35px_rgba(6,182,212,0.12)] border-cyan-500/20",
      accentText: "text-cyan-400",
      accentBg: "bg-cyan-500/5",
      borderTheme: "border-cyan-500/10"
    }
  }[activeCategory === 'fresher' || activeCategory === 'shifter' || activeCategory === 'laidoff' ? activeCategory : 'fresher'];

  // Resolve link states safely
  const gitHubUrl = onboarding.gitHubUrl || onboarding.githubUrl || '';
  const linkedInUrl = onboarding.linkedInUrl || onboarding.linkedinUrl || '';

  return (
    <div className="w-full relative select-text text-left font-inter" id="unified-portfolio-outer-wrapper">
      {/* Dynamic Font Declarations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;750;800;900&family=Inter:wght@300;400;500;600;700;800&display=swap');
        .font-orbitron {
          font-family: 'Orbitron', 'Space Grotesk', system-ui, sans-serif;
        }
        .font-inter {
          font-family: 'Inter', system-ui, sans-serif;
        }
      `}</style>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className={`space-y-8 bg-[#0a0a0f] backdrop-blur-xl rounded-3xl border border-white/[0.08] p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all duration-300 ${themeConfig.glowStyle}`}
          id="unified-portfolio-parent-container"
        >
          {/* Dark Aesthetic Radial Blur Glows */}
          <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-gradient-to-bl from-cyan-500/5 via-indigo-500/5 to-transparent pointer-events-none rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-gradient-to-tr from-purple-500/5 via-cyan-500/5 to-transparent pointer-events-none rounded-full blur-3xl opacity-50" />

          {/* HIGH-FIDELITY PROFILE HEADER */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 pb-6 border-b border-white/[0.08]" id="portfolio-header-area">
            
            {/* Profile Avatar Frame with beautiful network nodes graphic fallback */}
            <div className="relative shrink-0 select-none">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 animate-pulse blur-md opacity-40" />
              <div className="w-24 h-24 rounded-2xl bg-[#0b0c13] border border-white/10 p-1 relative flex items-center justify-center overflow-hidden">
                <div className="w-full h-full rounded-xl bg-gradient-to-b from-slate-900/40 to-slate-950/40 flex items-center justify-center border border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-[#07070b]">
                    {activeCategory === 'fresher' && <Terminal className="w-10 h-10 text-emerald-400 animate-pulse" />}
                    {activeCategory === 'shifter' && <Layers className="w-10 h-10 text-purple-400 animate-pulse" />}
                    {activeCategory === 'laidoff' && <Shield className="w-10 h-10 text-cyan-400 animate-pulse" />}
                  </div>
                  <span className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-[#0d0d15] shadow-[0_0_8px_#10b981] z-10" />
                </div>
              </div>
            </div>

            {/* Identity details */}
            <div className="flex-1 text-center md:text-left space-y-3">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1">
                  {/* Glow themed category indicator badge */}
                  <div className={`inline-flex items-center gap-2 border px-3 py-1 rounded-md text-[9px] font-orbitron tracking-widest uppercase font-black transition-all ${themeConfig.badgeStyle}`}>
                    <Sparkles className="w-3 h-3" />
                    <span>{themeConfig.badgeTitle}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-2">
                    <h2 className="text-2xl sm:text-3xl font-black text-white font-orbitron tracking-wider uppercase">
                      {name || <span className="text-slate-500 italic">No Name Tracked</span>}
                    </h2>
                    <div className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[9px] font-orbitron font-extrabold bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 px-2.5 py-0.5 rounded border border-cyan-500/30 tracking-widest uppercase">
                      CALIBRATED PROTO MATCH
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-cyan-400 font-mono tracking-wide mt-1">
                    TARGET COMPILER // <span className="text-white font-bold">{onboarding.targetRole || <span className="text-slate-500 italic">No role specified</span>}</span>
                  </p>
                </div>
              </div>

              {/* Direct External Links - Read strictly from state */}
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                {gitHubUrl ? (
                  <a
                    href={gitHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-300 bg-white/[0.02] hover:bg-white/[0.08] hover:text-white border border-white/5 hover:border-cyan-500/30 px-3.5 py-2 rounded-xl transition-all"
                  >
                    <Github className="w-4 h-4 text-slate-400" />
                    <span>GitHub Profile</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 bg-white/[0.01] border border-white/[0.04] px-3.5 py-2 rounded-xl">
                    <Github className="w-4 h-4 text-slate-600" />
                    <span className="italic">No GitHub Linked</span>
                  </div>
                )}

                {linkedInUrl ? (
                  <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-300 bg-white/[0.02] hover:bg-white/[0.08] hover:text-white border border-white/5 hover:border-cyan-500/30 px-3.5 py-2 rounded-xl transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-[#0077b5]" />
                    <span>LinkedIn Connection</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 bg-white/[0.01] border border-white/[0.04] px-3.5 py-2 rounded-xl">
                    <Linkedin className="w-4 h-4 text-slate-600" />
                    <span className="italic">No LinkedIn Connected</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* STRUCTURAL BENTO BLOCKS ACCORDING TO AUTHENTIC PROFILE PATH */}

          {/* 1. FRESHER PROFILE PATHWAY */}
          {activeCategory === 'fresher' && (
            <div className="space-y-6" id="fresher_isolated_layout">
              {/* Academic Context Node */}
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-5 h-5 text-emerald-450 text-emerald-400" />
                  <h3 className="text-xs font-orbitron font-extrabold tracking-widest text-emerald-400 uppercase">Educational Credentials Node</h3>
                </div>
                {(onboarding.collegeName || onboarding.institution || onboarding.degree || onboarding.major) ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    { (onboarding.collegeName || onboarding.institution) && (
                      <div>
                        <div className="text-[10px] text-slate-500 font-orbitron uppercase font-bold tracking-wider mb-0.5">Institution</div>
                        <div className="text-sm font-semibold text-slate-200">{onboarding.collegeName || onboarding.institution}</div>
                      </div>
                    )}
                    { (onboarding.degree || onboarding.major) && (
                      <div>
                        <div className="text-[10px] text-slate-500 font-orbitron uppercase font-bold tracking-wider mb-0.5">Major / Degree Specification</div>
                        <div className="text-sm font-bold text-emerald-400">{onboarding.degree || onboarding.major}</div>
                      </div>
                    )}
                  </div>
                ) : (
                  <EmptyStatePlaceholder label="No Educational Details Tracked" />
                )}
              </div>

              {/* Skills Taxonomy Cloud */}
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4.5 h-4.5 text-emerald-400" />
                  <span className="text-xs font-orbitron font-bold uppercase tracking-widest text-slate-300">Calibrated Skill Matrix</span>
                </div>
                {onboarding.coreSkills && onboarding.coreSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {onboarding.coreSkills.map((s: string) => (
                      <span key={s} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-lg text-xs font-mono font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <EmptyStatePlaceholder label="No Skills Registered Under Node" />
                )}
              </div>

              {/* Interactive Platform Activity trackers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2" id="interactive-student-metrics">
                
                {/* HACKATHON PERFORMANCE */}
                <div className="space-y-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-5 rounded-2xl relative">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-emerald-400" />
                      <h3 className="text-xs font-orbitron font-extrabold tracking-widest text-white uppercase">
                        🏆 HACKATHON PROTOCOLS
                      </h3>
                    </div>
                    <span className="text-[9px] font-orbitron bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded uppercase font-black">
                      Platform Activity
                    </span>
                  </div>

                  {platform.registeredHackathons && platform.registeredHackathons.length > 0 ? (
                    <div className="space-y-3">
                      {platform.registeredHackathons.map((hack: any, idx: number) => (
                        <div key={idx} className="p-4 rounded-xl bg-slate-950/50 border border-white/[0.04] space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="text-xs sm:text-sm font-orbitron font-extrabold text-white tracking-wider uppercase">
                              {hack.title}
                            </h4>
                            {hack.status && (
                              <span className="text-[9px] font-mono whitespace-nowrap bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold">
                                {hack.status}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400 flex flex-wrap items-center gap-3">
                            {hack.date && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                                {hack.date}
                              </span>
                            )}
                            {hack.role && (
                              <span className="text-emerald-400 font-bold uppercase tracking-wider">// {hack.role}</span>
                            )}
                          </div>
                          {hack.description && (
                            <p className="text-xs text-slate-400 font-sans leading-relaxed">
                              {hack.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyStatePlaceholder label="No active hackathons tracked" />
                  )}
                </div>

                {/* COMPLETED DSA QUESTIONS PROGRESS */}
                <div className="space-y-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-5 rounded-2xl relative">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-5 h-5 text-emerald-400" />
                      <h3 className="text-xs font-orbitron font-extrabold tracking-widest text-white uppercase">
                        💼 VETTED DSA PERFORMANCE
                      </h3>
                    </div>
                    <span className="text-[9px] font-orbitron bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded uppercase font-black">
                      Platform Achievements
                    </span>
                  </div>

                  {platform.completedDSAQuestions && platform.completedDSAQuestions.length > 0 ? (
                    <div className="grid grid-cols-1 gap-2.5">
                      {platform.completedDSAQuestions.map((q: string, idx: number) => (
                        <div key={idx} className="p-3 rounded-xl bg-slate-950/40 border border-white/[0.04] flex items-center justify-between gap-3 hover:border-emerald-500/20 transition-all duration-300">
                          <div className="flex items-center gap-2.5">
                            <div className="w-5 h-5 rounded-md bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            </div>
                            <span className="text-xs font-mono font-medium text-slate-200">{q}</span>
                          </div>
                          <span className="text-[8px] font-orbitron font-extrabold bg-[#050508] border border-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded uppercase tracking-widest shrink-0">
                            COMPLETED
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyStatePlaceholder label="No vetted DSA records stored" />
                  )}
                </div>

              </div>
            </div>
          )}

          {/* 2. CAREER SHIFTER PATHWAY */}
          {activeCategory === 'shifter' && (
            <div className="space-y-6" id="shifter_isolated_layout">
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-6 rounded-2xl relative overflow-hidden" id="transition-state-hub">
                <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex items-center gap-2 mb-4 border-b border-white/[0.06] pb-3">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  <h3 className="text-xs font-orbitron font-extrabold tracking-widest text-purple-400 uppercase">Transitional Calibration Hub</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Transition Diagnostics Detail */}
                  <div className="lg:col-span-4 bg-slate-950/40 border border-white/[0.04] p-5 rounded-xl flex flex-col justify-between space-y-4">
                    {onboarding.currentRole ? (
                      <div>
                        <div className="text-[9px] text-purple-400 font-orbitron uppercase font-bold tracking-widest mb-1.5">Origin Diagnostics</div>
                        <h4 className="text-sm font-semibold text-white font-inter">Previous Non-Technical Background:</h4>
                        <p className="text-xs text-purple-300 font-mono tracking-wide mt-2 leading-relaxed">
                          {onboarding.currentRole}
                        </p>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <span className="text-xs font-mono text-slate-500 italic">No non-tech origin recorded</span>
                      </div>
                    )}
                    <div className="pt-2">
                      <span className="text-[9.5px] font-orbitron bg-purple-500/10 text-purple-300 border border-purple-500/20 px-3 py-1 rounded uppercase font-bold">
                        Core Shift Unlocked
                      </span>
                    </div>
                  </div>

                  {/* Progressive Skill Benchmarks */}
                  <div className="lg:col-span-8 bg-slate-950/40 border border-white/[0.04] p-5 rounded-xl space-y-4">
                    <div className="text-[9px] text-purple-400 font-orbitron uppercase font-bold tracking-widest mb-1">Pivot Metrics</div>
                    
                    <div className="space-y-4">
                      {/* Interactive Visual Progression progress outline */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-slate-300">Technical Foundation Integration</span>
                          <span className="text-purple-405 font-bold">85% Complete</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden p-[1px] border border-white/5">
                          <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-500" style={{ width: '85%' }} />
                        </div>
                      </div>

                      {/* Displaying core transition skills */}
                      <div className="space-y-2 pt-1">
                        <div className="text-[10px] text-slate-500 font-orbitron uppercase tracking-wider font-bold">Registered Tech Skill Node Array</div>
                        {onboarding.coreSkills && onboarding.coreSkills.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {onboarding.coreSkills.map((stk: string) => (
                              <span key={stk} className="px-2.5 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-[11px] font-mono text-purple-300 font-semibold">
                                {stk}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <EmptyStatePlaceholder label="No target tech skills registered" />
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Targets List Clouds */}
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-5 rounded-2xl space-y-3.5">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-orbitron font-bold uppercase tracking-widest text-slate-300">Complete Career Shift Skills Index</span>
                </div>
                {onboarding.coreSkills && onboarding.coreSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {onboarding.coreSkills.map((stk: string) => (
                      <span key={stk} className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-305 rounded-lg text-xs font-mono text-purple-300">
                        {stk}
                      </span>
                    ))}
                  </div>
                ) : (
                  <EmptyStatePlaceholder label="No target tech stacks registered" />
                )}
              </div>
            </div>
          )}

          {/* 3. LAID-OFF/EXPERIENCED FAANG EXECUTIVE PATHWAY */}
          {activeCategory === 'laidoff' && (
            <div className="space-y-8" id="executive-experience-matrix">
              
              {/* SECTION 1: PROFESSIONAL EMPLOYMENT HISTORY */}
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden" id="laidoff-employment-history">
                <div className="absolute top-0 left-0 w-1 md:w-1.5 h-full bg-gradient-to-b from-cyan-400 to-blue-500 shadow-[0_0_15px_#06b6d4]" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                  <div className="space-y-1 pl-2">
                    <span className="text-[9px] font-orbitron text-cyan-400 tracking-widest uppercase font-black flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-cyan-400" />
                      PROFESSIONAL EMPLOYMENT DATABASE RECORD
                    </span>
                    <h3 className="text-lg font-orbitron font-extrabold text-white uppercase tracking-wider">
                      Validated Corporate Dossier
                    </h3>
                  </div>
                  <span className="text-[9px] font-orbitron bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 px-3 py-1 rounded uppercase font-black tracking-widest leading-none self-start sm:self-center">
                    VERIFIED ALUMNI NODE
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pl-2">
                  
                  {/* Corporate employer column details */}
                  <div className="md:col-span-5 space-y-5">
                    {onboarding.previousCompany ? (
                      <>
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0c1020] to-[#070912] border border-cyan-500/30 flex items-center justify-center font-orbitron text-cyan-400 font-extrabold text-2xl shadow-[0_0_20px_rgba(6,182,212,0.15)] shrink-0">
                            {onboarding.previousCompany.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="text-base sm:text-lg font-black text-white font-orbitron tracking-wider">{onboarding.previousCompany}</div>
                            <div className="text-[9px] font-mono text-cyan-455 uppercase font-black tracking-widest text-cyan-400">CORPORATE TRACK RECOGNIZED</div>
                          </div>
                        </div>

                        <div className="space-y-3 pt-1">
                          <div>
                            <div className="text-[9px] text-slate-550 font-orbitron uppercase tracking-widest font-extrabold mb-0.5">Last Held Enterprise Rank</div>
                            <div className="text-sm font-bold text-slate-100 font-inter">{onboarding.targetRole}</div>
                          </div>
                          {onboarding.yearsOfExperience !== undefined && onboarding.yearsOfExperience !== '' && (
                            <div>
                              <div className="text-[9px] text-slate-550 font-orbitron uppercase tracking-widest font-extrabold mb-0.5">Continuous Ledger Tenure</div>
                              <div className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                                <span>{onboarding.yearsOfExperience} Years of Production Service</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </>
                    ) : (
                      <EmptyStatePlaceholder label="No corporate employment records tracked" />
                    )}
                  </div>

                  {/* Skills Cloud Column */}
                  <div className="md:col-span-7 space-y-5">
                    <div>
                      <div className="text-[9px] text-slate-500 font-orbitron uppercase tracking-widest font-extrabold mb-1.5">Designated core division</div>
                      <div className="bg-white/[0.02] backdrop-blur-sm border border-white/[0.05] p-3.5 rounded-xl">
                        <p className="text-xs text-slate-300 font-medium font-inter leading-relaxed">
                          Core High-Performance Systems & Scalable Infrastructure Delivery Protocol
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[9px] text-slate-555 font-orbitron uppercase tracking-widest font-extrabold text-slate-500">Authenticated Tech Stacks Badge Grid</div>
                      {onboarding.coreSkills && onboarding.coreSkills.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {onboarding.coreSkills.map((tag: string) => (
                            <span 
                              key={tag} 
                              className="px-2.5 py-1.5 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/10 hover:border-cyan-500/30 text-cyan-300 rounded-lg text-xs font-mono tracking-wide transition-all duration-300 cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <EmptyStatePlaceholder label="No developer skills registered" />
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* SECTION 2: SYSTEMS DESIGN PIPELINES */}
              <div className="space-y-4" id="laidoff-systems-design-archive">
                <div className="flex items-center gap-2.5 border-b border-white/[0.06] pb-3">
                  <Workflow className="w-4.5 h-4.5 text-cyan-400" />
                  <h3 className="text-xs font-orbitron font-extrabold tracking-widest text-cyan-400 uppercase">
                    🚀 Technical Operations & Design Archive
                  </h3>
                </div>

                {onboarding.userEnteredProjects && onboarding.userEnteredProjects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {onboarding.userEnteredProjects.map((p: any, idx: number) => (
                      <div key={idx} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] hover:border-cyan-500/30 rounded-2xl p-5.5 space-y-4 transition-all duration-300 group relative">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/10 transition-all duration-300" />
                        
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                            <Server className="w-5 h-5 text-cyan-400" />
                          </div>
                          <div>
                            <span className="text-[8px] font-orbitron font-extrabold text-cyan-400 tracking-widest uppercase block mb-0.5">
                              DEPLOYED CONTAINER LAYER // PROJECT_NODE_{idx + 1}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-white font-orbitron tracking-wide uppercase">
                              {p.title}
                            </h4>
                          </div>
                        </div>

                        <p className="text-xs text-slate-350 leading-relaxed font-sans">
                          {p.description}
                        </p>

                        {/* Optional stats row mapping */}
                        {p.metrics && p.metrics.length > 0 && (
                          <div className="grid grid-cols-2 gap-3 pt-2">
                            {p.metrics.map((metric: string, mIdx: number) => (
                              <div key={mIdx} className="bg-[#050508]/60 border border-white/[0.05] p-3 rounded-xl flex flex-col justify-between">
                                <span className="text-[8px] font-orbitron text-slate-500 font-bold tracking-widest uppercase">KPI MODULE // STAT_{mIdx+1}</span>
                                <span className="text-xs font-mono font-bold text-cyan-400 mt-1">{metric}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyStatePlaceholder label="No active systems design records tracked in the ledger" />
                )}
              </div>

            </div>
          )}

          {/* LOWER HARDWARE REPORT STATUS SCREEN */}
          <div className="bg-[#05050a]/90 p-4.5 rounded-2xl border border-white/[0.05] font-mono text-left relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[9px] text-[#06b6d4] font-orbitron font-semibold tracking-widest uppercase">
                <Terminal className="w-3.5 h-3.5 animate-pulse" />
                <span>ACTIVE DASHBOARD INTEGRITY LEDGER</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                {activeCategory === 'fresher' && "Integrity ledger clear. Dynamic student nodes matched accurately. Preset templates pruned successfully."}
                {activeCategory === 'shifter' && "Origin parameters cataloged. Transitional tracking state locked into core calibration profile."}
                {activeCategory === 'laidoff' && "Executive corporate portfolio active. Custom typed structures rendered under secure telemetry records."}
              </p>
            </div>
            <span className="text-[8px] font-orbitron font-extrabold text-cyan-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded tracking-widest uppercase shrink-0">
              STATUS: RUNNING
            </span>
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
