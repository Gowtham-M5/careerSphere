import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PreviewCards from './components/PreviewCards';
import ExploreFieldsModal from './components/ExploreFieldsModal';
import OnboardingModal from './components/OnboardingModal';
import SuccessDashboard from './components/SuccessDashboard';
import FresherDashboard from './components/FresherDashboard';
import TerminalPivotMatrix from './components/TerminalPivotMatrix';
import CareerShifterDashboard from './components/CareerShifterDashboard';
import GatewayAuth from './components/GatewayAuth';
import LaidOffDashboard from './components/LaidOffDashboard';
import { ViewType, CategoryType, FullOnboardingData } from './types';
import { Sparkles, Terminal, Award, MessageSquare, BadgeAlert, Layers, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { createClient } from '@supabase/supabase-js';
import { app, auth, db } from './utils/firebase';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, onSnapshot } from 'firebase/firestore';

// Keep Supabase mock for smooth fallback & legacy adapter
export const supabase = createClient("YOUR_SUPABASE_URL", "YOUR_SUPABASE_ANON_KEY");

// Operation definitions for structured error catching & diagnostics
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface SupabaseErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
  }
}

export function handleSupabaseError(error: unknown, operationType: OperationType, path: string | null) {
  const activeEmail = auth.currentUser?.email || localStorage.getItem('activeUserSession');
  const errInfo: SupabaseErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: activeEmail,
      email: activeEmail,
    },
    operationType,
    path
  };
  console.error('Supabase Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function App() {
  // Offline browser-backed authenticated states
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [onboardingData, setOnboardingData] = useState<FullOnboardingData | null>(null);
  const [view, setView] = useState<ViewType>('home');
  const [globalTickets, setGlobalTickets] = useState<any[]>([]);

  // Synchronize Firebase Auth session and user profile from Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user && user.email) {
        const activeEmail = user.email;
        setCurrentUser(activeEmail);
        localStorage.setItem('activeUserSession', activeEmail);

        // Fetch onboarding from Firestore
        try {
          const userDocRef = doc(db, 'users', activeEmail);
          const userDocSnap = await getDoc(userDocRef);
          
          if (userDocSnap.exists()) {
            const data = userDocSnap.data() as FullOnboardingData;
            setOnboardingData(data);
            if (data.category === 'laidoff') setView('laidoff_dashboard');
            else if (data.category === 'shifter') setView('career_shifter_dashboard');
            else setView('fresher_dashboard');
          } else {
            // Check local storage for migration
            const userKey = `firebase_mock_users_${activeEmail}`;
            const userStr = localStorage.getItem(userKey);
            if (userStr) {
              const data = JSON.parse(userStr) as FullOnboardingData;
              await setDoc(userDocRef, data);
              setOnboardingData(data);
              if (data.category === 'laidoff') setView('laidoff_dashboard');
              else if (data.category === 'shifter') setView('career_shifter_dashboard');
              else setView('fresher_dashboard');
            } else {
              // Create default onboarding
              const defaultData: FullOnboardingData = {
                auth: {
                  usernameOrEmail: activeEmail,
                },
                category: 'fresher',
                fresherData: {
                  targetJobRole: 'Frontend Development',
                  letAiRecommend: false,
                  resumeName: '',
                  resumeSize: '',
                  resumeStatus: 'idle'
                },
                shifterData: {
                  currentDomain: 'Mechanical Engineering',
                  targetDomain: 'Cloud Systems Engineer',
                },
                laidoffData: {
                  previousCompany: '',
                  lastRoleHeld: '',
                  yearsOfExperience: 0,
                  coreSkills: [],
                  openToMentorship: false,
                }
              };
              await setDoc(userDocRef, defaultData);
              setOnboardingData(defaultData);
              setView('fresher_dashboard');
            }
          }
        } catch (e) {
          console.error('Failed to parse onboarding data', e);
        }
      } else {
        setCurrentUser(null);
        setOnboardingData(null);
        setView('home');
      }
    });

    return () => unsubscribe();
  }, []);

  // Real-time synchronization of mentorship requests via Firestore
  useEffect(() => {
    if (!currentUser) return;

    const ticketsCol = collection(db, 'mentorship_tickets');
    const unsubscribe = onSnapshot(ticketsCol, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((doc) => {
        list.push({ ...doc.data() });
      });
      setGlobalTickets(list);
    }, (error) => {
      console.error('Failed to load mentorship tickets from Firestore:', error);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const currentView = view;
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showExploreModal, setShowExploreModal] = useState(false);
  const [selectedInitialCategory, setSelectedInitialCategory] = useState<CategoryType | null>(null);
  
  // Construct dynamic onboardingData structure bound to current logged in credentials
  const getDynamicOnboardingData = (): FullOnboardingData => {
    if (onboardingData) return onboardingData;
    return {
      auth: {
        usernameOrEmail: currentUser || 'guest@example.com',
      },
      category: 'fresher',
      fresherData: {
        targetJobRole: 'Frontend Development',
        letAiRecommend: false,
        resumeName: '',
        resumeSize: '',
        resumeStatus: 'idle'
      },
      shifterData: {
        currentDomain: 'Mechanical Engineering',
        targetDomain: 'Cloud Systems Engineer',
      },
      laidoffData: {
        previousCompany: '',
        lastRoleHeld: '',
        yearsOfExperience: 0,
        coreSkills: [],
        openToMentorship: false,
      }
    };
  };

  const handleLoginSuccess = (email: string) => {
    setCurrentUser(email);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error('Failed to sign out from Firebase Auth', e);
    }
    localStorage.removeItem('activeUserSession');
    setCurrentUser(null);
    setOnboardingData(null);
    setView('home');
  };

  const triggerOnboardingWithCategory = (category: string) => {
    setSelectedInitialCategory(category as CategoryType);
    setShowOnboarding(true);
  };

  const handleOnboardingSubmit = async (data: FullOnboardingData) => {
    setShowOnboarding(false);
    const finalEmail = data.auth.usernameOrEmail || currentUser;
    if (!finalEmail) return;

    try {
      const userDocRef = doc(db, 'users', finalEmail);
      await setDoc(userDocRef, data);
      
      const userKey = `firebase_mock_users_${finalEmail}`;
      localStorage.setItem(userKey, JSON.stringify(data));
      setOnboardingData(data);
      setCurrentUser(finalEmail);

      if (data.category === 'fresher') {
        setView('fresher_dashboard');
      } else if (data.category === 'laidoff') {
        setView('laidoff_dashboard');
      } else if (data.category === 'shifter') {
        setView('career_shifter_dashboard');
      } else {
        setView('success_dashboard_placeholder');
      }
    } catch (error) {
      console.error('Failed to submit onboarding details to Firestore', error);
    }
  };

  const resetToHome = () => {
    setView('home');
  };

  if (!currentUser) {
    return <GatewayAuth onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-slate-100 overflow-x-hidden">
      
      {/* Background Grid Accent overlay */}
      <div className="fixed inset-0 bg-cyber-grid opacity-[0.35] pointer-events-none z-0" />

      {/* Static Navbar */}
      {currentView !== 'terminal_pivot_matrix' && currentView !== 'career_shifter_dashboard' && (
        <Navbar 
          onSignInClick={() => triggerOnboardingWithCategory('fresher')}
          onExploreFieldsClick={() => setShowExploreModal(true)}
          onResetToHome={resetToHome}
        />
      )}

      {/* Main Container switched between Home and success Dashboard */}
      <main className="relative z-10 w-full">
        {currentView === 'home' ? (
          <div>
            {/* HERO SECTION */}
            <Hero onLaunchClick={() => triggerOnboardingWithCategory('fresher')} />

            {/* PREVIEW CARDS */}
            <PreviewCards onCardClick={triggerOnboardingWithCategory} />

            {/* ADDITIONAL HIGH-FIDELITY FEATURES SECTION */}
            <section id="features" className="relative max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
              <div className="text-center mb-16 select-none">
                <span className="text-xs font-sans font-bold uppercase tracking-widest text-indigo-400">
                  Platform Capabilities
                </span>
                <h2 className="text-3xl font-black text-white mt-2 uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                  Engineered Feature Core
                </h2>
                <p className="text-slate-400 text-sm mt-1 max-w-md mx-auto">
                  A real-time data ingestion and mapping framework designed for modern IT career demands.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Feature 1 */}
                <div className="bg-[#0b0c13] rounded-xl border border-white/10 p-5 select-none hover:border-indigo-500/40 hover:scale-[1.01] transition-all duration-300 shadow-md">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4 shadow-lg">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="font-orbitron font-bold text-white text-sm mb-1 uppercase tracking-wide">
                    Trajectory Mapping
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Map cross-disciplinary pathways for complex developer, DevOps, and Platform Engineering specializations.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="bg-[#0b0c13] rounded-xl border border-white/10 p-5 select-none hover:border-purple-500/40 hover:scale-[1.01] transition-all duration-300 shadow-md">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4 shadow-lg">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <h4 className="font-orbitron font-bold text-white text-sm mb-1 uppercase tracking-wide">
                    Sandbox Code Lab
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Examine system logic, runtime variables, and routing configurations inside built-in mock workspaces.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="bg-[#0b0c13] rounded-xl border border-white/10 p-5 select-none hover:border-emerald-500/40 hover:scale-[1.01] transition-all duration-300 shadow-md">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 shadow-lg">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-orbitron font-bold text-white text-sm mb-1 uppercase tracking-wide">
                    Skill Calibration
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Cross-examine and audit resume files against live 2026 market demands with precision scoring systems.
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="bg-[#0b0c13] rounded-xl border border-white/10 p-5 select-none hover:border-cyan-500/40 hover:scale-[1.01] transition-all duration-300 shadow-md">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 shadow-lg">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-orbitron font-bold text-white text-sm mb-1 uppercase tracking-wide">
                    Elite Mentorship
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Bridge experienced laid-off mentors with students looking to enter high-demand cloud sectors securely.
                  </p>
                </div>

              </div>
            </section>

            {/* ADDITIONAL HIGH-FIDELITY ABOUT SECTION */}
            <section id="about" className="relative max-w-7xl mx-auto px-6 py-20 border-t border-white/10 bg-[#0b0c13]/30">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Text Content */}
                <div className="select-none font-sans">
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                    Architectural Integrity
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-6 uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                    The CareerAI Vision
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 font-sans">
                    CareerAI was conceived to resolve structural mismatch problems in modern tech recruitment pipelines. By mapping precise trajectory layers for students, shifters, and experienced professionals, we eliminate curriculum clutter.
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
                    Leveraging advanced career indices, our model calibrates individual master tech tags to current demand vectors. The result is zero waste, fast-tracked placements, and transparent technical capabilities maps.
                  </p>
                  
                  {/* Miniature dashboard elements in marketing copy for premium feel */}
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                    <div>
                      <span className="text-2xl font-black text-white uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>2026</span>
                      <p className="text-[10px] font-sans font-bold tracking-wider text-slate-500 uppercase mt-1">Calibrated demands sync</p>
                    </div>
                    <div>
                      <span className="text-2xl font-black text-white uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>100%</span>
                      <p className="text-[10px] font-sans font-bold tracking-wider text-slate-500 uppercase mt-1">Self-contained data storage</p>
                    </div>
                  </div>
                </div>

                {/* Beautiful Mock Visual Frame block representing high tech console */}
                <div className="relative bg-[#0b0c13] border border-white/10 rounded-2xl p-6 sm:p-8 shrink-0 overflow-hidden select-none shadow-2xl">
                  <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-l from-indigo-500 to-transparent" />
                  
                  {/* Mock terminal header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 text-[10px] font-mono text-slate-500">
                    <span className="flex items-center gap-1.5 font-bold uppercase text-indigo-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                      Live Thread: system-ingest
                    </span>
                    <span>MD_v4.5</span>
                  </div>

                  {/* Mock system lines */}
                  <div className="space-y-3 font-mono text-xs text-slate-400 select-all selection:bg-indigo-500/30 selection:text-white">
                    <p className="text-[11px]"><span className="text-purple-400 font-medium font-sans">SYS:</span> Loading CareerAI specialized database node...</p>
                    <p className="text-[11px]"><span className="text-purple-400 font-medium font-sans">SYS:</span> Compiling React elements (Vite v6 / Tailwind CSS v4)...</p>
                    <p className="text-[11px]"><span className="text-indigo-400 font-medium font-sans">SUCCESS:</span> System ready for secure onboarding ingestion on port 3000.</p>
                    
                    {/* Visual schematic panel */}
                    <div className="border border-white/10 rounded-lg p-3 bg-white/[0.01]">
                      <div className="flex justify-between items-center text-[10px] mb-2 font-sans font-bold tracking-wider">
                        <span className="text-white">PIPELINE METRIC</span>
                        <span className="text-indigo-400">OPTIMIZED</span>
                      </div>
                      <div className="flex justify-between items-end gap-1.5 h-12 pt-2">
                        <div className="bg-indigo-500/10 hover:bg-indigo-500/30 w-full h-1/3 rounded-sm transition-colors" />
                        <div className="bg-indigo-500/20 hover:bg-indigo-500/40 w-full h-1/2 rounded-sm transition-colors" />
                        <div className="bg-indigo-500/35 hover:bg-indigo-500/50 w-full h-3/4 rounded-sm transition-colors animate-pulse" />
                        <div className="bg-cyan-500/50 hover:bg-cyan-500/70 w-full h-full rounded-sm transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* PREMIUM FOOTER */}
            <footer className="border-t border-white/10 py-12 px-6 text-center text-xs text-slate-500 select-none">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
                <span className="font-sans text-slate-400 tracking-wider">
                  © 2026 CAREERAI PROTO INTELLIGENCE NET. ALL CHIPS ALIGNED.
                </span>
                <span className="font-sans uppercase tracking-widest text-[#a855f7] text-[10px] bg-purple-500/5 px-2.5 py-1 rounded-md border border-purple-500/10">
                  Prototype Console Stable
                </span>
              </div>
            </footer>
          </div>
        ) : currentView === 'fresher_dashboard' ? (
          <FresherDashboard 
            onboardingData={getDynamicOnboardingData()} 
            onReset={handleLogout} 
            globalTickets={globalTickets}
            setGlobalTickets={setGlobalTickets}
          />
        ) : currentView === 'laidoff_dashboard' ? (
          <LaidOffDashboard 
            onboardingData={getDynamicOnboardingData()} 
            onReset={handleLogout} 
            globalTickets={globalTickets}
            setGlobalTickets={setGlobalTickets}
          />
        ) : currentView === 'alternative_dashboard' ? (
          <div className="max-w-4xl mx-auto my-32 p-12 text-center bg-[#0b0c13]/75 backdrop-blur-lg border border-purple-500/20 rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.15)] flex flex-col items-center justify-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/30 text-purple-400 animate-pulse">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="text-white p-8 text-xl font-orbitron font-bold tracking-widest uppercase">
              Awaiting Alternate Node Configuration...
            </div>
            <button 
              onClick={resetToHome}
              className="px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-widest text-[#a855f7] bg-purple-500/5 hover:bg-purple-500/15 border border-purple-500/30 hover:border-purple-500/50 rounded-xl cursor-pointer transition-all shadow-[0_0_15px_rgba(168,85,247,0.05)]"
            >
              Return to Control Panel
            </button>
          </div>
        ) : currentView === 'career_shifter_dashboard' || currentView === 'terminal_pivot_matrix' ? (
          <CareerShifterDashboard 
            onReset={handleLogout} 
            onboardingData={getDynamicOnboardingData()}
          />
        ) : (
          /* SUCCESS DASHBOARD SHOWING THE ONBOARDING PARAMETERS */
          <SuccessDashboard 
            onboardingData={getDynamicOnboardingData()} 
            onReset={resetToHome} 
          />
        )}
      </main>

      {/* IT FIELDS EXPLORE LIBRARY MODAL */}
      <ExploreFieldsModal 
        isOpen={showExploreModal} 
        onClose={() => setShowExploreModal(false)}
        onSelectRole={(roleName) => {
          setShowExploreModal(false);
          // Auto-initiate onboarding with that prefilled target job category
          triggerOnboardingWithCategory('fresher'); 
        }}
      />

      {/* THREE-TIER LOGIN & ONBOARDING SYSTEM */}
      <OnboardingModal 
        isOpen={showOnboarding}
        onClose={() => setShowOnboarding(false)}
        onSubmit={handleOnboardingSubmit}
        initialCategory={selectedInitialCategory}
      />

    </div>
  );
}
