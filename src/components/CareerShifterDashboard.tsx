import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Sliders, 
  Database,
  Search,
  FileCode,
  Activity,
  ShieldCheck,
  CheckSquare,
  Layers,
  Settings,
  Play,
  ChevronRight,
  Plus,
  RotateCw,
  Building2,
  UserCheck,
  Coins,
  Clock,
  ExternalLink,
  ChevronDown,
  AlertTriangle,
  X,
  FileText,
  Check,
  LogOut,
  Zap,
  BookOpen,
  Award,
  Briefcase,
  ArrowRight,
  GraduationCap,
  Info,
  Github,
  Linkedin,
  Sparkles,
  Link2,
  CheckCircle2,
  Lightbulb
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FullOnboardingData } from '../types';
import UnifiedPortfolio from './UnifiedPortfolio';
import { trackPortfolioEvent, getCustomPortfolioData, saveCustomPortfolioData } from '../utils/portfolioTracker';
import { supabase } from '../App';

interface CareerShifterDashboardProps {
  onReset?: () => void;
  onboardingData?: FullOnboardingData;
}

// Interfaces
interface ShifterPortfolio {
  fullName: string;
  prevIndustry: string;
  targetRole: string;
  githubUrl: string;
  linkedinUrl: string;
  photoUrl: string;
  projects: Array<{
    name: string;
    description: string;
    techStack: string;
  }>;
}

interface MilestoneType {
  idx: number;
  id: string;
  title: string;
  shortDesc: string;
  courseTitle: string;
  courseUrl: string;
  videoTitle1: string;
  videoUrl1: string;
  videoTitle2: string;
  videoUrl2: string;
  quizQuestions: Array<{
    question: string;
    options: string[];
    correctIndex: number;
  }>;
}

export default function CareerShifterDashboard({ onReset, onboardingData }: CareerShifterDashboardProps) {
  // Session resolution
  const userEmail = onboardingData?.auth?.usernameOrEmail || localStorage.getItem('activeUserSession') || 'guest.shifter@careerai.net';
  
  // Track state: 'fullstack' (Full-Stack Software Engineering) or 'datascience' (Data Science & Analytics)
  const [activeTrack, setActiveTrack] = useState<'fullstack' | 'datascience'>('fullstack');

  // Track sub-tab: 'hub' (Transition Command Hub) or 'portfolio' (Executive Portfolio Protocol)
  const [activeSubTab, setActiveSubTab] = useState<'hub' | 'portfolio'>('hub');

  // Load custom structured portfolio data from Firestore
  const [portfolio, setPortfolio] = useState<ShifterPortfolio | null>(null);

  // Form Inputs for Portfolio
  const [formName, setFormName] = useState('');
  const [formIndustry, setFormIndustry] = useState('Mechanical Engineering');
  const [formTargetRole, setFormTargetRole] = useState('Full-Stack Developer');
  const [formGithub, setFormGithub] = useState('');
  const [formLinkedin, setFormLinkedin] = useState('');
  const [formPhoto, setFormPhoto] = useState('');
  const [formProj1Name, setFormProj1Name] = useState('');
  const [formProj1Desc, setFormProj1Desc] = useState('');
  const [formProj1Tech, setFormProj1Tech] = useState('');
  const [formProj2Name, setFormProj2Name] = useState('');
  const [formProj2Desc, setFormProj2Desc] = useState('');
  const [formProj2Tech, setFormProj2Tech] = useState('');

  // Active matrix selection category for transferable skills
  const [selectedMatrixCat, setSelectedMatrixCat] = useState<'mechanical' | 'sales' | 'finance' | 'legal' | 'design'>('mechanical');

  // Triggering the skill verification modal
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneType | null>(null);

  // Modular inputs inside the Skill Verification Portal
  const [proofUrl, setProofUrl] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [verificationError, setVerificationError] = useState('');
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  // Force re-renders for verified keys
  const [verifiedMap, setVerifiedMap] = useState<Record<string, boolean>>({});

  // Core roadmaps mapping
  const fullstackRoadmap: MilestoneType[] = [
    {
      idx: 1,
      id: "fs-m1",
      title: "Foundational System Entry",
      shortDesc: "Mastering HTML5 semantic grids, responsive CSS layouts, and modern ECMAScript specifications to handle dynamic browser states safely.",
      courseTitle: "freeCodeCamp Foundational Core",
      courseUrl: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
      videoTitle1: "freeCodeCamp.org",
      videoUrl1: "https://www.youtube.com/@freecodecamp",
      videoTitle2: "SuperSimpleDev",
      videoUrl2: "https://www.youtube.com/@SuperSimpleDev",
      quizQuestions: [
        {
          question: "Which git command shifts the workspace context to a new branch?",
          options: ["git push origin", "git checkout -b", "git init workspace"],
          correctIndex: 1
        },
        {
          question: "What is the primary function of semantic HTML tags like <main> or <article>?",
          options: [
            "To force page-wide font adjustments",
            "To provide clear diagnostic hierarchy and assist browser accessibility/SEO tools",
            "To isolate global CSS custom variables"
          ],
          correctIndex: 1
        }
      ]
    },
    {
      idx: 2,
      id: "fs-m2",
      title: "Core Specialization Logic",
      shortDesc: "Writing modular browser engines, asynchronous event hooks, memory cycles, and centralized server-side logic in modular state machines.",
      courseTitle: "Scrimba Interactive Bootcamps",
      courseUrl: "https://scrimba.com/all-courses/",
      videoTitle1: "The Net Ninja",
      videoUrl1: "https://www.youtube.com/@TheNetNinja",
      videoTitle2: "Traversy Media",
      videoUrl2: "https://www.youtube.com/@TraversyMedia",
      quizQuestions: [
        {
          question: "What does the Virtual DOM do in modern React architecture?",
          options: [
            "Directly queries SQL backend relational databases",
            "Computes UI component diffs in memory to avoid costly layout thrashing on the real DOM",
            "Secures client-side third-party API headers"
          ],
          correctIndex: 1
        },
        {
          question: "Which React state hook stabilizes a function reference across component transitions?",
          options: ["useEffect", "useCallback", "useRef"],
          correctIndex: 1
        }
      ]
    },
    {
      idx: 3,
      id: "fs-m3",
      title: "Crossover Capstone Deployment",
      shortDesc: "Assembling custom client-server architectures, orchestrating WebSockets, and managing server security parameters via production-ready runtimes.",
      courseTitle: "MDN Web Architecture Guide Specs",
      courseUrl: "https://developer.mozilla.org/en-US/docs/Learn",
      videoTitle1: "JavaScript Mastery",
      videoUrl1: "https://www.youtube.com/@javascriptmastery",
      videoTitle2: "Web Dev Simplified",
      videoUrl2: "https://www.youtube.com/@WebDevSimplified",
      quizQuestions: [
        {
          question: "What does CORS stand for in official web routing specifications?",
          options: ["Cross-Origin Resource Sharing", "Core Objective Routing System", "Centralized Object Rendering Structure"],
          correctIndex: 0
        },
        {
          question: "Which response header is ideally leveraged to secure critical backend session tokens?",
          options: [
            "Set-Cookie with Secure, HttpOnly, and SameSite flags",
            "Authorization: Bearer token",
            "Content-Type: application/javascript"
          ],
          correctIndex: 0
        }
      ]
    }
  ];

  const datascienceRoadmap: MilestoneType[] = [
    {
      idx: 1,
      id: "ds-m1",
      title: "Python Fundamentals & Data Collection",
      shortDesc: "Utilizing modern Python interpreter paradigms, file handles, list comprehensions, and data-gathering scraper templates safely.",
      courseTitle: "Official Python Tutorial Specs",
      courseUrl: "https://docs.python.org/3/tutorial/",
      videoTitle1: "Programming with Mosh",
      videoUrl1: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
      videoTitle2: "freeCodeCamp Python Master",
      videoUrl2: "https://www.youtube.com/@freecodecamp",
      quizQuestions: [
        {
          question: "Which native data types are mutable inside standard Python?",
          options: ["List", "Tuple", "String"],
          correctIndex: 0
        },
        {
          question: "What is the primary architectural advantage of the 'with open()' statement in file processing?",
          options: [
            "Compiles Python code on-the-fly to binary bytecode",
            "Ensures system resources/files are automatically and safely closed even if errors trigger",
            "Launches a multi-threaded system socket server"
          ],
          correctIndex: 1
        }
      ]
    },
    {
      idx: 2,
      id: "ds-m2",
      title: "SQL Foundations & Relational Engines",
      shortDesc: "Structuring optimized SQL databases. Normalizing relationships, creating indices, and writing performant analytical queries.",
      courseTitle: "Official PostgreSQL Documentation Reference",
      courseUrl: "https://www.postgresql.org/docs/",
      videoTitle1: "Kudvenkat SQL Series",
      videoUrl1: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
      videoTitle2: "Alex The Analyst SQL Core",
      videoUrl2: "https://www.youtube.com/@AlexTheAnalyst",
      quizQuestions: [
        {
          question: "Which database structure index avoids highly sluggish full-table scans in relational processing?",
          options: ["B-Tree Relational Index", "INNER JOIN index", "Database Replication Lag Index"],
          correctIndex: 0
        },
        {
          question: "Which SQL clause is strictly utilized to filter out-grouped aggregate datasets?",
          options: ["HAVING", "WHERE", "GROUP BY"],
          correctIndex: 0
        }
      ]
    },
    {
      idx: 3,
      id: "ds-m3",
      title: "Production Data Pipelines & Visualization Core",
      shortDesc: "Engineering robust ETL processes with Pandas, handling null spaces, and outputting actionable data diagrams with D3/Recharts elements.",
      courseTitle: "Pandas Production Analysis Core Guidelines",
      courseUrl: "https://pandas.pydata.org/docs/",
      videoTitle1: "Corey Schafer Pandas Complete Series",
      videoUrl1: "https://www.youtube.com/@CoreyMSchafer",
      videoTitle2: "freeCodeCamp Data Prep Labs",
      videoUrl2: "https://www.youtube.com/@freecodecamp",
      quizQuestions: [
        {
          question: "Which Pandas method is utilized to instantly drop dataframe rows containing missing or null values?",
          options: [".dropna()", ".drop_nulls()", ".remove_nan_rows()"],
          correctIndex: 0
        },
        {
          question: "What is the direct definition of a data pipeline ETL architecture?",
          options: ["Encrypt, Transform, Load", "Extract, Transform, Load", "Estimate, Track, Leverage"],
          correctIndex: 1
        }
      ]
    }
  ];

  // Dynamically generate adaptive milestone matrix to perfectly match the Target Domain choice!
  const targetDomainName = onboardingData?.shifterData?.targetDomain || (activeTrack === 'datascience' ? 'Data Science & Analytics' : 'Full-Stack Software Engineering');

  const activeMilestones: MilestoneType[] = [
    {
      idx: 1,
      id: "shifter-m1",
      title: `Foundations of ${targetDomainName}`,
      shortDesc: `Acquire terminal scripting, initial syntax protocols, and native environment components needed for a professional entry-level ${targetDomainName}.`,
      courseTitle: `Foundational Training Core for ${targetDomainName}`,
      courseUrl: "https://www.freecodecamp.org/learn",
      videoTitle1: "Developer Foundations Tutorial",
      videoUrl1: "https://www.youtube.com/@freecodecamp",
      videoTitle2: "Tooling & Environment Setup Guide",
      videoUrl2: "https://www.youtube.com/@SuperSimpleDev",
      quizQuestions: [
        {
          question: `Which command/protocol represents the absolute best practice when initializing a local workspace for ${targetDomainName}?`,
          options: ["Instantiate clean git version management", "Manually download standalone zip templates", "Run deep production servers from raw production folders"],
          correctIndex: 0
        },
        {
          question: `What is the crucial performance objective when executing high-fidelity architectures within ${targetDomainName}?`,
          options: ["Separation of concerns and solid modular testing of system layers", "Storing all server keys directly inside public frontend scripts", "Running processes indefinitely without monitoring or logs"],
          correctIndex: 0
        }
      ]
    },
    {
      idx: 2,
      id: "shifter-m2",
      title: `${targetDomainName} Core Specialization`,
      shortDesc: `Implementing automated core components, modular script structures, data pipelines, and optimized logical pipelines expected of a qualified ${targetDomainName}.`,
      courseTitle: `Advanced ${targetDomainName} Integration Drill`,
      courseUrl: "https://scrimba.com/all-courses",
      videoTitle1: "Core System Patterns Explained",
      videoUrl1: "https://www.youtube.com/@TheNetNinja",
      videoTitle2: "Specialized Security Best Practices",
      videoUrl2: "https://www.youtube.com/@TraversyMedia",
      quizQuestions: [
        {
          question: `When writing system routines for ${targetDomainName}, what is the primary purpose of robust type safety?`,
          options: ["To prevent compilation and logical runtime anomalies before systems go live", "To increase the final file sizes of static client bundles", "To obfuscate source code tracking inside terminal pipelines"],
          correctIndex: 0
        },
        {
          question: `Which methodology ensures stable, high-availability deployments for ${targetDomainName} modules?`,
          options: ["Rigorous units and integration automated tests combined with state separation", "Ignoring compilation alerts as minor visual details", "Uploading manual local updates directly to public networks in cold-state hours"],
          correctIndex: 0
        }
      ]
    },
    {
      idx: 3,
      id: "shifter-m3",
      title: `Crossover Capstone and System Assembly`,
      shortDesc: `Assembling custom client-server interfaces, cloud monitoring systems, security credentials, and container environments satisfying modern ${targetDomainName} compliance.`,
      courseTitle: `MDN Production Architecture Guidelines`,
      courseUrl: "https://developer.mozilla.org",
      videoTitle1: "Ultimate Capstone Design & Walkthrough",
      videoUrl1: "https://www.youtube.com/@javascriptmastery",
      videoTitle2: "Production Optimization and Edge Tuning",
      videoUrl2: "https://www.youtube.com/@WebDevSimplified",
      quizQuestions: [
        {
          question: `What is the primary architectural boundary when deploying a final capstone for ${targetDomainName}?`,
          options: ["Securing all critical backend assets and keeping API secret keys off the client browser", "Allowing any public resource cross-sharing on insecure connections", "Disabling basic security guidelines to keep dev channels active"],
          correctIndex: 0
        },
        {
          question: `Which configuration is recommended to guarantee secure OAuth and user token sessions?`,
          options: ["Using HTTP-only, secure, same-site cookies for safe token transmission", "Storing plain security keys in global state containers", "Passing raw database password keys inside query parameters"],
          correctIndex: 0
        }
      ]
    }
  ];

  // Load full shifter profile, active track, verified milestones and portfolio from Firestore on mount/email change
  useEffect(() => {
    if (!userEmail) return;

    let active = true;

    async function loadShifterData() {
      try {
        const { data: userData } = await supabase
          .from('users')
          .select('*')
          .eq('email', userEmail)
          .single();
        if (!active) return;

        if (userData) {
          
          // 1. Initial Track Switch Setup
          if (userData.shifterActiveTrack) {
            setActiveTrack(userData.shifterActiveTrack);
          } else {
            const savedAct = localStorage.getItem(`shifter_active_track_${userEmail}`);
            if (savedAct === 'datascience' || savedAct === 'fullstack') {
              setActiveTrack(savedAct);
            }
          }

          // 2. Initial Portfolio Setup
          if (userData.shifterPortfolioData) {
            const shifPort = userData.shifterPortfolioData as ShifterPortfolio;
            setPortfolio(shifPort);
            setFormName(shifPort.fullName);
            setFormIndustry(shifPort.prevIndustry);
            setFormTargetRole(shifPort.targetRole);
            setFormGithub(shifPort.githubUrl);
            setFormLinkedin(shifPort.linkedinUrl);
            setFormPhoto(shifPort.photoUrl || '');
            if (shifPort.projects && shifPort.projects[0]) {
              setFormProj1Name(shifPort.projects[0].name);
              setFormProj1Desc(shifPort.projects[0].description);
              setFormProj1Tech(shifPort.projects[0].techStack);
            }
            if (shifPort.projects && shifPort.projects[1]) {
              setFormProj2Name(shifPort.projects[1].name);
              setFormProj2Desc(shifPort.projects[1].description);
              setFormProj2Tech(shifPort.projects[1].techStack);
            }
          } else {
            // Fallback to older localStorage
            const savedPort = localStorage.getItem(`shifter_portfolio_data_${userEmail}`);
            if (savedPort) {
              try {
                const parsed = JSON.parse(savedPort);
                setPortfolio(parsed);
                setFormName(parsed.fullName);
                setFormIndustry(parsed.prevIndustry);
                setFormTargetRole(parsed.targetRole);
                setFormGithub(parsed.githubUrl);
                setFormLinkedin(parsed.linkedinUrl);
                setFormPhoto(parsed.photoUrl || '');
                if (parsed.projects && parsed.projects[0]) {
                  setFormProj1Name(parsed.projects[0].name);
                  setFormProj1Desc(parsed.projects[0].description);
                  setFormProj1Tech(parsed.projects[0].techStack);
                }
                if (parsed.projects && parsed.projects[1]) {
                  setFormProj2Name(parsed.projects[1].name);
                  setFormProj2Desc(parsed.projects[1].description);
                  setFormProj2Tech(parsed.projects[1].techStack);
                }
                await saveCustomPortfolioData(userEmail, 'shifter', parsed);
              } catch (e) {}
            }
          }

          // 3. Milestone Verified Maps
          const updatedMilestones: Record<string, boolean> = {};
          const fbMilestones = userData.shifterMilestones || {};
          activeMilestones.forEach(m => {
            const hasVerifyVal = fbMilestones[`${activeTrack}_${m.id}`];
            if (hasVerifyVal !== undefined) {
              updatedMilestones[m.id] = hasVerifyVal === true;
            } else {
              // LocalStorage fallback check
              const isLocalVer = localStorage.getItem(`shifter_milestone_verified_${userEmail}_${activeTrack}_${m.id}`) === 'true';
              updatedMilestones[m.id] = isLocalVer;
            }
          });
          setVerifiedMap(updatedMilestones);
        }
      } catch (err) {
        console.error("Failed to load shifter parameters from Firestore:", err);
      }
    }

    loadShifterData();

    return () => {
      active = false;
    };
  }, [userEmail, activeTrack]);

  // Handle track switches with Supabase sync
  const handleTrackChange = async (track: 'fullstack' | 'datascience') => {
    setActiveTrack(track);
    try {
      await supabase
        .from('users')
        .update({ shifterActiveTrack: track })
        .eq('email', userEmail);
    } catch (e) {
      console.error("Error setting shifterActiveTrack in Supabase:", e);
    }
  };

  // Onboarding Form submission in Firestore
  const handlePortfolioSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formGithub.trim() || !formLinkedin.trim()) {
      alert("Verification Failed: Please input your Name, GitHub link, and LinkedIn profile to construct your secure identity node.");
      return;
    }

    const payload: ShifterPortfolio = {
      fullName: formName,
      prevIndustry: formIndustry,
      targetRole: formTargetRole,
      githubUrl: formGithub,
      linkedinUrl: formLinkedin,
      photoUrl: formPhoto || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
      projects: [
        {
          name: formProj1Name || "Transition Proof Crossover Project",
          description: formProj1Desc || "A complete full-stack web utility linking non-tech data workflows with a performant dashboard interface.",
          techStack: formProj1Tech || "React, Node.js, Express"
        },
        {
          name: formProj2Name || "Automation Scripting Pipeline Node",
          description: formProj2Desc || "An offline batch automation solution optimizing query models and cleaning legacy industry registers.",
          techStack: formProj2Tech || "Python, SQL, GitHub Actions"
        }
      ]
    };

    try {
      await saveCustomPortfolioData(userEmail, 'shifter', payload);
      setPortfolio(payload);
    } catch (err) {
      console.error("Failed to save shifter portfolio back to Firestore:", err);
    }
  };

  // Reset Portfolio back to mode A in Firestore
  const handleRefactorPortfolio = async () => {
    if (portfolio) {
      setFormName(portfolio.fullName);
      setFormIndustry(portfolio.prevIndustry);
      setFormTargetRole(portfolio.targetRole);
      setFormGithub(portfolio.githubUrl);
      setFormLinkedin(portfolio.linkedinUrl);
      setFormPhoto(portfolio.photoUrl);
      if (portfolio.projects[0]) {
        setFormProj1Name(portfolio.projects[0].name);
        setFormProj1Desc(portfolio.projects[0].description);
        setFormProj1Tech(portfolio.projects[0].techStack);
      }
      if (portfolio.projects[1]) {
        setFormProj2Name(portfolio.projects[1].name);
        setFormProj2Desc(portfolio.projects[1].description);
        setFormProj2Tech(portfolio.projects[1].techStack);
      }
    }
    try {
      await supabase
        .from('users')
        .update({ shifterPortfolioData: null })
        .eq('email', userEmail);
      setPortfolio(null);
    } catch (err) {
      console.error("Error clearing shifter portfolio in Supabase:", err);
    }
  };

  // Form URL checking helper block
  const isValidProofUrl = (url: string) => {
    try {
      const lower = url.trim().toLowerCase();
      // Validate that it contains github.com/* or is a standard valid web http/https URL
      return lower.includes('github.com/') || lower.startsWith('https://') || lower.startsWith('http://');
    } catch (_) {
      return false;
    }
  };

  // Handle triggered milestone click loading proof url from Firestore
  const handleMilestoneClick = async (milestone: MilestoneType) => {
    setSelectedMilestone(milestone);
    setProofUrl('');
    setQuizAnswers({});
    setVerificationError('');
    setVerificationSuccess(false);

    try {
      const { data: snapData } = await supabase
        .from('users')
        .select('*')
        .eq('email', userEmail)
        .single();
      if (snapData) {
        const fbProofUrls = snapData.shifterProofUrls || {};
        const remoteProof = fbProofUrls[`${activeTrack}_${milestone.id}`] || '';
        setProofUrl(remoteProof);
      }
    } catch (e) {
      console.error("Error retrieving milestone proof URL from Supabase:", e);
    }
  };

  // Handle Verification submit action (Stage 1 project proof URL + Stage 2 technical quiz validations)
  const handleVerifySubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMilestone) return;

    // 1. PROJECT PROOF STRING VALIDATION Check
    if (!proofUrl.trim()) {
      setVerificationError("STAGE 1 ERROR: Project Proof URL string cannot be empty. Submit an active code repository.");
      return;
    }

    if (!isValidProofUrl(proofUrl)) {
      setVerificationError("STAGE 1 ERROR: Proof URL structure mismatch. Must represent standard web layout format or valid 'github.com/*' repository coordinate.");
      return;
    }

    // 2. STAGE TWO MULTI-CHOICE FLASH QUIZ Check
    let allCorrect = true;
    const questions = selectedMilestone.quizQuestions;

    for (let i = 0; i < questions.length; i++) {
      const chosen = quizAnswers[i];
      if (chosen === undefined) {
        setVerificationError(`STAGE 2 ERROR: Please answer Flash Quiz Question 0${i + 1} to complete the gate process.`);
        return;
      }
      if (chosen !== questions[i].correctIndex) {
        allCorrect = false;
      }
    }

    if (!allCorrect) {
      setVerificationError("CRITICAL SYSTEM MISMATCH: Micro-assessment answer vectors are incorrect. Re-read instructions and optimize your logic.");
      return;
    }

    // Success resolving
    setVerificationError('');
    setVerificationSuccess(true);

    // Save proof and verified states to Supabase
    try {
      const { data: existingData } = await supabase
        .from('users')
        .select('*')
        .eq('email', userEmail)
        .single();
      const currentMilestones = existingData?.shifterMilestones || {};
      const currentProofUrls = existingData?.shifterProofUrls || {};

      await supabase
        .from('users')
        .update({
          shifterMilestones: {
            ...currentMilestones,
            [`${activeTrack}_${selectedMilestone.id}`]: true
          },
          shifterProofUrls: {
            ...currentProofUrls,
            [`${activeTrack}_${selectedMilestone.id}`]: proofUrl
          }
        })
        .eq('email', userEmail);
    } catch (err) {
      console.error("Error writing active verified milestone to Supabase:", err);
    }

    // Sync to live portfolio automatically under milestones completed credentials!
    trackPortfolioEvent(
      userEmail,
      'milestone',
      `Verified Milestone: ${selectedMilestone.title}`,
      `Completed proof validation quiz & uploaded code repository under ${targetDomainName} tracks`
    );

    // Refresh layout verified map
    setVerifiedMap(prev => ({ ...prev, [selectedMilestone.id]: true }));

    // Small delay to let beautiful overlay render then close
    setTimeout(() => {
      setSelectedMilestone(null);
    }, 1200);
  };

  // Release verified milestone back to pending in Supabase
  const handleReleaseMilestone = async (mId: string) => {
    try {
      const { data: existingData } = await supabase
        .from('users')
        .select('*')
        .eq('email', userEmail)
        .single();
      const currentMilestones = existingData?.shifterMilestones || {};
      const currentProofUrls = existingData?.shifterProofUrls || {};

      await supabase
        .from('users')
        .update({
          shifterMilestones: {
            ...currentMilestones,
            [`${activeTrack}_${mId}`]: false
          },
          shifterProofUrls: {
            ...currentProofUrls,
            [`${activeTrack}_${mId}`]: ""
          }
        })
        .eq('email', userEmail);
      setVerifiedMap(prev => ({ ...prev, [mId]: false }));
      setSelectedMilestone(null);
    } catch (err) {
      console.error("Error releasing verified milestone in Supabase:", err);
    }
  };

  // Dynamic progress calculations
  const verifiedCount = activeMilestones.reduce((acc, current) => {
    return acc + (verifiedMap[current.id] ? 1 : 0);
  }, 0);

  const percentageAchieved = Math.round((verifiedCount / 3) * 100);
  const remainingMilestones = 3 - verifiedCount;

  // Transferable skills data matching core matrix tabs
  const matrixData = {
    mechanical: {
      title: "Mechanical & Industrial Design",
      desc: "Precision engineering drafting, blueprint CAD layout logic, thermodynamic bounds, and physical assembly protocols.",
      skills: [
        { source: "Mechanical CAD Blueprints", dest: "System Architecture Design", rationale: "Translating complex physical spatial assemblies into structural blueprints is directly analogous to software system architectural diagrams." },
        { source: "Testing & Assembly Tolerances", dest: "Software Quality Assurance & Unit Testing", rationale: "Defining precise physical margins and checking tolerance bounds aligns perfectly with defining software test cases and verifying output integrity." }
      ]
    },
    sales: {
      title: "Corporate Sales & Account Acquisition",
      desc: "Strategic conversion tunnels, requirements elicitation, client metrics tracking, and product market positioning.",
      skills: [
        { source: "Client Relationship Management", dest: "Agile Product Management & Scoping", rationale: "Managing diverse client expectations and distilling feedback into key criteria maps directly to sprint scoping and stakeholder alignment." },
        { source: "Sales Data & Pipeline Forecasting", dest: "Python Data Analysis Foundations", rationale: "Tracing performance conversion curves and building future volume models translates directly into descriptive data loading and analysis in Python." }
      ]
    },
    finance: {
      title: "Financial Auditing, Analysis & Valuation",
      desc: "Double-entry transaction balances, risk forecasting models, compliance sheets, and ledger validation sheets.",
      skills: [
        { source: "Double-Entry Transaction Balance Verification", dest: "High-Integrity Relational DB Schema design & ACID Transactions", rationale: "Perfect mapping from financial reconciliation to database transaction execution where failure on any sector rolls back state." },
        { source: "Predictive Valuation Formulas", dest: "Functional Algorithmic Design & Analytics Automation Scripts", rationale: "Turning analytical spreadsheets into pure mathematical scripts written in Python or modular backend services." },
        { source: "Regulatory Financial Auditing Policies", dest: "Data Protection Compliance, PII Hashing & Cybersecurity Audits", rationale: "Rigorous compliance auditing maps directly to security governance, encryption criteria, and role-based access gates." },
        { source: "Spreadsheet Ledger Modeling", dest: "State Management Store Architectures & DataFrame Processing", rationale: "Structuring matrix relations is structurally identical to data processing using Python Pandas or in-memory React state engines." }
      ]
    },
    legal: {
      title: "Legal Advice & Regulatory Compliance",
      desc: "Strict precedent evaluations, modular clause definitions, rigorous contract parsing, and evidence compilation.",
      skills: [
        { source: "Strict Precedent & Case Law Lookup", dest: "Legacy Code Inspection & Library Dependency Analysis", rationale: "Searching historic boundaries to predict edge cases is identical to refactoring APIs while matching strict dependencies." },
        { source: "Modular Contract Clause Framing", dest: "Encapsulated API Design & TypeScript Protocol Definitions", rationale: "Drafting bulletproof definitions to ensure zero leakage is identical to generating typed interfaces and strictly gated API calls." },
        { source: "Systematic Evidence Compilations", dest: "Automated Unit Testing & QA Verification Coverage Suits", rationale: "Iteratively proving a thesis using structured factual assertions mirrors writing unit tests that prove functional coverage." },
        { source: "Complex Legal Context Parsing", dest: "Syntax Analysis, Regular Expression Specs & AST Tokenizers", rationale: "Extracting critical parameters from dense prose translates to creating complex parser models and system filters." }
      ]
    },
    design: {
      title: "Fine Arts, Layouts & Graphic Execution",
      desc: "Visual contrast composition, typography rhythms, spatial balance layouts, and aesthetic color palettes.",
      skills: [
        { source: "Spatial Balance & Design Grids", dest: "High-Performance Frontend CSS & Fluid Responsive Layouts", rationale: "Translating static compositions into interactive, responsive multi-grid designs utilizing Tailwind structures." },
        { source: "Visual Contrast Composition", dest: "Accessibility Contrast Compliance & UI Color Hierarchies", rationale: "Applying contrast calculations to provide comfortable visual balance and ensure strict WCAG accessibility ratings." },
        { source: "Graphic Execution Iteration", dest: "Component Modularization & Prototyping Workflows", rationale: "Deconstructing large visual files into reusable, highly optimized atomic components and layout fragments." },
        { source: "Emotional Color Palettes", dest: "Branding Systems & Immersive Aesthetic Interface Execution", rationale: "Aligning typography pairs, shadows, and spacing parameters to curate a specific emotional layout theme." }
      ]
    }
  };

  // Apprentice roles feed welcoming non-traditional background profiles
  const apprenticeRoles = [
    {
      id: "app-01",
      company: "GitHub Octernships",
      location: "Remote / Bengaluru Node",
      role: "Apprentice Systems Engineer",
      desc: "Open-source contribution program designed for self-taught developers, career switchers, and practical builders.",
      applyUrl: "https://github.com/education/Octernships",
      actionText: "Apply for Role",
      badgeColor: "border-purple-500/30 text-purple-400 bg-purple-500/[0.05]"
    },
    {
      id: "app-02",
      company: "Accenture India Labs",
      location: "Bengaluru, India Office",
      role: "Associate Cloud Developer",
      desc: "Entry-level cloud architecture implementation track welcoming diverse educational and engineering backgrounds.",
      applyUrl: "https://www.accenture.com/in-en/careers",
      actionText: "Apply for Role",
      badgeColor: "border-emerald-500/30 text-emerald-400 bg-emerald-500/[0.05]"
    },
    {
      id: "app-03",
      company: "Razorpay Engineering",
      location: "Mumbai Workspace Node",
      role: "Full-Stack Development Apprentice",
      desc: "Structured software development cohort matching self-taught developers directly to live product squads.",
      applyUrl: "https://razorpay.com/jobs/",
      actionText: "Apply for Role",
      badgeColor: "border-pink-500/30 text-pink-400 bg-pink-500/[0.05]"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100 font-mono text-xs selection:bg-purple-500/30 selection:text-white py-10 px-4 sm:px-6 relative flex flex-col justify-between">
      
      {/* 1. BRAND TERMINAL HEADER WITH COCKPIT LOGOUT NODE */}
      <div className="w-full max-w-7xl mx-auto border border-purple-500/20 bg-[#0a0a0f]/80 backdrop-blur-md p-4 flex flex-wrap items-center justify-between mb-8 rounded-xl gap-4 relative overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.05)]">
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
        
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-purple-400 animate-pulse" />
          <div className="text-left">
            <span className="font-extrabold tracking-widest text-white block text-sm uppercase font-orbitron">
              CAREER SHIFTER TRANSITION COMMAND CORE
            </span>
            <span className="text-[9px] text-[#a855f7] bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 uppercase tracking-wider">
              {userEmail} • ACCESS ENCRYPTED
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-[10px] text-slate-400">
          <div className="hidden lg:flex flex-col text-right">
            <span>TERMINAL: VVCE_SHIFTER_PORTAL_STABLE</span>
            <span>CELL_REF: CD62CD80-8F9B-4F7A-8046-951AEE0D5B7C</span>
          </div>
          
          {/* COCKPIT LOGOUT ACTION NODE */}
          <button 
            id="btn-cockpit-logout"
            onClick={onReset}
            className="flex items-center gap-1.5 px-3.5 py-2 border border-red-500/35 hover:border-red-500/70 text-red-400 hover:text-white bg-red-950/10 hover:bg-red-950/30 rounded-lg text-xs font-mono transition-all cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-[pulse_3s_infinite]"
            title="Disconnect session from secure gateway without purging localStorage metrics"
          >
            <LogOut className="w-4 h-4 text-red-400" />
            <span className="font-bold tracking-widest uppercase">LOG OUT</span>
          </button>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto flex-2 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ================= LEFT MAIN WORKSPACE (8 COLS) ================= */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* 3. REAL-TIME PROGRESS TRACKING ANALYTICS CORE */}
          <section id="shifter-status-hub" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-purple-500/15 p-5 sm:p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 select-none">
              <span className="text-[10px] text-purple-400 font-mono tracking-widest font-extrabold block">PIVOTING PROGRESS ANALYTICS HUB</span>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
              <div className="space-y-1 text-left">
                <span className="text-[9px] font-mono tracking-widest text-[#a855f7] uppercase font-black block">SYSTEM PIVOT COMPLETION METRIC</span>
                <h3 className="text-xl font-bold text-white uppercase font-orbitron tracking-wider">
                  Roadmap Acceleration Buffer
                </h3>
                <p className="text-xs text-slate-400 leading-normal">
                  Real-time synchronization engine monitoring verified milestone criteria. No dummy data processed.
                </p>
              </div>

              {/* Progress visual metrics text */}
              <div className="flex gap-4 md:text-right font-mono justify-start md:justify-end">
                <div className="bg-purple-950/20 border border-purple-500/20 px-4 py-2.5 rounded-xl">
                  <span className="text-[9px] text-[#a855f7] uppercase tracking-widest block">Percentage Achieved</span>
                  <span className="text-lg font-black text-white block mt-0.5 font-orbitron tracking-wide">
                    Transition Roadmap: {percentageAchieved}% Complete
                  </span>
                </div>
                <div className="bg-cyan-950/20 border border-cyan-500/20 px-4 py-2.5 rounded-xl">
                  <span className="text-[9px] text-cyan-400 uppercase tracking-widest block">Remaining Thresholds</span>
                  <span className="text-lg font-black text-white block mt-0.5 font-orbitron tracking-wide">
                    Remaining Milestones: {remainingMilestones} Task{remainingMilestones === 1 ? '' : 's'} Left
                  </span>
                </div>
              </div>
            </div>

            {/* Glowing horizontal scrolling/loading neon gauge */}
            <div className="mt-5 relative w-full h-3 bg-zinc-950 rounded-full border border-purple-500/10 overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-cyan-500 via-[#a062f2] to-[#a855f7]"
                initial={{ width: "0%" }}
                animate={{ width: `${percentageAchieved}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ boxShadow: "0 0 10px rgba(168, 85, 247, 0.5)" }}
              />
              {/* Pulse scanning line */}
              <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[pulse_1.5s_infinite]" />
            </div>

            {/* Diagnostic system output text line */}
            <div className="text-[9px] text-slate-500 mt-2.5 flex justify-between uppercase font-mono">
              <span className="flex items-center gap-1.5 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                VERIFICATION QUEUE INTEGRITY VERITY: {verifiedCount} / 3 MILESTONES REGISTERED
              </span>
              <span>BUFFER STATUS: {percentageAchieved === 100 ? 'fully compiled' : 'compiling progress vectors'}</span>
            </div>
          </section>

          {/* MAIN SUB-TAB NAV CONTROL BOARD */}
          <div className="flex border-b border-purple-500/10 bg-[#0a0a0f]/80 p-1.5 rounded-xl gap-2 select-none">
            <button
              onClick={() => setActiveSubTab('hub')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-mono tracking-widest font-bold uppercase transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 border ${
                activeSubTab === 'hub'
                  ? 'bg-purple-500/15 border-purple-500/40 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)] font-black'
                  : 'bg-transparent border-transparent hover:bg-white/[0.02] text-slate-400 hover:text-white'
              }`}
            >
              <LayoutIcon className="w-4 h-4" />
              <span>Transition Command Hub</span>
            </button>
            
            <button
              id="subtab-portfolio-btn"
              onClick={() => setActiveSubTab('portfolio')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-mono tracking-widest font-bold uppercase transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 border ${
                activeSubTab === 'portfolio'
                  ? 'bg-purple-500/15 border-purple-500/40 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)] font-black'
                  : 'bg-transparent border-transparent hover:bg-white/[0.02] text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Professional Portfolio</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            
            {activeSubTab === 'hub' && (
              
              /* ============= WORKSPACE A: TRANSITION COMMAND HUB ============= */
              <motion.div
                key="hub-subtab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* 4. CHOSEN UPSKILLING ROADMAP WITH INTEGRATED LEARNING LINKS */}
                <div id="upskilling-curriculum-matrix" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-purple-500/15 p-5.5 sm:p-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2.5 text-[8px] text-[#a855f7]/40 uppercase select-none">
                    ROADMAP_TRACKER_V4.9
                  </div>

                  <div className="text-left mb-6">
                    <h4 className="text-sm font-bold text-white uppercase font-orbitron tracking-widest flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-[#a855f7]" />
                      Select Target Tech Transition Curriculum
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Choose between two state-curated roadmap channels mapping non-traditional backgrounds to highly competitive modern code corridors.
                    </p>
                  </div>

                  {/* Horizontal Selectors Switcher */}
                  <div className="grid grid-cols-2 gap-3 mb-6 select-none">
                    <button
                      type="button"
                      onClick={() => handleTrackChange('fullstack')}
                      className={`py-3 px-4 border rounded-xl text-left font-mono transition-all duration-300 cursor-pointer relative ${
                        activeTrack === 'fullstack'
                          ? 'bg-purple-500/10 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                          : 'bg-black/40 border-white/5 hover:border-purple-500/20 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {activeTrack === 'fullstack' && (
                        <div className="absolute top-1.5 right-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#a855f7] block animate-ping" />
                        </div>
                      )}
                      <span className="text-[9px] font-black uppercase text-[#a855f7] block tracking-widest mb-1">TRACK SELECTION 01</span>
                      <span className="text-xs font-bold font-orbitron block">Full-Stack Software Engineering</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTrackChange('datascience')}
                      className={`py-3 px-4 border rounded-xl text-left font-mono transition-all duration-300 cursor-pointer relative ${
                        activeTrack === 'datascience'
                          ? 'bg-purple-500/10 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                          : 'bg-black/40 border-white/5 hover:border-purple-500/20 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {activeTrack === 'datascience' && (
                        <div className="absolute top-1.5 right-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#a855f7] block animate-ping" />
                        </div>
                      )}
                      <span className="text-[9px] font-black uppercase text-[#a855f7] block tracking-widest mb-1">TRACK SELECTION 02</span>
                      <span className="text-xs font-bold font-orbitron block">Data Science &amp; Analytics</span>
                    </button>
                  </div>

                  {/* Vertical Chronological Chrono Roadmap Timeline */}
                  <div className="relative border-l border-purple-500/25 ml-4 pl-6 space-y-8 py-2 text-left">
                    {activeMilestones.map((milestone) => {
                      const isVerified = verifiedMap[milestone.id];
                      return (
                        <div key={milestone.id} className="relative group/timeline">
                          
                          {/* Chronological Neon Indicator Node */}
                          <button
                            type="button"
                            onClick={() => handleMilestoneClick(milestone)}
                            className={`absolute -left-[32px] top-1 w-5 h-5 rounded-full border-4 border-[#0a0a0f] flex items-center justify-center transition-all duration-300 cursor-pointer ${
                              isVerified
                                ? 'bg-emerald-400 ring-4 ring-emerald-500/20 scale-110'
                                : 'bg-purple-600 ring-4 ring-purple-500/20 hover:scale-105'
                            }`}
                            title="Trigger Verification Matrix Process"
                          >
                            {isVerified ? (
                              <Check className="w-2 h-2 text-[#0a0a0f] stroke-[4]" />
                            ) : (
                              <span className="w-1 h-1 rounded-full bg-white" />
                            )}
                          </button>

                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2.5">
                              <div className="space-y-0.5">
                                <span className={`text-[9px] font-mono tracking-widest uppercase font-black px-2 py-0.5 rounded ${
                                  isVerified 
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' 
                                    : 'bg-purple-500/10 text-purple-400 border border-purple-500/15'
                                }`}>
                                  Milestone 0{milestone.idx} • {isVerified ? 'VERIFIED ACCESS ACCESS SECURED' : 'PENDING GATE VERIFICATION'}
                                </span>
                                <h4 className="text-sm font-bold text-white uppercase mt-1 tracking-wide font-orbitron">
                                  {milestone.title}
                                </h4>
                              </div>

                              {/* Click verification activator */}
                              <button
                                type="button"
                                onClick={() => handleMilestoneClick(milestone)}
                                className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all duration-300 cursor-pointer flex items-center gap-1.5 border ${
                                  isVerified
                                    ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                                    : 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.05)]'
                                }`}
                              >
                                {isVerified ? (
                                  <>
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Review Specs</span>
                                  </>
                                ) : (
                                  <>
                                    <Zap className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                                    <span>Verify skill</span>
                                  </>
                                )}
                              </button>
                            </div>

                            <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-2xl">
                              {milestone.shortDesc}
                            </p>

                            {/* Curriculum Integration Links Box */}
                            <div className="bg-black/50 border border-white/5 rounded-xl p-3.5 space-y-3 font-mono">
                              <div className="flex justify-between items-center pb-2 border-b border-white/[0.04] text-[9px] text-[#a855f7] font-black uppercase">
                                <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> CURRICULUM PATHWAY</span>
                                <span className="text-slate-500">OUTBOUND LINKSECURE</span>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                <div className="space-y-1.5">
                                  <span className="text-[8px] text-slate-400 uppercase tracking-widest block">STRUCTURED ASSIGNMENT COURSE</span>
                                  <a
                                    href={milestone.courseUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-bold hover:underline group"
                                  >
                                    <span>{milestone.courseTitle}</span>
                                    <ExternalLink className="w-3 h-3 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                                  </a>
                                </div>

                                <div className="space-y-1.5">
                                  <span className="text-[8px] text-slate-400 uppercase tracking-widest block">COMPANION SYSTEM VIDEO GUIDES</span>
                                  <div className="flex flex-col gap-1.5">
                                    <a
                                      href={milestone.videoUrl1}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 text-xs text-purple-300 hover:text-white hover:underline group"
                                    >
                                      <Play className="w-3 h-3 text-purple-400 fill-purple-400/20" />
                                      <span>{milestone.videoTitle1} Channels</span>
                                      <ExternalLink className="w-3 h-3 text-purple-400 group-hover:translate-x-0.5 transition-transform" />
                                    </a>
                                    <a
                                      href={milestone.videoUrl2}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 text-xs text-purple-300 hover:text-white hover:underline group"
                                    >
                                      <Play className="w-3 h-3 text-purple-400 fill-purple-400/20" />
                                      <span>{milestone.videoTitle2} Video Stream</span>
                                      <ExternalLink className="w-3 h-3 text-purple-400 group-hover:translate-x-0.5 transition-transform" />
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 6. TRANSFERABLE SKILLS MATRIX & COMPANION FEED */}
                <section id="transferable-skills-suite" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-purple-500/15 p-5.5 sm:p-6 shadow-2xl relative overflow-hidden">
                  <div className="text-left mb-6">
                    <span className="text-[9px] font-mono tracking-widest text-[#a855f7] uppercase font-black block">INTELLIGENT CROSSOVER TRANSLATIONS</span>
                    <h3 className="text-base font-bold text-white uppercase font-orbitron mt-1">
                      Transferable Operational Skills Translation Matrix
                    </h3>
                    <p className="text-xs text-slate-400">
                      Select your prior background coordinate to instantly observe how your historic physical/operational skills translate to computational systems logic.
                    </p>
                  </div>

                  {/* Horizontal background switcher buttons */}
                  <div className="flex flex-wrap gap-2 mb-6 border-b border-white/5 pb-4 select-none">
                    {Object.keys(matrixData).map((key) => {
                      const data = matrixData[key as keyof typeof matrixData];
                      const isActive = selectedMatrixCat === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedMatrixCat(key as any)}
                          className={`px-3 py-2 rounded-lg text-xs font-mono font-bold transition-all duration-300 cursor-pointer border ${
                            isActive
                              ? 'bg-[#a855f7]/15 border-[#a855f7]/55 text-white shadow-[0_0_10px_rgba(168,85,247,0.1)]'
                              : 'bg-black/30 border-white/5 hover:border-purple-500/35 text-slate-400 hover:text-white'
                          }`}
                        >
                          {data.title}
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive comparative grid */}
                  <div className="space-y-4 text-left">
                    <div className="bg-purple-950/10 border border-purple-500/10 p-3.5 rounded-xl">
                      <span className="text-[9px] font-mono text-purple-400 font-extrabold uppercase tracking-wide block">Prior Discipline Focus</span>
                      <p className="text-xs font-semibold text-slate-200 mt-1">{matrixData[selectedMatrixCat].desc}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {matrixData[selectedMatrixCat].skills.map((skill, index) => (
                        <div key={index} className="bg-black/55 rounded-xl border border-white/5 p-4 flex flex-col justify-between space-y-3.5 hover:border-purple-500/20 transition-all">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono font-bold text-purple-400 block tracking-tight uppercase">
                                Skill Map 0{index + 1}
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                            </div>

                            <div className="space-y-2">
                              {/* Source Skill */}
                              <div className="bg-white/[0.02] border border-white/5 p-2 rounded-lg">
                                <span className="text-[8px] text-slate-400 font-mono tracking-widest block uppercase">OUT-OF-INDUSTRY BASE SKILL:</span>
                                <span className="text-xs text-slate-200 block font-sans font-medium mt-0.5">{skill.source}</span>
                              </div>

                              <div className="flex justify-center my-0.5 select-none text-purple-400 text-xs">
                                <ArrowRight className="w-4 h-4 translate-y-0.2 shrink-0 animate-pulse" />
                              </div>

                              {/* Target Tech Skill */}
                              <div className="bg-purple-950/10 border border-[#a855f7]/25 p-2 rounded-lg">
                                <span className="text-[8px] text-[#a855f7] font-mono tracking-widest block uppercase">Corresponding Software Skill:</span>
                                <span className="text-xs text-white block font-sans font-extrabold mt-0.5">{skill.dest}</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-white/[0.04]">
                            <p className="text-[11px] text-slate-400 font-sans italic leading-relaxed">
                              "{skill.rationale}"
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outbound Shifter-Friendly Apprentice Feed list */}
                  <div className="mt-8 border-t border-white/10 pt-6">
                    <div className="text-left mb-6">
                      <span className="text-[9px] font-mono tracking-widest text-cyan-400 font-black block">VERIFIED APPRENTICESHIP PIPELINES</span>
                      <h4 className="text-sm font-bold text-white uppercase font-orbitron mt-1">
                        Shifter-Friendly Apprentice Opportunities
                      </h4>
                      <p className="text-xs text-slate-400">
                        Curation of prime corporate initiatives accepting non-traditional resumes with structural verification proof support.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {apprenticeRoles.map((role) => (
                        <div key={role.id} className="border border-white/5 bg-[#0a0a0f]/90 p-4.5 rounded-xl flex flex-col justify-between hover:border-cyan-500/30 transition-all space-y-3.5 text-left">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2.5">
                              <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${role.badgeColor}`}>
                                {role.company}
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono tracking-widest">{role.location}</span>
                            </div>

                            <h5 className="text-xs font-bold text-white uppercase tracking-wide font-orbitron">{role.role}</h5>
                            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{role.desc}</p>
                          </div>

                          {/* Outbound functional action anchor */}
                          <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between">
                            <span className="text-[9px] text-slate-500 font-mono block">PIPELINE VERIFIED</span>
                            <a
                              href={role.applyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3.5 py-1.5 bg-cyan-600/10 hover:bg-cyan-500/20 text-cyan-400 hover:text-white hover:border-cyan-400 border border-cyan-500/30 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 select-none"
                            >
                              <span>{role.actionText || 'Apply for Role'}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </motion.div>

            )}

            {activeSubTab === 'portfolio' && (
              <motion.div
                key="portfolio-subtab-unified"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <UnifiedPortfolio userEmail={userEmail} onboardingData={onboardingData} />
              </motion.div>
            )}

            {/* BARRIER TO OLD STATIC PORTFOLIO WORKSPACE REPRESENTATION */}
            {false && activeSubTab === 'portfolio' && (
              <motion.div
                key="portfolio-subtab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {!portfolio ? (
                  
                  /* MODE A (EMPTY STATE FORM): ONBOARDING INTAKE FORM SYSTEM */
                  <div className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-purple-500/15 p-5.5 sm:p-7 shadow-2xl relative text-left">
                    <div className="absolute top-0 right-0 p-3 text-[8.5px] font-mono text-purple-400 font-bold tracking-widest uppercase select-none">
                      Onboarding Verification Intake Mode
                    </div>

                    <div className="border-b border-purple-500/10 pb-4 mb-6">
                      <h4 className="text-sm font-bold text-white uppercase font-orbitron tracking-widest flex items-center gap-1.5">
                        <GraduationCap className="w-4.5 h-4.5 text-purple-400" />
                        Professional Portfolio Onboarding Node
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Register your past industry background and targeted developers credentials to construct a reactive public-facing bio. No mock-up strings allowed.
                      </p>
                    </div>

                    <form onSubmit={handlePortfolioSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Full Name */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-widest uppercase text-slate-300 font-bold block">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            placeholder="Gowtham M. Dev"
                            required
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                          />
                        </div>

                        {/* Prev Non-Tech Industry */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-widest uppercase text-slate-300 font-bold block">
                            Previous Non-Tech Industry *
                          </label>
                          <select
                            value={formIndustry}
                            onChange={(e) => setFormIndustry(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none transition-all font-mono cursor-pointer"
                          >
                            <option value="Mechanical Engineering">Mechanical Engineering</option>
                            <option value="Sales & Account Management">Sales &amp; Account Management</option>
                            <option value="Financial Auditing">Financial Auditing &amp; Finance</option>
                            <option value="Legal & Advisory">Legal &amp; Advisory Compliance</option>
                            <option value="Fine Arts & Graphic Design">Fine Arts &amp; Graphic Design</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Target Tech Role */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-widest uppercase text-slate-300 font-bold block">
                            Target Tech Role *
                          </label>
                          <select
                            value={formTargetRole}
                            onChange={(e) => setFormTargetRole(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none transition-all font-mono cursor-pointer"
                          >
                            <option value="Full-Stack Developer">Full-Stack Developer</option>
                            <option value="Data Analyst">Data Analyst</option>
                            <option value="Cloud Systems Engineer">Cloud Systems Engineer</option>
                            <option value="Backend Developer">Backend Developer</option>
                          </select>
                        </div>

                        {/* Profile Photo URL */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-widest uppercase text-slate-300 font-bold block">
                            Profile Avatar Image URL (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="https://images.unsplash.com/photo-X"
                            value={formPhoto}
                            onChange={(e) => setFormPhoto(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* GitHub Link */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-widest uppercase text-slate-300 font-bold block">
                            GitHub Profile URL *
                          </label>
                          <div className="relative">
                            <Github className="w-4 h-4 text-slate-500 absolute left-3 w-4.5 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              placeholder="https://github.com/gowtham"
                              required
                              value={formGithub}
                              onChange={(e) => setFormGithub(e.target.value)}
                              className="w-full bg-black/60 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl pl-11 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                            />
                          </div>
                        </div>

                        {/* LinkedIn Link */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-widest uppercase text-slate-300 font-bold block">
                            LinkedIn Profile URL *
                          </label>
                          <div className="relative">
                            <Linkedin className="w-4 h-4 text-slate-500 absolute left-3 w-4.5 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              placeholder="https://linkedin.com/in/gowtham"
                              required
                              value={formLinkedin}
                              onChange={(e) => setFormLinkedin(e.target.value)}
                              className="w-full bg-black/60 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl pl-11 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Project 1 Intake details */}
                      <div className="border border-white/5 bg-black/35 rounded-xl p-4 space-y-4">
                        <div className="text-[9px] font-mono tracking-widest uppercase text-[#a855f7] font-black">
                          Core Crossover Hybrid Project 01
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[9px] text-slate-400 uppercase tracking-widest font-black block">Project Name</label>
                            <input
                              type="text"
                              placeholder="Venture Capital Ledger Interface"
                              value={formProj1Name}
                              onChange={(e) => setFormProj1Name(e.target.value)}
                              className="w-full bg-zinc-950 border border-white/5 hover:border-purple-500/25 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-600 font-mono focus:outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[9px] text-slate-400 uppercase tracking-widest font-black block">Tech Stack used</label>
                            <input
                              type="text"
                              placeholder="React, TypeScript, Tailwind"
                              value={formProj1Tech}
                              onChange={(e) => setFormProj1Tech(e.target.value)}
                              className="w-full bg-zinc-950 border border-white/5 hover:border-purple-500/25 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-600 font-mono focus:outline-none transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] text-slate-400 uppercase tracking-widest font-black block">Crossover Description (Translating past domain value to code)</label>
                          <textarea
                            placeholder="Completed a React dashboard connecting non-tech database records with a performant analytical platform..."
                            value={formProj1Desc}
                            rows={2}
                            onChange={(e) => setFormProj1Desc(e.target.value)}
                            className="w-full bg-zinc-950 border border-white/5 hover:border-purple-500/25 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-600 font-mono focus:outline-none transition-all resize-none"
                          />
                        </div>
                      </div>

                      {/* Project 2 Intake details */}
                      <div className="border border-white/5 bg-black/35 rounded-xl p-4 space-y-4">
                        <div className="text-[9px] font-mono tracking-widest uppercase text-cyan-400 font-black">
                          Core Crossover Hybrid Project 02
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[9px] text-slate-400 uppercase tracking-widest font-black block">Project Name</label>
                            <input
                              type="text"
                              placeholder="CAD Assembly Parser Pipeline"
                              value={formProj2Name}
                              onChange={(e) => setFormProj2Name(e.target.value)}
                              className="w-full bg-zinc-950 border border-white/5 hover:border-purple-500/25 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-600 font-mono focus:outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[9px] text-slate-400 uppercase tracking-widest font-black block">Tech Stack used</label>
                            <input
                              type="text"
                              placeholder="Python, pandas, SQL"
                              value={formProj2Tech}
                              onChange={(e) => setFormProj2Tech(e.target.value)}
                              className="w-full bg-zinc-950 border border-white/5 hover:border-purple-500/25 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-600 font-mono focus:outline-none transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] text-slate-400 uppercase tracking-widest font-black block">Crossover Description (Translating past domain value to code)</label>
                          <textarea
                            placeholder="Generated script utilities sorting industrial CAD blue-prints files directly to modular dictionary structures..."
                            value={formProj2Desc}
                            rows={2}
                            onChange={(e) => setFormProj2Desc(e.target.value)}
                            className="w-full bg-zinc-950 border border-white/5 hover:border-purple-500/25 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-600 font-mono focus:outline-none transition-all resize-none"
                          />
                        </div>
                      </div>

                      {/* Onboarding Trigger Button */}
                      <div className="pt-2 border-t border-purple-500/15">
                        <button
                          type="submit"
                          className="w-full py-3.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-white font-bold tracking-widest border border-purple-500/40 hover:border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.1)] transition-all uppercase cursor-pointer flex items-center justify-center gap-2"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>SECURELY SAVE AND EMIT PORTFOLIO BUNDLE</span>
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  
                  /* MODE B (LIVE EXECUTIVE PORTFOLIO): RENDERS SPARKLING BIO LAYOUT */
                  <div className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-purple-500/15 p-5.5 sm:p-6 shadow-2xl relative text-left">
                    <div className="absolute top-0 right-0 p-3 select-none">
                      <span className="text-[9px] text-[#a855f7] font-mono tracking-widest font-black block">LIVE EXECUTIVE PORTFOLIO LAYOUT</span>
                    </div>

                    {/* High-Fi Header Layout */}
                    <div className="flex flex-col sm:flex-row items-center gap-5 pb-5 border-b border-white/10">
                      <img
                        src={portfolio.photoUrl}
                        alt="Onboarded Shifter"
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-2xl object-cover border border-[#a855f7]/30 ring-2 ring-purple-500/10 select-none bg-black"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
                        }}
                      />

                      <div className="text-center sm:text-left space-y-1 flex-1">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                          <h4 className="text-lg font-black text-white font-orbitron tracking-wide">{portfolio.fullName}</h4>
                          <span className="text-[9px] font-mono font-black border border-emerald-500/30 text-emerald-400 bg-emerald-500/[0.05] px-2 py-0.5 rounded uppercase">
                            ACTIVE PROTO REGISTERED
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-slate-300 text-xs">
                          <span className="font-semibold text-purple-400">{portfolio.prevIndustry}</span>
                          <span className="text-slate-500">&gt;&gt;</span>
                          <span className="font-semibold text-cyan-400">{portfolio.targetRole} Expert</span>
                        </div>

                        <p className="text-[10px] text-slate-500 font-mono">
                          Secure digital footprint tie-in tied to node: {userEmail}
                        </p>
                      </div>

                      {/* Inline Edit/Purge Refactor button */}
                      <button
                        type="button"
                        onClick={handleRefactorPortfolio}
                        className="px-3.5 py-1.5 border border-purple-500/25 hover:border-purple-500/60 rounded-xl bg-purple-500/5 hover:bg-purple-500/15 text-purple-400 hover:text-white transition-all cursor-pointer text-[10px] font-mono font-bold uppercase"
                      >
                        REFACTOR PORTFOLIO
                      </button>
                    </div>

                    {/* Bio functional links section */}
                    <div className="py-4 border-b border-white/[0.04] grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* GitHub Link URL */}
                      <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-slate-300 border border-white/10">
                            <Github className="w-4 h-4" />
                          </div>
                          <div className="text-left font-mono">
                            <span className="text-[8px] text-slate-400 block uppercase">OUTBOUND GITHUB LINK</span>
                            <span className="text-xs text-white block select-all font-semibold truncate max-w-[200px]">{portfolio.githubUrl}</span>
                          </div>
                        </div>

                        <a
                          href={portfolio.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-white rounded border border-white/10 cursor-pointer flex items-center gap-1 text-[10px]"
                        >
                          <span>VISIT</span>
                          <ExternalLink className="w-3 h-3 text-slate-400" />
                        </a>
                      </div>

                      {/* LinkedIn Link URL */}
                      <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                            <Linkedin className="w-4 h-4" />
                          </div>
                          <div className="text-left font-mono">
                            <span className="text-[8px] text-slate-400 block uppercase">OUTBOUND LINKEDIN LINK</span>
                            <span className="text-xs text-white block select-all font-semibold truncate max-w-[200px]">{portfolio.linkedinUrl}</span>
                          </div>
                        </div>

                        <a
                          href={portfolio.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 bg-cyan-500/5 hover:bg-cyan-500/15 text-cyan-300 rounded border border-cyan-500/20 cursor-pointer flex items-center gap-1 text-[10px]"
                        >
                          <span>VISIT</span>
                          <ExternalLink className="w-3 h-3 text-cyan-400" />
                        </a>
                      </div>
                    </div>

                    {/* Integrated projects display section */}
                    <div className="pt-4.5 space-y-4">
                      <div className="flex items-center gap-2 border-b border-white/[0.04] pb-2 text-[10px] text-purple-400 font-extrabold uppercase select-none">
                        <Lightbulb className="w-4 h-4" />
                        <span>Core Registered Crossover Projects</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {portfolio.projects.map((proj, idx) => (
                          <div key={idx} className="border border-white/5 bg-black/40 rounded-xl p-4 flex flex-col justify-between space-y-3 hover:border-[#a855f7]/25 transition-all text-left">
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center">
                                <span className="text-[8.5px] font-mono bg-purple-500/10 border border-purple-500/25 px-2 py-0.2 rounded text-[#a855f7] font-bold">
                                  PROJECT 0{idx + 1}
                                </span>
                                <span className="text-[9.5px] font-mono text-slate-500 font-semibold">{proj.techStack}</span>
                              </div>
                              <h5 className="text-xs font-bold text-white uppercase tracking-wide font-orbitron">{proj.name}</h5>
                              <p className="text-[11px] text-slate-300 leading-relaxed font-sans">{proj.description}</p>
                            </div>

                            <div className="pt-2 border-t border-white/[0.04]">
                              <span className="text-[8px] text-slate-500 font-mono uppercase block">INTELLIGENT ALIGNMENT STATE</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* ================= RIGHT COMPANION SIDEBAR (4 COLS) ================= */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* REAL-TIME CLOCK DIAGNOSTICS CONTROL UNIT */}
          <section id="portal-system-diagnostics" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-purple-500/15 p-5.5 sm:p-5 shadow-xl text-left font-mono">
            <h2 className="text-xs font-black uppercase tracking-widest text-[#a855f7] border-b border-white/10 pb-2 mb-3.5 flex items-center justify-between select-none">
              <span>SYSTEM DIAGNOSTIC PANEL</span>
              <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
            </h2>

            <div className="space-y-2 text-[10px] text-slate-400 leading-normal">
              <div className="flex justify-between items-center bg-black/45 p-2 border border-white/5 rounded-lg">
                <span className="text-slate-500 font-bold uppercase">SECURE SESSION OWNER:</span>
                <span className="text-cyan-400 select-all font-semibold">{userEmail}</span>
              </div>
              <div className="flex justify-between items-center bg-black/45 p-2 border border-white/5 rounded-lg">
                <span className="text-slate-500 font-bold uppercase">COMPILATION STATE:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  STABLE RUNTIME
                </span>
              </div>
              <div className="flex justify-between items-center bg-black/45 p-2 border border-white/5 rounded-lg">
                <span className="text-slate-500 font-bold uppercase">DIAGNOSTIC TIME (UTC):</span>
                <span className="text-white font-bold">{new Date().toISOString().replace('T', ' ').substring(0, 19)}</span>
              </div>
              <div className="flex justify-between items-center bg-black/45 p-2 border border-white/5 rounded-lg">
                <span className="text-slate-500 font-bold uppercase">SHIFTER_MATRIX_LOCALE:</span>
                <span className="text-purple-400 font-bold">VVCE_CORE_NODE</span>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-purple-500/5 border border-purple-500/15 flex items-start gap-2.5">
              <Info className="w-4.5 h-4.5 text-purple-400 shrink-0 mt-0.5 animate-bounce" />
              <div className="space-y-1">
                <span className="text-[9px] font-black uppercase text-purple-300 block">Verification Protocol Checklist</span>
                <p className="text-[10px] font-sans text-slate-400">
                  Click on any interactive milestone node on the timeline to launch the Skill Verification Portal, submit active project proof, and solve technical flash quizzes.
                </p>
              </div>
            </div>
          </section>

          {/* ACCOUNT STATUS SUMMARY CARD */}
          <section id="portal-account-status" className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-purple-500/15 p-5.5 sm:p-5 shadow-xl text-left select-none relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-3.5">
              <h2 className="text-xs font-black uppercase tracking-widest text-cyan-400 border-b border-white/10 pb-2 flex items-center justify-between font-mono">
                <span>Account Status</span>
                <Award className="w-4 h-4 text-cyan-400" />
              </h2>

              <div className="space-y-2 py-1 text-xs font-mono">
                <div className="flex justify-between items-center bg-black/45 p-2.5 border border-white/5 rounded-lg select-text">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Account Type:</span>
                  <span className="text-white font-semibold">Career Shifter</span>
                </div>
                
                <div className="flex justify-between items-center bg-black/45 p-2.5 border border-white/5 rounded-lg select-text justify-between">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Profile Status:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5 justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse shrink-0" />
                    Verified
                  </span>
                </div>
                
                <div className="flex justify-between items-center bg-black/45 p-2.5 border border-white/5 rounded-lg select-text justify-between gap-4">
                  <span className="text-slate-500 font-bold uppercase text-[9px] min-w-max">Active Course:</span>
                  <span className="text-purple-400 font-semibold text-right truncate">
                    {activeTrack === 'fullstack' ? 'Full-Stack Web Development Track' : 'Data Science & Analytics Track'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.04] pt-4.5 text-[9px] font-mono text-slate-500 flex justify-between select-text uppercase">
              <span>UNCOMPROMISED ARCHITECTURAL STANDARDS SECURED</span>
              <span>STABILITY: ACTIVE</span>
            </div>
          </section>

        </div>

      </div>

      {/* Footer copyright */}
      <footer className="w-full max-w-7xl mx-auto text-center text-slate-500 mt-12 pt-4 border-t border-white/10 text-[9px] font-mono uppercase tracking-widest select-none">
        CAREERAI DECENTRALIZED TERMINAL ADVISORY MODULE. UNCOMPROMISED ARCHITECTURAL STANDARDS SECURED.
      </footer>

      {/* ================= 5. SKILL COMPLETION VERIFICATION GATEWAY MODAL ================= */}
      <AnimatePresence>
        {selectedMilestone && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.2 }}
              className="bg-[#0b0c13] border-2 border-purple-500/45 w-full max-w-lg p-6 font-mono text-xs shadow-[0_0_50px_rgba(168,85,247,0.3)] rounded-2xl relative text-left overflow-hidden"
            >
              {/* Top border neon line glow */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#a855f7]" />
              <div className="absolute bottom-0 right-0 text-[7px] text-purple-400/30 p-2 select-none">
                VERIFICATION_CELL_GATE
              </div>

              {/* Title Section */}
              <div className="flex justify-between items-center border-b border-white/10 pb-3.5 mb-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#a855f7] animate-pulse" />
                  <div className="text-left">
                    <span className="font-extrabold text-white uppercase text-xs block font-orbitron tracking-widest">
                      Skill Verification Gateway
                    </span>
                    <span className="text-[9px] text-[#a855f7] uppercase font-bold tracking-tight">
                      Milestone 0{selectedMilestone.idx} • Active verification audit
                    </span>
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={() => setSelectedMilestone(null)}
                  className="text-slate-400 hover:text-white cursor-pointer bg-white/5 hover:bg-white/10 p-1.5 rounded-lg border border-white/5 transition-all"
                  title="Close Portal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Verified Badge / Release flow */}
              {verifiedMap[selectedMilestone.id] ? (
                /* REVIEW SPECIFICATION FORM */
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/25 text-emerald-400 space-y-2">
                    <div className="flex items-center gap-1.5 font-bold uppercase tracking-wide text-xs">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 animate-bounce" />
                      <span>SPECIFICATION COMPILATION SECURED</span>
                    </div>
                    <p className="text-xs leading-normal font-sans text-slate-350 select-text">
                      This milestone has been structurally audited and validated in local persistent caches under your user profile ID.
                    </p>
                  </div>

                  <div className="space-y-1 bg-black/55 border border-white/5 p-3 rounded-xl select-all font-mono">
                    <span className="text-[8px] text-slate-400 block uppercase">SUBMITTED GITHUB / DEPLOYMENT PROOF LINK:</span>
                    <span className="text-xs text-white block truncate">{proofUrl || 'https://github.com/active-proving-repository'}</span>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleReleaseMilestone(selectedMilestone.id)}
                      className="px-4 py-2 border border-red-500/30 hover:border-red-500/60 bg-red-950/10 hover:bg-red-950/30 text-red-400 hover:text-white rounded-xl text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer font-bold"
                    >
                      PURGE &amp; RE-AUDIT STATE
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMilestone(null)}
                      className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 transition-all font-bold cursor-pointer text-[10px] uppercase"
                    >
                      CLOSE SECURE SYSTEM
                    </button>
                  </div>
                </div>
              ) : (
                /* MULTI-STAGE GATED SUBMISSION PROTOCOL FORM */
                <form onSubmit={handleVerifySubmission} className="space-y-4">
                  
                  {/* General feedback messaging line */}
                  {verificationError && (
                    <div className="p-3 border border-red-500/25 bg-red-500/5 rounded-xl text-xs text-red-400 animate-pulse flex items-start gap-2 max-h-[75px] overflow-y-auto select-text">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                      <span>{verificationError}</span>
                    </div>
                  )}

                  {verificationSuccess && (
                    <div className="p-3 border border-emerald-500/25 bg-emerald-500/5 rounded-xl text-xs text-emerald-400 flex items-start gap-2 select-text">
                      <Sparkles className="w-4 h-4 shrink-0 text-emerald-400 animate-spin" />
                      <span>VALIDATION SECURED: Writing milestone variables and sliding progress limits forward...</span>
                    </div>
                  )}

                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                    
                    {/* STAGE 1: PROJECT PROOF INPUT */}
                    <div className="space-y-2 bg-black/45 border border-white/5 p-4 rounded-xl">
                      <div className="flex items-center justify-between border-b border-white/[0.04] pb-1.5 mb-2">
                        <span className="text-[9px] font-mono text-purple-400 font-extrabold uppercase tracking-widest block">
                          Stage 01 • Project Proving Submission
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 bg-white/5 px-1.5 py-0.2 rounded font-black select-none">REQUIRED</span>
                      </div>
                      
                      <p className="text-[10px] leading-normal text-slate-400 font-sans pb-1 select-none">
                        Provide a functional GitHub repository or public layout deployment proving you solved the technical specifications in this block.
                      </p>

                      <div className="relative">
                        <Link2 className="w-4 h-4 text-slate-500 absolute left-3 w-4.5 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. github.com/username/project-node"
                          value={proofUrl}
                          onChange={(e) => setProofUrl(e.target.value)}
                          className="w-full bg-zinc-950 border border-white/10 hover:border-purple-500/35 focus:border-[#a855f7] rounded-xl pl-11 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
                        />
                      </div>

                      {/* Realtime verification state indicators */}
                      <div className="text-[8px] font-mono pt-1 text-slate-500 uppercase flex justify-between select-none">
                        <span>FORMAT CHECKER: github.com/* or http(s)://</span>
                        {proofUrl && (
                          <span className={isValidProofUrl(proofUrl) ? "text-emerald-400 font-bold" : "text-rose-400"}>
                            {isValidProofUrl(proofUrl) ? "✓ FORM SPEC OK" : "✗ MISMATCH STRUCTURE"}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* STAGE 2: METRIC MICRO-ASSESSMENT FLASH QUIZ */}
                    <div className="space-y-3 bg-black/45 border border-white/5 p-4 rounded-xl text-left">
                      <div className="flex items-center justify-between border-b border-white/[0.04] pb-1.5 mb-2">
                        <span className="text-[9px] font-mono text-cyan-400 font-extrabold uppercase tracking-widest block">
                          Stage 02 • Metric Micro-Assessment Flash Quiz
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 bg-white/5 px-1.5 py-0.2 rounded font-black select-none">REQUIRED</span>
                      </div>
                      
                      <p className="text-[10px] leading-normal text-slate-400 font-sans pb-1.5 select-none">
                        Solve this quick technical metric sequence logic to verify actual conceptual competence. No honor systems supported.
                      </p>

                      <div className="space-y-4 font-mono">
                        {selectedMilestone.quizQuestions.map((quiz, qIdx) => (
                          <div key={qIdx} className="space-y-2 pb-3 border-b border-white/[0.03] last:border-b-0 last:pb-0">
                            <span className="text-[9.5px] font-black uppercase text-[#a855f7] block">
                              Question 0{qIdx + 1}: {quiz.question}
                            </span>
                            
                            <div className="space-y-1.5">
                              {quiz.options.map((opt, optIdx) => {
                                const isChecked = quizAnswers[qIdx] === optIdx;
                                return (
                                  <label
                                    key={optIdx}
                                    className={`flex items-start gap-2 px-3 py-2 border rounded-xl cursor-pointer transition-all ${
                                      isChecked 
                                        ? 'bg-[#a855f7]/10 border-[#a855f7] text-white' 
                                        : 'bg-zinc-950/40 border-white/5 hover:border-purple-500/25 text-slate-300 hover:text-white'
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={`quiz-${selectedMilestone.id}-${qIdx}`}
                                      checked={isChecked}
                                      onChange={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }))}
                                      className="translate-y-0.5 shrink-0 accent-[#a855f7] cursor-pointer"
                                    />
                                    <span className="text-[10.5px] font-sans leading-relaxed">{opt}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Submission gate action */}
                  <div className="pt-3.5 border-t border-white/10 flex justify-end gap-3 select-none">
                    <button
                      type="button"
                      onClick={() => setSelectedMilestone(null)}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/5 hover:border-white/20 transition-all font-mono uppercase cursor-pointer"
                    >
                      ABORT GATEWAY
                    </button>

                    <button
                      type="submit"
                      disabled={verificationSuccess}
                      className="px-5 py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 hover:text-white border border-[#a855f7]/50 hover:border-purple-400 font-bold transition-all uppercase tracking-widest shadow-[0_0_15px_rgba(168,85,247,0.15)] cursor-pointer"
                    >
                      SUBMIT VERIFICATION
                    </button>
                  </div>

                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Custom simple LayoutIcon since Lucide layout names can be tricky
function LayoutIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}
