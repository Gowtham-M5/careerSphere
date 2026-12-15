import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Award, 
  Cpu, 
  LogOut, 
  Terminal, 
  CheckCircle2, 
  Layers, 
  ExternalLink, 
  Zap, 
  Activity, 
  User, 
  Briefcase, 
  GraduationCap, 
  Plus, 
  Trash2, 
  Clock, 
  DollarSign, 
  BookOpen, 
  ChevronRight, 
  ChevronDown,
  Check, 
  Mail, 
  Linkedin, 
  Github,
  AlertCircle,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FullOnboardingData } from '../types';
import UnifiedPortfolio from './UnifiedPortfolio';
import { trackPortfolioEvent, getCustomPortfolioData, saveCustomPortfolioData } from '../utils/portfolioTracker';
import { supabase } from '../App';

interface LaidOffDashboardProps {
  onboardingData: FullOnboardingData;
  onReset: () => void;
  globalTickets?: any[];
  setGlobalTickets?: React.Dispatch<React.SetStateAction<any[]>>;
}

interface ExperienceItem {
  company: string;
  role: string;
  years: number;
}

interface LaidOffPortfolioData {
  fullName: string;
  avatarChoice: 'architect' | 'wizard' | 'hacker' | 'ops';
  avatarUrl?: string;
  linkedInUrl: string;
  gitHubUrl: string;
  primaryTechStack: string; // comma-separated or text
  experiences: ExperienceItem[];
  education: string;
}

// Initial placeholder data if they want to prefill
const INITIAL_FORM_STATE: LaidOffPortfolioData = {
  fullName: '',
  avatarChoice: 'architect',
  avatarUrl: '',
  linkedInUrl: '',
  gitHubUrl: '',
  primaryTechStack: 'TypeScript, React, Node.js, AWS, Kubernetes',
  experiences: [
    { company: 'Meta Platforms Inc.', role: 'Senior Software Engineer', years: 4 },
  ],
  education: 'Master of Technology in Computer Science'
};

// Mentorship ticket type
interface MentorshipTicket {
  id: string;
  fresherName: string;
  problem: string;
  category: string;
  bounty: number; // in INR
  email: string;
  status: 'PENDING' | 'ACCEPTED';
}

export default function LaidOffDashboard({ 
  onboardingData, 
  onReset,
  globalTickets,
  setGlobalTickets
}: LaidOffDashboardProps) {
  const { auth } = onboardingData;
  const userEmail = auth?.usernameOrEmail || 'professional@careerai.net';

  // State for Sub-Tabs: 'hub' (Recovery & Monetization Hub) or 'portfolio' (Executive Portfolio Protocol)
  const [activeSubTab, setActiveSubTab] = useState<'hub' | 'portfolio'>('hub');

  // Interactive Specialization State
  const [specialization, setSpecialization] = useState<'distributed' | 'cloud' | 'performance'>('distributed');

  // Track Google Calendar Synchronization State per-ticket ID
  const [syncedTickets, setSyncedTickets] = useState<Record<string, boolean>>({});

  // Load custom structured portfolio data from Firestore
  const [portfolio, setPortfolio] = useState<LaidOffPortfolioData | null>(null);

  // Local Form state for portfolio input
  const [formState, setFormState] = useState<LaidOffPortfolioData>({
    ...INITIAL_FORM_STATE,
    fullName: userEmail.split('@')[0].toUpperCase() || 'EXECUTIVE MEMBER',
  });

  // Track if we are editing (if portfolio exists, we are not editing unless clicked)
  const [isEditing, setIsEditing] = useState<boolean>(true);

  // Load portfolio from Firestore asynchronously on mount / email change
  useEffect(() => {
    if (!userEmail) return;

    let active = true;

    async function loadPortfolioData() {
      try {
        const customPort = await getCustomPortfolioData(userEmail, 'laidoff');
        if (!active) return;

        if (customPort) {
          setPortfolio(customPort);
          setFormState(customPort);
          setIsEditing(false);
        } else {
          // Fallback to localStorage parsing to ease migration
          const saved = localStorage.getItem(`laidoff_portfolio_data_${userEmail}`);
          if (saved) {
            try {
              const parsed = JSON.parse(saved);
              setPortfolio(parsed);
              setFormState(parsed);
              setIsEditing(false);
              await saveCustomPortfolioData(userEmail, 'laidoff', parsed);
            } catch (err) {}
          }
        }
      } catch (err) {
        console.error("Failed to load laidoff portfolio from Firestore:", err);
      }
    }

    loadPortfolioData();

    return () => {
      active = false;
    };
  }, [userEmail]);

  // Experience state inside the form
  const [expCompany, setExpCompany] = useState('');
  const [expRole, setExpRole] = useState('');
  const [expYears, setExpYears] = useState<number>(3);

  // Mentorship Tickets fallback state if not using global state
  const [localTickets, setLocalTickets] = useState<any[]>([]);
  const ticketsToUse = globalTickets || localTickets;
  const setTicketsToUse = setGlobalTickets || setLocalTickets;

  // Accrued earnings tracking in state
  const [earnings, setEarnings] = useState<number>(0);

  // Startup recommendations (highly matched to their skills/tech stack)
  const [startups] = useState([
    {
      id: 'startup-a',
      name: 'Aethera Labs',
      phase: 'Seed Stage AI Labs',
      bounty: 'Up to 3.5% Equity / Contract Rate',
      architecture: 'Scaling Distributed Redis Clusters & Vector Ingestion Pipelines',
      url: 'https://github.com/trending'
    },
    {
      id: 'startup-b',
      name: 'Helix Fintech',
      phase: 'Series A FinTech Engine',
      bounty: 'Competitive Consulting Retainer',
      architecture: 'Asynchronous Event-driven Settlement ledger with C++ & Rust',
      url: 'https://news.ycombinator.com'
    },
    {
      id: 'startup-c',
      name: 'Vortex Cloud Matrix',
      phase: 'Pre-Series A Orchestrator',
      bounty: 'Advisory Equity + Hourly Rate',
      architecture: 'Multi-region AWS Kubernetes deployment & secure IAM session proxying',
      url: 'https://www.linkedin.com/feed/'
    },
    {
      id: 'startup-d',
      name: 'Ignis Safety Systems',
      phase: 'Fast Growing hardware-software incubator',
      bounty: 'Consulting Contract',
      architecture: 'IoT Telemetry streaming buffer optimization & SMS Alert Gateways',
      url: 'https://wokwi.com'
    }
  ]);

  // Handle adding experience to local form array
  const handleAddExperience = () => {
    if (!expCompany.trim() || !expRole.trim()) return;
    const newItem: ExperienceItem = {
      company: expCompany.trim(),
      role: expRole.trim(),
      years: expYears
    };
    setFormState(prev => ({
      ...prev,
      experiences: [...prev.experiences, newItem]
    }));
    setExpCompany('');
    setExpRole('');
  };

  // Remove experience from local form array
  const handleRemoveExperience = (index: number) => {
    setFormState(prev => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index)
    }));
  };

  // Claim dynamic ticket session
  const handleClaimTicket = async (ticketId: string) => {
    const ticket = ticketsToUse.find(t => t.id === ticketId);
    if (!ticket) return;

    // Track to senior portfolio automatically
    trackPortfolioEvent(
      userEmail,
      'mentorship',
      `Advisory: Mentored ${ticket.fresherName || 'Student'}`,
      `Resolved technical blocker: "${ticket.problem}" (Compensation: ₹${ticket.bounty})`
    );
    
    // Add to accrued earnings
    setEarnings(e => e + ticket.bounty);

    try {
      await supabase
        .from('mentorship_tickets')
        .update({
          status: 'active',
          mentor: userEmail,
          meetingLink: `https://meet.jit.si/Talent-Ecosystem-Room-${ticketId}`,
          meetUrl: `https://meet.jit.si/Talent-Ecosystem-Room-${ticketId}`
        })
        .eq('id', ticketId);
    } catch (error) {
      console.error("Supabase error claiming ticket:", error);
    }
  };

  // Release/Revoke dynamic ticket session
  const handleReleaseTicket = async (ticketId: string) => {
    const ticket = ticketsToUse.find(t => t.id === ticketId);
    if (!ticket) return;

    // Revoke earnings
    setEarnings(e => Math.max(0, e - ticket.bounty));

    try {
      await supabase
        .from('mentorship_tickets')
        .update({
          status: 'pending',
          mentor: null,
          meetUrl: null
        })
        .eq('id', ticketId);
    } catch (error) {
      console.error("Supabase error releasing ticket:", error);
    }
  };

  // Form submit persistence inside Firestore
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim()) {
      alert('Portfolio Name cannot be blank!');
      return;
    }
    try {
      await saveCustomPortfolioData(userEmail, 'laidoff', formState);
      setPortfolio(formState);
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving laidoff portfolio to Firestore:", error);
      alert("Failed to save portfolio. Please verify active authentication network status.");
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0a0a0f] text-slate-100 select-text pb-24 pt-24 px-4 sm:px-8 max-w-7xl mx-auto z-10 transition-all font-sans">
      
      {/* Background radial accent glows */}
      <div className="absolute top-[5%] left-[25%] w-[350px] h-[350px] bg-indigo-500/[0.03] rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[15%] right-[10%] w-[450px] h-[450px] bg-cyan-500/[0.03] rounded-full blur-[140px] pointer-events-none z-0" />

      {/* HEADER SECTION WITH USER RECOVERY SUMMARY AND LOGOUT */}
      <div id="dashboard-header-container" className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-6 mb-8 relative z-10 select-none">
        
        <div className="text-center md:text-left space-y-2">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500/10 to-indigo-500/10 border border-red-500/20 px-3 py-1 rounded-full">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-450 text-rose-400 animate-pulse" />
            <span className="text-[10px] font-mono font-extrabold tracking-widest text-rose-300 uppercase">Laid-off Professional Command Console</span>
          </div>

          <h1 id="recovery-terminal-heading" className="text-3xl sm:text-4xl font-black tracking-tight text-white font-orbitron uppercase">
            RECOVERY <span className="text-cyan-400">COMMAND CORE</span>
          </h1>

          <p id="dashboard-sublabel" className="text-xs text-slate-400 font-mono">
            Secure Node: <span className="text-indigo-400">{userEmail}</span> • Protocol: v2.5.Stable
          </p>
        </div>

        {/* Console Action Bar / Header Metrics */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          
          <div className="flex items-center gap-3.5 bg-black/45 border border-white/5 rounded-xl px-4.5 py-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <DollarSign className="w-4 h-4" />
            </div>
            <div className="text-left font-mono">
              <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Accrued Compensation</span>
              <span id="earnings-display" className="text-sm font-black text-emerald-400">₹{earnings.toLocaleString('en-IN')} INR</span>
            </div>
          </div>

          <button
            id="btn-console-logout"
            onClick={onReset}
            className="flex items-center gap-1.5 px-3.5 py-2 border border-red-500/30 hover:border-red-500/60 text-red-105 text-red-101 text-red-400 bg-[#0a0a0f]/80 hover:bg-red-955/30 hover:bg-red-950/30 rounded-lg text-xs font-mono transition-all cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-[pulse_3s_infinite]"
            title="Disconnect session from secure gateway"
          >
            <LogOut className="w-3.5 h-3.5 text-red-400" />
            <span>LOG OUT</span>
          </button>
        </div>
      </div>

      {/* MAIN COHESIVE SYSTEM NAVIGATION TABS */}
      <div id="dashboard-navigation-tabs" className="grid grid-cols-2 bg-black/60 rounded-2xl p-1 border border-white/5 mb-8 relative z-10 select-none max-w-xl mx-auto">
        <button
          id="tab-recovery-hub"
          type="button"
          onClick={() => setActiveSubTab('hub')}
          className={`py-3 text-[11px] sm:text-xs font-mono font-bold tracking-widest uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeSubTab === 'hub' 
              ? 'bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-indigo-500/15 border border-indigo-500/35 text-indigo-300 shadow-md' 
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>RECOVERY HUB (TAB A)</span>
        </button>

        <button
          id="tab-professional-portfolio"
          type="button"
          onClick={() => setActiveSubTab('portfolio')}
          className={`py-3 text-[11px] sm:text-xs font-mono font-bold tracking-widest uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeSubTab === 'portfolio' 
              ? 'bg-gradient-to-r from-cyan-500/15 via-purple-500/15 to-cyan-500/15 border border-cyan-500/35 text-cyan-300 shadow-md' 
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <User className="w-4 h-4" />
          <span>PORTFOLIO PROTOCOL (TAB B)</span>
        </button>
      </div>

      {/* ANIMATED TRANSITION MODULES WINDOW */}
      <div id="command-core-workspace" className="relative z-10">
        <AnimatePresence mode="wait">
          
          {/* TAB A: THE RECOVERY & MONETIZATION HUB */}
          {activeSubTab === 'hub' && (
            <motion.div
              key="recovery-hub-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              
              {/* TOP HUB STATS OVERVIEW */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-2 text-left select-none">
                <div className="p-4.5 rounded-xl bg-black/60 border border-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 relative">
                  <span className="text-[10px] text-indigo-400 font-mono tracking-wider font-bold block uppercase">MATCHING OPPORTUNITIES</span>
                  <span className="text-sm font-black text-white mt-2 block uppercase font-orbitron tracking-wide">Founder Alignment Active</span>
                </div>
                <div className="p-4.5 rounded-xl bg-black/60 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300 relative">
                  <span className="text-[10px] text-cyan-400 font-mono tracking-wider font-bold block uppercase">AVAILABLE MENTORING SLOTS</span>
                  <span className="text-sm font-black text-white mt-2 block uppercase font-orbitron tracking-wide">{(globalTickets || []).filter(t=>t.status==='pending').length} Help Requests Waiting</span>
                </div>
                <div className="p-4.5 rounded-xl bg-black/60 border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 relative">
                  <span className="text-[10px] text-purple-400 font-mono tracking-wider font-bold block uppercase">TRACKED CURRICULUMS</span>
                  <span className="text-sm font-black text-white mt-2 block uppercase font-orbitron tracking-wide">2 Active Skill Tracks</span>
                </div>
              </div>

              {/* TWO PANEL SECTIONS COLUMN MATRIX */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                
                {/* INTERACTIVE COMPONENT COL-1 (LAUNCHMAKER + MENTORING APPS) */}
                <div className="lg:col-span-8 space-y-8">
                  
                  {/* MODULE A: HIGH-YIELD STARTUP MATCHMAKING ENGINE */}
                  <div id="startup-matchmaking-engine" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-5.5 sm:p-7 shadow-2xl relative overflow-hidden">
                    <div className="flex items-center gap-2 mb-6 select-none border-b border-white/10 pb-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                        <Briefcase className="w-4 h-4 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                          HIGH-YIELD STARTUP MATCHMAKING ENGINE
                        </h3>
                        <p className="text-[10px] text-slate-500 font-mono">Real-time developer allocation based on deep hardware-software competency metrics</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {startups.map((startup) => (
                        <div 
                          key={startup.id} 
                          className="bg-black/45 hover:bg-black/75 border border-white/5 hover:border-indigo-500/30 rounded-xl p-4 transition-all duration-300 flex flex-col justify-between group shadow-sm"
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-center select-none">
                              <span className="text-xs font-mono font-black text-indigo-400 capitalize bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded">
                                {startup.phase}
                              </span>
                              <span className="text-[10px] font-mono text-emerald-450 text-emerald-400 text-right">{startup.bounty}</span>
                            </div>

                            <h4 className="text-base font-bold text-white tracking-wide group-hover:text-indigo-300 transition-colors">
                              {startup.name}
                            </h4>

                            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                              <span className="text-[8px] font-mono font-black text-slate-500 uppercase block select-none">ARCHITECTURE DEMAND</span>
                              <p className="text-xs text-slate-350 text-slate-300 leading-normal mt-1">
                                {startup.architecture}
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 pt-2">
                            <a
                              href={startup.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 bg-indigo-500/10 hover:bg-indigo-500/25 text-indigo-300 hover:text-white border border-indigo-500/20 hover:border-indigo-500 rounded-lg text-xs font-mono uppercase tracking-widest font-black transition-all cursor-pointer"
                            >
                              <span>Connect with Founders</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                        {/* MODULE B: MENTORING AND KNOWLEDGE MONETIZATION PORTAL */}
                  <div id="knowledge-monetization-portal" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-5.5 sm:p-7 shadow-2xl relative overflow-hidden">
                    <div className="flex items-center gap-2 mb-6 select-none border-b border-white/10 pb-3">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                          MENTORING &amp; KNOWLEDGE MONETIZATION PORTAL
                        </h3>
                        <p className="text-[10px] text-slate-500 font-mono">Compensated technical alignment modules supporting registered academic freshers</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {/* --- CATEGORY HEADER: AVAILABLE EXCHANGE NODE --- */}
                      <div>
                        <h4 className="text-[11px] font-mono font-black text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 border-b border-white-5 border-white/5 pb-1.5 select-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                          Global Ticket Exchange // Pending Nodes
                        </h4>

                        <div className="space-y-4">
                          {ticketsToUse.filter(t => t.status === 'pending').length === 0 ? (
                            <div className="text-center py-6 border border-dashed border-white/10 rounded-xl text-xs font-mono text-slate-500 bg-white/[0.01]">
                              No pending assistance requests on the exchange database currently.
                            </div>
                          ) : (
                            ticketsToUse.filter(t => t.status === 'pending').map((ticket) => (
                              <div 
                                key={ticket.id}
                                className="border rounded-xl p-4.5 bg-black/45 border-white/5 hover:border-cyan-500/30 transition-all duration-300 shadow-md"
                              >
                                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                  <div className="space-y-2 flex-1 text-left">
                                    <div className="flex flex-wrap items-center gap-3">
                                      <span className="text-[9px] font-mono font-black border border-white/10 px-2 py-0.5 rounded text-slate-400 bg-white/5 uppercase">
                                        Ticket {ticket.id}
                                      </span>
                                      <span className="text-xs font-bold text-white">
                                        Student Session request • {ticket.fresherName || ticket.creator?.split('@')[0] || 'Fresher'}
                                      </span>
                                      <span className="text-[9px] font-mono font-bold text-cyan-400 capitalize bg-cyan-400/5 border border-cyan-400/20 px-1.5 py-0.5 rounded">
                                        {ticket.category || 'Tech Alignment'}
                                      </span>
                                    </div>

                                    {ticket.title && (
                                      <h5 className="text-xs font-extrabold text-[#38bdf8] uppercase mt-1">
                                        {ticket.title}
                                      </h5>
                                    )}
                                    <p className="text-xs text-slate-350 leading-relaxed text-slate-300">
                                      "{ticket.problem}"
                                    </p>
                                  </div>

                                  <div className="flex items-center gap-4 border-t md:border-t-0 border-white/5 pt-3 md:pt-0 w-full md:w-auto shrink-0 justify-between md:justify-end text-right">
                                    <div>
                                      <span className="text-[9px] text-slate-500 font-mono uppercase block">COMPENSATION</span>
                                      <span className="text-sm font-black text-emerald-400 font-mono">₹{(ticket.bounty || 2000).toLocaleString('en-IN')} INR</span>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => handleClaimTicket(ticket.id)}
                                      className="px-4 py-2 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-500 rounded-lg text-xs font-mono uppercase tracking-widest font-black transition-all cursor-pointer flex items-center gap-1.5"
                                    >
                                      <Zap className="w-3.5 h-3.5 animate-pulse" />
                                      <span>CLAIM TICKET NODE</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      {/* --- CATEGORY HEADER: ACTIVE CONSULTATIONS (CLAIMED BY THIS SENIOR) --- */}
                      <div className="pt-4">
                        <h4 className="text-[11px] font-mono font-black text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 border-b border-white-5 border-white/5 pb-1.5 select-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          My Active Consultations // Assigned Channels
                        </h4>

                        <div className="space-y-4">
                          {ticketsToUse.filter(t => t.status === 'active' && t.mentor === userEmail).length === 0 ? (
                            <div className="text-center py-6 border border-dashed border-white/10 rounded-xl text-xs font-mono text-slate-500 bg-white/[0.01]">
                              You have no claimed sessions active at this moment. Choose a pending ticket above to mentor.
                            </div>
                          ) : (
                            ticketsToUse.filter(t => t.status === 'active' && t.mentor === userEmail).map((ticket) => (
                              <div 
                                key={ticket.id}
                                className="border rounded-xl p-4.5 bg-emerald-500/[0.01] border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.06)] transition-all duration-300"
                              >
                                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                  <div className="space-y-2 flex-1 text-left">
                                    <div className="flex flex-wrap items-center gap-3">
                                      <span className="text-[9px] font-mono font-black border border-white/10 px-2 py-0.5 rounded text-emerald-400 bg-emerald-500/5 uppercase">
                                        Ticket {ticket.id}
                                      </span>
                                      <span className="text-xs font-bold text-white">
                                        Active Guidance Session • {ticket.fresherName || ticket.creator?.split('@')[0] || 'Fresher'}
                                      </span>
                                      <span className="text-[9px] font-mono font-bold text-emerald-400 capitalize bg-emerald-400/5 border border-emerald-400/20 px-1.5 py-0.5 rounded">
                                        {ticket.category || 'Tech Alignment'}
                                      </span>
                                    </div>

                                    {ticket.title && (
                                      <h5 className="text-xs font-extrabold text-[#38bdf8] uppercase mt-1">
                                        {ticket.title}
                                      </h5>
                                    )}
                                    <p className="text-xs text-slate-350 leading-relaxed text-slate-300">
                                      "{ticket.problem}"
                                    </p>
                                  </div>

                                  <div className="flex items-center gap-4 border-t md:border-t-0 border-white/5 pt-3 md:pt-0 w-full md:w-auto shrink-0 justify-between md:justify-end text-right">
                                    <div>
                                      <span className="text-[9px] text-[#94a3b8] text-slate-400 font-mono uppercase block">REVENUE SECURED</span>
                                      <span className="text-sm font-black text-emerald-400 font-mono">₹{(ticket.bounty || 2000).toLocaleString('en-IN')} INR</span>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => handleReleaseTicket(ticket.id)}
                                      className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/35 hover:bg-red-500/20 hover:border-red-500/60 rounded-lg text-xs font-mono uppercase tracking-widest font-black transition-all cursor-pointer flex items-center gap-1.5"
                                    >
                                      <Trash2 className="w-3.5 h-3.5 text-red-400" />
                                      <span>RELEASE NODE</span>
                                    </button>
                                  </div>
                                </div>

                                <div className="mt-4 p-4 rounded-xl bg-emerald-500/[0.03] border border-emerald-500/20 space-y-3 font-mono text-left">
                                  <div className="text-[10px] text-emerald-400 font-extrabold tracking-widest uppercase flex items-center gap-1.5 select-none">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    SECURE BRIDGE CHANNELS ACTIVATED
                                  </div>
                                  
                                  <div className="text-xs text-slate-400">
                                    <span>Asynchronous Creator Contact: </span>
                                    <span className="text-cyan-300 bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded text-xs select-all font-bold">
                                      {ticket.creator || ticket.email}
                                    </span>
                                  </div>

                                  <div className="flex flex-wrap gap-2.5 pt-1 select-none">
                                    <a
                                      href={ticket.meetUrl || 'https://meet.google.com/simulated-meet-link'}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-500/10 hover:bg-emerald-500/25 text-emerald-300 hover:text-white border border-emerald-500/30 hover:border-emerald-500 rounded-lg text-xs font-bold transition-all cursor-pointer"
                                    >
                                      <ExternalLink className="w-3.5 h-3.5" />
                                      <span>LAUNCH GOOGLE MEET ROOM</span>
                                    </a>

                                    <button
                                      type="button"
                                      onClick={() => setSyncedTickets(prev => ({ ...prev, [ticket.id]: true }))}
                                      className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                        syncedTickets[ticket.id]
                                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                                      }`}
                                    >
                                      <Check className="w-3.5 h-3.5" />
                                      <span>{syncedTickets[ticket.id] ? '✓ SYNCHRONIZED TO GOOGLE CALENDAR' : 'SYNC TO GOOGLE CALENDAR'}</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>                {/* MODULE C: TIMELINE RECOVERY UPSKILLING CHRONO MODULE (COL-2) */}
                <div className="lg:col-span-4">
                  <div id="recovery-upskilling-timeline" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-5.5 sm:p-7 shadow-2xl relative h-full select-text">
                    
                    <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3 select-none">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400">
                        <BookOpen className="w-4 h-4 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                          RECOVERY GRADIENT TIMELINE
                        </h3>
                        <p className="text-[10px] text-slate-500 font-mono">Chronological upskilling trajectory &amp; active reading matrices</p>
                      </div>
                    </div>

                    {/* SELECTOR WIDGET */}
                    <div className="mb-6 space-y-1.5 text-left">
                      <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block select-none">
                        Select Target System Recovery Specialization
                      </label>
                      <div className="relative">
                        <select
                          value={specialization}
                          onChange={(e) => setSpecialization(e.target.value as any)}
                          className="w-full bg-black/60 border border-purple-500/25 hover:border-purple-500/50 text-white rounded-xl pl-3 pr-9 py-2.5 text-xs font-mono font-bold cursor-pointer transition-all focus:outline-none appearance-none shadow-[0_0_15px_rgba(168,85,247,0.05)]"
                        >
                          <option value="distributed">Distributed Systems &amp; Advanced Backend Architecture</option>
                          <option value="cloud">Cloud Infrastructure &amp; MLOps Pipeline Engineering</option>
                          <option value="performance">High-Performance UI Engines &amp; Client-Side Optimization</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-purple-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {/* Timeline elements */}
                    <div className="relative border-l border-white/10 ml-3 pl-6 space-y-8 py-2 text-left">
                      
                      {specialization === 'distributed' && (
                        <>
                          {/* Milestone 1 */}
                          <div className="relative group/timeline">
                            <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-[#a855f7] border-4 border-[#0a0a0f] ring-2 ring-[#a855f7]/30 group-hover/timeline:scale-110 transition-transform" />
                            
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono tracking-widest text-[#a855f7] uppercase font-black">Milestone 01 • Dynamic Sharding</span>
                              <h4 className="text-sm font-bold text-white uppercase">Data Replication Internals &amp; Partition Sharding</h4>
                              <p className="text-xs text-slate-450 text-slate-400 leading-normal">
                                Understanding distributed partition loops, leader election cycles, and consensus models.
                              </p>
                              
                              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 space-y-2 font-mono">
                                <span className="text-[8px] font-black uppercase tracking-wider text-rose-400 block pb-0.5 border-b border-white/5">📚 TEXTBOOK ASSIGNMENT</span>
                                <p className="text-xs text-slate-300 leading-relaxed font-sans select-all selection:bg-indigo-500/30">
                                  System Design Milestone: Review Chapter 3 of 'Designing Data-Intensive Applications' by Martin Kleppmann.
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Milestone 2 */}
                          <div className="relative group/timeline">
                            <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#0a0a0f] ring-2 ring-cyan-400/30 group-hover/timeline:scale-110 transition-transform" />
                            
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-black">Milestone 02 • Core Systems Consensus</span>
                              <h4 className="text-sm font-bold text-white uppercase">Consensus Modeling &amp; Leader Elections</h4>
                              <p className="text-xs text-slate-450 text-slate-400 leading-normal">
                                Deep dive into consensus protocols, socket message loops, network queuing mechanisms, and server-side RPC bindings.
                              </p>

                              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 space-y-2.5 font-mono">
                                <span className="text-[8px] font-black uppercase tracking-wider text-cyan-400 block pb-0.5 border-b border-white/5">🎥 LOW LEVEL SYSTEMS CURRICULUM</span>
                                
                                <div className="space-y-1.5">
                                  <a 
                                    href="https://www.youtube.com/@HusseinNasser" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block text-xs font-bold text-white hover:text-[#a855f7] hover:underline transition-colors flex items-center justify-between group"
                                  >
                                    <span className="font-sans">"Hussein Nasser" systems channels</span>
                                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                                  </a>
                                  <p className="text-[9.5px] leading-relaxed text-slate-400 font-sans">
                                    Deep source code inspection for database engine internals, socket queues, proxies, leader elections, and backend routing.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {specialization === 'cloud' && (
                        <>
                          {/* Milestone 1 */}
                          <div className="relative group/timeline">
                            <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-[#a855f7] border-4 border-[#0a0a0f] ring-2 ring-[#a855f7]/30 group-hover/timeline:scale-110 transition-transform" />
                            
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono tracking-widest text-[#a855f7] uppercase font-black font-semibold">Milestone 01 • Isolations</span>
                              <h4 className="text-sm font-bold text-white uppercase">Container Isolation Layouts &amp; namespaces</h4>
                              <p className="text-xs text-slate-450 text-slate-400 leading-normal">
                                Namespace sandboxing, Linux kernel kernel loops, cgroups hardware restrictions, and sandboxed runtimes.
                              </p>
                            </div>
                          </div>

                          {/* Milestone 2 */}
                          <div className="relative group/timeline">
                            <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#0a0a0f] ring-2 ring-cyan-400/30 group-hover/timeline:scale-110 transition-transform" />
                            
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-black pb-1">Milestone 02 • Kubernetes Track</span>
                              <h4 className="text-sm font-bold text-white uppercase">Kubernetes Infrastructure Orchestration &amp; Service Mesh</h4>
                              <p className="text-xs text-slate-450 text-slate-400 leading-normal">
                                Service mesh overlays, automated self-healing, sidecar proxies, and horizontal pod scaling.
                              </p>

                              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 space-y-2.5 font-mono">
                                <span className="text-[8px] font-black uppercase tracking-wider text-cyan-400 block pb-0.5 border-b border-white/5">🎥 ACTIVE CLOUD NATIVE CURRICULUM</span>
                                
                                <div className="space-y-1.5">
                                  <a 
                                    href="https://www.youtube.com/@TechWorldwithNana" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block text-xs font-bold text-white hover:text-cyan-300 hover:underline transition-colors flex items-center justify-between group"
                                  >
                                    <span className="font-sans">"TechWorld with Nana" Hub</span>
                                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                                  </a>
                                  <p className="text-[9.5px] leading-relaxed text-slate-400 font-sans">
                                    Step by step roadmap guides to master Kubernetes clusters, Docker sandboxing, and Helm chart packaging.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {specialization === 'performance' && (
                        <>
                          {/* Milestone 1 */}
                          <div className="relative group/timeline">
                            <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-[#a855f7] border-4 border-[#0a0a0f] ring-2 ring-[#a855f7]/30 group-hover/timeline:scale-110 transition-transform" />
                            
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono tracking-widest text-[#a855f7] uppercase font-black">Milestone 01 • Engine Compilation</span>
                              <h4 className="text-sm font-bold text-white uppercase">V8 Memory Engine Compilation Mechanics &amp; JIT</h4>
                              <p className="text-xs text-slate-450 text-slate-400 leading-normal">
                                Inside V8 Ignition and Sparkplug compilers, execution caching, profiling, and low-level heap sweep operations.
                              </p>
                            </div>
                          </div>

                          {/* Milestone 2 */}
                          <div className="relative group/timeline">
                            <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#0a0a0f] ring-2 ring-cyan-400/30 group-hover/timeline:scale-110 transition-transform" />
                            
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-black">Milestone 02 • Core UX Rendering</span>
                              <h4 className="text-sm font-bold text-white uppercase">Core Web Vitals Optimization Trails &amp; rendering</h4>
                              <p className="text-xs text-slate-450 text-slate-400 leading-normal">
                                Layout thrashing analysis, Paint pipelines, offloading heavy computations to web workers, and rendering critical path optimizations.
                              </p>

                              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 space-y-2.5 font-mono">
                                <span className="text-[8px] font-black uppercase tracking-wider text-cyan-400 block pb-0.5 border-b border-white/5">🎥 NETWORKING &amp; RENDERING CURRICULUM</span>
                                
                                <div className="space-y-1.5">
                                  <a 
                                    href="https://www.youtube.com/@HusseinNasser" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block text-xs font-bold text-white hover:text-cyan-350 hover:underline transition-colors flex items-center justify-between group"
                                  >
                                    <span className="font-sans">Transport Protocols &amp; Caching Hub</span>
                                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                                  </a>
                                  <p className="text-[9.5px] leading-relaxed text-slate-400 font-sans">
                                    Learn HTTP/3 multiplexing, client-side HTTP caching headers, proxy tables, and request/response pipelines.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {/* Milestone 3 */}
                      <div className="relative group/timeline">
                        <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#0a0a0f] ring-2 ring-emerald-500/30 group-hover/timeline:scale-110 transition-transform" />
                        
                        <div className="space-y-2">
                          <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase font-black">Milestone 03 • Advisory Roles</span>
                          <h4 className="text-sm font-bold text-white uppercase">Architect Advisory Certification</h4>
                          <p className="text-xs text-slate-400 leading-normal">
                            Transitioning to advisory alignment, providing continuous mentoring grids to academic students.
                          </p>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB B: THE LIVE PROFESSIONAL PORTFOLIO LAYOUT (OR CAPTURE FORM) */}
          {activeSubTab === 'portfolio' && (
            <motion.div
              key="portfolio-view-unified"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <UnifiedPortfolio userEmail={userEmail} onboardingData={onboardingData} />
            </motion.div>
          )}

          {/* TAB B: DEPRECATED ORIGINAL PORTFOLIO BLOCK */}
          {false && activeSubTab === 'portfolio' && (
            <motion.div
              key="portfolio-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              
              {/* PORTFOLIO GUARDRAIL CHECK */}
              {isEditing ? (
                /* REDER CLEAN GLASS DATA-ENTRY FORM */
                <form 
                  id="portfolio-generation-form" 
                  onSubmit={handleFormSubmit}
                  className="bg-[#0b0c13]/75 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 sm:p-10 text-left max-w-3xl mx-auto space-y-6 shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="border-b border-white/10 pb-4 select-none mb-4">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-5 h-5 text-cyan-400" />
                      <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                        EXECUTIVE DATA ENTRY GUARDRAIL
                      </h3>
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono mt-1">
                      No verified regional portfolio found for node [ {userEmail} ]. Feed indicators below to compile your live credentials.
                    </p>
                  </div>

                  {/* Field 1: Full Name */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block">
                      01. FULL NAME REFERENCE
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Gowtham Krishnan"
                      value={formState.fullName}
                      onChange={(e) => setFormState({...formState, fullName: e.target.value})}
                      className="w-full bg-black/55 border border-white/10 hover:border-cyan-550 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-650 focus:outline-none transition-all font-mono"
                    />
                  </div>

                  {/* Field 2 & 3: Avatar Selection & Custom Avatar Image Link */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block">
                        02. CORE AVATAR ARCH TYPE
                      </label>
                      <select
                        value={formState.avatarChoice}
                        onChange={(e) => setFormState({...formState, avatarChoice: e.target.value as any})}
                        className="w-full bg-black/55 border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-all font-mono"
                      >
                        <option value="architect">Systems Architect</option>
                        <option value="wizard">Algorithm Weaver</option>
                        <option value="hacker">Quantum Operative</option>
                        <option value="ops">Infrastructure Specialist</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block">
                        03. CUSTOM PHOTO REFERENCE URL (OPTIONAL)
                      </label>
                      <input 
                        type="url"
                        placeholder="https://images.unsplash.com/... or blank"
                        value={formState.avatarUrl || ''}
                        onChange={(e) => setFormState({...formState, avatarUrl: e.target.value})}
                        className="w-full bg-black/55 border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono text-cyan-405"
                      />
                    </div>
                  </div>

                  {/* Field 4 & 5: LinkedIn URL & GitHub URL */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block">
                        04. LINKEDIN URL REFERENCE
                      </label>
                      <input 
                        type="url"
                        required
                        placeholder="https://linkedin.com/in/username"
                        value={formState.linkedInUrl}
                        onChange={(e) => setFormState({...formState, linkedInUrl: e.target.value})}
                        className="w-full bg-black/55 border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block">
                        05. GITHUB URL REFERENCE
                      </label>
                      <input 
                        type="url"
                        required
                        placeholder="https://github.com/username"
                        value={formState.gitHubUrl}
                        onChange={(e) => setFormState({...formState, gitHubUrl: e.target.value})}
                        className="w-full bg-black/55 border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Field 6: Primary Tech Stack */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block">
                      06. MASTER TECH PROFILE TAGS (COMMA SEPARATED)
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Kubernetes, React, AWS, Rust"
                      value={formState.primaryTechStack}
                      onChange={(e) => setFormState({...formState, primaryTechStack: e.target.value})}
                      className="w-full bg-black/55 border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                    />
                  </div>

                  {/* Field 7: Educational Background */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block">
                      07. EDUCATIONAL BLOCK BACKGROUND
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. B.Tech in Electronics & Communication Engineering, NIT"
                      value={formState.education}
                      onChange={(e) => setFormState({...formState, education: e.target.value})}
                      className="w-full bg-black/55 border border-white/10 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                    />
                  </div>

                  {/* Field 8: Interactive Corporate Experience builder */}
                  <div className="space-y-3 p-4 bg-white/[0.01] border border-white/5 rounded-xl">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black block select-none">
                      08. PAST CORPORATE HISTORY TIMELINE BUILDER
                    </span>

                    {/* Exisiting experiences list */}
                    <div className="space-y-2">
                      {formState.experiences.length === 0 ? (
                        <p className="text-xs text-slate-500 italic">No past corporate log compiled yet. Add at least one below.</p>
                      ) : (
                        formState.experiences.map((exp, idx) => (
                          <div 
                            key={idx}
                            className="bg-black/60 border border-white/5 p-3 rounded-lg flex items-center justify-between text-xs font-mono"
                          >
                            <div>
                              <span className="text-cyan-400 font-bold">{exp.role}</span> at <span className="text-slate-200">{exp.company}</span> ({exp.years} Years)
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveExperience(idx)}
                              className="text-slate-500 hover:text-red-400 p-1 rounded-md cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Adding interface */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <input 
                        type="text"
                        placeholder="Company name"
                        value={expCompany}
                        onChange={(e) => setExpCompany(e.target.value)}
                        className="bg-black/45 border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                      />
                      <input 
                        type="text"
                        placeholder="Role held"
                        value={expRole}
                        onChange={(e) => setExpRole(e.target.value)}
                        className="bg-black/45 border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <input 
                          type="number"
                          min={1}
                          max={25}
                          placeholder="Years"
                          value={expYears}
                          onChange={(e) => setExpYears(Number(e.target.value))}
                          className="bg-black/45 border border-white/5 rounded-lg px-3 py-2 text-xs text-white w-20 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddExperience}
                          className="flex-1 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white border border-cyan-500/30 rounded-lg text-[10px] font-mono tracking-widest font-black uppercase transition-all cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          <span>ADD LOG</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Submission Row */}
                  <div className="pt-4 flex justify-between select-none">
                    {portfolio && (
                      <button
                        type="button"
                        onClick={() => {
                          setFormState(portfolio);
                          setIsEditing(false);
                        }}
                        className="px-4 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer text-xs font-mono font-bold uppercase tracking-wider"
                      >
                        Cancel Changes
                      </button>
                    )}
                    <button
                      id="btn-portfolio-form-submit"
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-bold uppercase tracking-widest text-xs rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>COMPILE &amp; LOCK PORTFOLIO</span>
                    </button>
                  </div>

                </form>
              ) : (
                /* LIVE EXUDENT EXECUTIVE PROFILE LAYOUT */
                <div id="live-portfolio-display-panel" className="bg-[#0b0c13]/75 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 sm:p-10 text-left max-w-4xl mx-auto space-y-8 shadow-2xl relative overflow-hidden">
                  
                  {/* Form trigger action */}
                  <button
                    id="btn-trigger-edit-mode"
                    type="button"
                    onClick={() => {
                      setFormState(portfolio!);
                      setIsEditing(true);
                    }}
                    className="absolute top-4 right-4 z-20 px-3 py-1.5 bg-[#08f2f2]/10 hover:bg-[#08f2f2]/20 text-[#08f2f2] border border-[#08f2f2]/30 hover:border-[#08f2f2] rounded-lg text-[9px] font-mono uppercase tracking-widest font-black cursor-pointer transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(8,242,242,0.06)] select-none"
                    title="Modify Profile Data"
                  >
                    <Cpu className="w-3.5 h-3.5 text-[#08f2f2] animate-spin" style={{ animationDuration: '4s' }} />
                    <span>EDIT PORTFOLIO PROTOCOL</span>
                  </button>

                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/5 via-transparent to-transparent pointer-events-none" />

                  {/* HEADER PROFILE PANEL */}
                  <div className="flex flex-col md:flex-row items-center gap-6 pb-6 border-b border-white/10 relative z-10 select-none">
                    
                    {/* Pulsing Radial Avatar Orbit */}
                    <div className="relative shrink-0">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 animate-spin blur-md opacity-40" style={{ animationDuration: '6s' }} />
                      <div className="w-24 h-24 rounded-full bg-[#0a0a0f] border-2 border-cyan-400 p-1.5 relative flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)] overflow-hidden">
                        <div className="w-full h-full rounded-full bg-gradient-to-b from-cyan-950/40 to-indigo-950/40 flex items-center justify-center border border-white/5 relative overflow-hidden">
                          
                          {portfolio!.avatarUrl ? (
                            <img 
                              id="user-avatar-image"
                              src={portfolio!.avatarUrl} 
                              alt={portfolio!.fullName} 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          ) : null}

                          {(!portfolio!.avatarUrl || !portfolio!.avatarUrl.trim()) && (
                            <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0f]">
                              {portfolio!.avatarChoice === 'architect' && <Terminal className="w-10 h-10 text-cyan-400 animate-pulse" />}
                              {portfolio!.avatarChoice === 'wizard' && <Activity className="w-10 h-10 text-purple-400 animate-pulse" />}
                              {portfolio!.avatarChoice === 'hacker' && <Layers className="w-10 h-10 text-amber-500 animate-pulse" />}
                              {portfolio!.avatarChoice === 'ops' && <Award className="w-10 h-10 text-rose-450 text-rose-400 animate-pulse" />}
                            </div>
                          )}

                          <span className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-black shadow-[0_0_8px_#10b981] z-10" />
                        </div>
                      </div>
                    </div>

                    {/* Identity summary block */}
                    <div className="flex-1 text-center md:text-left space-y-1.5">
                      <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full select-none">
                        <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
                        <span className="text-[9px] font-mono font-bold tracking-wider text-cyan-300 uppercase">Interactive Resident Node</span>
                      </div>
                      
                      <h2 id="resident-display-name" className="text-2xl sm:text-3xl font-black text-white font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-200 select-text">
                        {portfolio!.fullName}
                      </h2>
                      
                      <p id="resident-sub-label" className="text-xs sm:text-sm text-cyan-400 font-mono tracking-wide select-text">
                        Calibrated Executive Track: Systems &amp; Platform Architect
                      </p>

                      {/* Outbound Link Nodes with Interactive glows */}
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-3">
                        
                        <a
                          href={portfolio!.gitHubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-white bg-white/5 hover:bg-white/10 hover:text-cyan-350 border border-white/10 hover:border-cyan-400 px-3 py-1.5 rounded-lg transition-all duration-300 group shadow-md hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] cursor-pointer"
                        >
                          <Github className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                          <span>github/{portfolio!.gitHubUrl.replace(/https?:\/\/(www\.)?github\.com\//, '').split('/')[0] || 'link'}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors animate-pulse" />
                        </a>

                        <a
                          href={portfolio!.linkedInUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0077b5] bg-[#0077b5]/5 hover:bg-[#0077b5]/20 hover:text-cyan-300 border border-[#0077b5]/20 hover:border-cyan-500 px-3 py-1.5 rounded-lg transition-all duration-300 group shadow-md hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] cursor-pointer"
                        >
                          <Linkedin className="w-4 h-4 text-[#0077b5] group-hover:text-white transition-colors" />
                          <span>linkedin/{portfolio!.linkedInUrl.replace(/https?:\/\/(www\.)?linkedin\.com\/(in\/)?/, '').split('/')[0] || 'link'}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors animate-pulse" />
                        </a>

                      </div>

                    </div>

                  </div>

                  {/* SKILLS TAGS MATRIX */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 select-none">
                      <span className="w-1.5 h-3.5 bg-indigo-500 rounded-full" />
                      Compiled Tech Stack Array
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {portfolio!.primaryTechStack.split(',').map((tag) => {
                        const cleanTag = tag.trim();
                        if (!cleanTag) return null;
                        return (
                          <span 
                            key={cleanTag}
                            className="text-xs bg-[#0a0a0f]/80 border border-white/5 hover:border-indigo-500/40 px-3 py-1.5 rounded-lg text-slate-300 font-semibold transition-colors font-mono shadow-sm"
                          >
                            {cleanTag}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* GRID: CORPORATE HISTORY & EDUCATION */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 select-text pt-2">
                    
                    {/* Panel A: Past Corporate Experience cards */}
                    <div className="bg-[#0a0a0f]/80 rounded-xl border border-white/5 p-5 relative overflow-hidden group/panel">
                      <div className="absolute top-0 right-0 w-20 h-[1px] bg-gradient-to-l from-indigo-500 to-transparent pointer-events-none" />
                      
                      <div className="flex items-center gap-2 mb-4 select-none">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                          Corporate History log
                        </h3>
                      </div>

                      <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5 pl-2">
                        {portfolio!.experiences.length === 0 ? (
                          <p className="text-xs text-slate-500 italic pl-6">No previous experience logs cataloged.</p>
                        ) : (
                          portfolio!.experiences.map((exp, idx) => (
                            <div key={idx} className="relative pl-6">
                              <span className="absolute left-[-11px] top-1.5 w-2 h-2 rounded-full bg-indigo-500 ring-4 ring-indigo-500/10" />
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="text-xs font-black text-white">{exp.role}</h4>
                                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{exp.company}</p>
                                </div>
                                <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                                  {exp.years} Years
                                </span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Panel B: Educational Background card */}
                    <div className="bg-[#0a0a0f]/80 rounded-xl border border-white/5 p-5 relative overflow-hidden group/panel">
                      <div className="absolute top-0 right-0 w-20 h-[1px] bg-gradient-to-l from-cyan-500 to-transparent pointer-events-none" />
                      
                      <div className="flex items-center gap-2 mb-4 select-none">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                          Academic Foundation
                        </h3>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.05] relative hover:border-cyan-500/30 transition-all duration-300">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-[9px] font-mono font-black text-cyan-400 uppercase tracking-widest block mb-1">EDUCATIONAL RECORD</h4>
                              <p className="text-sm font-bold text-white select-text">
                                {portfolio!.education}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Automatic certifications block */}
                        <div className="space-y-2 select-none">
                          <span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest block">System Diagnostics Certificates</span>
                          <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                            <div className="p-2 bg-black/45 border border-white/5 rounded-lg flex items-center gap-1.5 hover:border-cyan-500/20 transition-all">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                              <span className="text-slate-300">Core Systems cert</span>
                            </div>
                            <div className="p-2 bg-black/45 border border-white/5 rounded-lg flex items-center gap-1.5 hover:border-cyan-500/20 transition-all">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                              <span className="text-slate-300">Scale Arch standard</span>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
