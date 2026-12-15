import React, { useState, useRef } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  ArrowRight, 
  ArrowLeft, 
  GraduationCap, 
  RefreshCw, 
  ShieldAlert, 
  Upload, 
  Check, 
  FileText, 
  Sparkles, 
  Trash2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CategoryType, FullOnboardingData } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FullOnboardingData) => void;
  initialCategory?: CategoryType | null;
}

export default function OnboardingModal({ isOpen, onClose, onSubmit, initialCategory = null }: OnboardingModalProps) {
  // 3 Steps: 1 (Auth), 2 (Category Selection), 3 (Specific Data Capture)
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [category, setCategory] = useState<CategoryType | null>(initialCategory);

  // Authentication Fields (Step 1)
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Drag and drop state (Step 3)
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Resume attachment info
  const [resumeName, setResumeName] = useState<string>('');
  const [resumeSize, setResumeSize] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Fresher Fields (Step 3)
  const [targetJobRole, setTargetJobRole] = useState('');
  const [letAiRecommend, setLetAiRecommend] = useState(false);

  // Career Shifter Fields (Step 3)
  const [currentDomain, setCurrentDomain] = useState('');
  const [targetDomain, setTargetDomain] = useState('');

  // Laid-Off / Experienced Fields (Step 3)
  const [previousCompany, setPreviousCompany] = useState('');
  const [lastRoleHeld, setLastRoleHeld] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState<number>(3);
  const [tagInput, setTagInput] = useState('');
  const [coreSkills, setCoreSkills] = useState<string[]>(['TypeScript', 'React', 'Docker']);
  const [openToMentorship, setOpenToMentorship] = useState(true);

  // Sync category state if initialCategory changes
  React.useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
      setStep(1); // Reset to auth step first as requested (Auth -> Choice -> Capture)
    }
  }, [initialCategory]);

  // Handle Drag & Drop Events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const simulateUpload = (fileName: string, sizeInBytes: number) => {
    setIsUploading(true);
    setUploadProgress(0);
    const formattedSize = (sizeInBytes / (1024 * 1024)).toFixed(2) + ' MB';
    setResumeName(fileName);
    setResumeSize(formattedSize);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      simulateUpload(file.name, file.size);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      simulateUpload(file.name, file.size);
    }
  };

  const removeResume = () => {
    setResumeName('');
    setResumeSize('');
    setUploadProgress(0);
    setIsUploading(false);
  };

  // Skill Chip Add/Remove
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTag = tagInput.trim();
    if (cleanTag && !coreSkills.includes(cleanTag)) {
      setCoreSkills([...coreSkills, cleanTag]);
      setTagInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setCoreSkills(coreSkills.filter(s => s !== skillToRemove));
  };

  // Validation before going to next steps
  const handleAuthContinue = () => {
    if (!emailOrUsername) {
      setAuthError('Please enter index identity credentials (username or email).');
      return;
    }
    if (password.length < 5) {
      setAuthError('Cyber credentials must contain at least 5 secure characters.');
      return;
    }
    setAuthError('');
    setStep(2);
  };

  const handleCategorySelect = (selectedCategory: CategoryType) => {
    setCategory(selectedCategory);
    setStep(3);
  };

  const handleFormSubmit = () => {
    // Collect all data securely
    const onboardingData: FullOnboardingData = {
      auth: {
        usernameOrEmail: emailOrUsername,
        password: password
      },
      category: category,
      fresherData: {
        targetJobRole: letAiRecommend ? 'Auto-Recommended' : targetJobRole || 'Software Engineer',
        letAiRecommend: letAiRecommend,
        resumeName,
        resumeSize,
        resumeStatus: resumeName ? 'completed' : 'idle'
      },
      shifterData: {
        currentDomain: currentDomain || 'Quality Assurance',
        targetDomain: targetDomain || 'Cloud DevOps',
        resumeName,
        resumeSize,
        resumeStatus: resumeName ? 'completed' : 'idle'
      },
      laidoffData: {
        previousCompany: previousCompany || 'Tech Giant',
        lastRoleHeld: lastRoleHeld || 'Senior Lead Developer',
        yearsOfExperience: yearsOfExperience,
        coreSkills: coreSkills,
        openToMentorship: openToMentorship,
        resumeName,
        resumeSize,
        resumeStatus: resumeName ? 'completed' : 'idle'
      }
    };
    
    onSubmit(onboardingData);
    // Reset steps for future triggerings
    setStep(1);
    setEmailOrUsername('');
    setPassword('');
    removeResume();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Blur overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-2xl bg-[#0b0c13] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 p-6 sm:p-8"
          >
            {/* Ambient Background Grid and Orb */}
            <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

            {/* Top Bar Header */}
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/10 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
                <h4 className="font-sans font-bold text-white text-xs uppercase tracking-widest">
                  Secure Access System
                </h4>
              </div>
              <button 
                onClick={onClose}
                className="text-white/65 hover:text-white bg-white/5 hover:bg-white/10 transition-colors p-1.5 rounded-lg border border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress breadcrumbs matching High Density parameters */}
            <div className="flex items-center justify-center gap-2 mb-8 relative z-10">
              <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-mono font-bold transition-all ${step >= 1 ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]' : 'bg-white/5 text-slate-500'}`}>
                1
              </div>
              <div className={`w-8 h-[2px] rounded-full ${step >= 2 ? 'bg-indigo-500' : 'bg-white/5'}`} />
              
              <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-mono font-bold transition-all ${step >= 2 ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' : 'bg-white/5 text-slate-500'}`}>
                2
              </div>
              <div className={`w-8 h-[2px] rounded-full ${step >= 3 ? 'bg-purple-500' : 'bg-white/5'}`} />

              <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-mono font-bold transition-all ${step >= 3 ? 'bg-pink-600 text-white shadow-[0_0_12px_rgba(236,72,153,0.4)]' : 'bg-white/5 text-slate-500'}`}>
                3
              </div>
            </div>

            {/* STEP 1: AUTHENTICATION */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 25 }}
                className="relative z-10"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                    Unlock Trajectory Engine
                  </h3>
                  <p className="text-white/60 text-sm mt-1">
                    Enter your master index credential to authenticate your profile database.
                  </p>
                </div>

                {authError && (
                  <div className="mb-4 p-3 bg-red-950/40 border border-red-500/30 rounded-lg flex items-center gap-2 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                      Username or Master Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input 
                        type="text" 
                        placeholder="e.g. pilot@careerai.net"
                        value={emailOrUsername}
                        onChange={(e) => setEmailOrUsername(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.05] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                      Access Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.05] transition-all"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={handleAuthContinue}
                    className="w-full py-3.5 px-4 font-bold uppercase text-white tracking-widest bg-gradient-to-r from-indigo-600 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Authenticate Console</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: CATEGORY SELECTION */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 25 }}
                className="relative z-10"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                    Class Selection Protocol
                  </h3>
                  <p className="text-white/60 text-sm mt-1">
                    Select your current career lifecycle bracket. This shapes your data capture matrix.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {/* Fresher Student Card */}
                  <div 
                    onClick={() => handleCategorySelect('fresher')}
                    className={`group relative flex items-center justify-between p-5 rounded-2xl border cursor-pointer select-none transition-all duration-300 ${category === 'fresher' ? 'bg-gradient-to-r from-indigo-500/20 to-transparent border-indigo-500/40 shadow-[0_0_20px_rgba(99,102,241,0.2)] scale-[1.01]' : 'bg-white/[0.02] border-white/10 hover:border-indigo-500/40 hover:bg-white/[0.04]'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3.5 rounded-xl ${category === 'fresher' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white/5 text-slate-400 group-hover:text-indigo-400'}`}>
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-wider">
                          Fresher / Student Track
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Map direct high-demand paths for academic graduates.
                        </p>
                      </div>
                    </div>
                    {category === 'fresher' && (
                      <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-400 flex items-center justify-center">
                        <Check className="w-3 h-3 text-indigo-400" />
                      </div>
                    )}
                  </div>

                  {/* Career Shifter Card */}
                  <div 
                    onClick={() => handleCategorySelect('shifter')}
                    className={`group relative flex items-center justify-between p-5 rounded-2xl border cursor-pointer select-none transition-all duration-300 ${category === 'shifter' ? 'bg-gradient-to-r from-cyan-500/20 to-transparent border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.2)] scale-[1.01]' : 'bg-white/[0.02] border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.04]'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3.5 rounded-xl ${category === 'shifter' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-slate-400 group-hover:text-cyan-400'}`}>
                        <RefreshCw className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-wider">
                          Career Shifter Blueprint
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Formulate transition bridge grids targeting secondary IT layers.
                        </p>
                      </div>
                    </div>
                    {category === 'shifter' && (
                      <div className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
                        <Check className="w-3 h-3 text-cyan-400" />
                      </div>
                    )}
                  </div>

                  {/* Experienced / Laid Off Card */}
                  <div 
                    onClick={() => handleCategorySelect('laidoff')}
                    className={`group relative flex items-center justify-between p-5 rounded-2xl border cursor-pointer select-none transition-all duration-300 ${category === 'laidoff' ? 'bg-gradient-to-r from-pink-500/20 to-transparent border-pink-500/40 shadow-[0_0_20px_rgba(236,72,153,0.2)] scale-[1.01]' : 'bg-white/[0.02] border-white/10 hover:border-pink-500/40 hover:bg-white/[0.04]'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3.5 rounded-xl ${category === 'laidoff' ? 'bg-pink-500/20 text-pink-400' : 'bg-white/5 text-slate-400 group-hover:text-pink-400'}`}>
                        <ShieldAlert className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-wider">
                          Experienced / Recovery Node
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Calibrate credentials, identify premium nodes, and fast-track interviews.
                        </p>
                      </div>
                    </div>
                    {category === 'laidoff' && (
                      <div className="w-5 h-5 rounded-full bg-pink-500/20 border border-pink-400 flex items-center justify-center">
                        <Check className="w-3 h-3 text-pink-400" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex justify-between">
                  <button 
                    onClick={() => setStep(1)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-sans uppercase tracking-wider text-slate-450 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  {category && (
                    <button 
                      onClick={() => setStep(3)}
                      className="flex items-center gap-2 px-5 py-2.5 text-xs font-sans uppercase tracking-widest text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-[0_0_15px_rgba(99,102,241,0.35)] hover:shadow-[0_0_20px_rgba(99,102,241,0.55)] rounded-lg cursor-pointer"
                    >
                      <span>Continue to Data</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* STEP 3: DATA CAPTURE */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 25 }}
                className="relative z-10 max-h-[60vh] overflow-y-auto pr-1"
              >
                <div className="text-center mb-6 border-b border-white/10 pb-4">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                    Data Entry Calibration
                  </h3>
                  <p className="text-white/60 text-sm mt-1">
                    Feed parameters into the engine to map your personalized trajectory components.
                  </p>
                </div>

                {/* SHARED RESUME FILE DRAG AND DROP */}
                <div className="mb-6">
                  <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                    Upload Trajectory Reference (Resume / CV)
                  </label>
                  
                  {!resumeName ? (
                    <div 
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${isDragActive ? 'border-indigo-500 bg-indigo-500/5' : 'border-white/10 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/20'}`}
                    >
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <Upload className={`w-8 h-8 mx-auto mb-2 transition-transform duration-300 ${isDragActive ? 'text-indigo-400 scale-110' : 'text-slate-500'}`} />
                      <p className="text-xs font-medium text-slate-300">
                        Drag & Drop or <span className="text-indigo-400 hover:underline">Browse resume file</span>
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1 font-mono">
                        Supports PDF, Word Format up to 10MB
                      </p>
                    </div>
                  ) : (
                    <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-indigo-500/15 text-indigo-400">
                          <FileText className="w-5 h-5 animate-pulse" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white truncate max-w-[200px] sm:max-w-xs">
                            {resumeName}
                          </p>
                          <p className="text-[10px] text-slate-500 font-mono">
                            {resumeSize} {isUploading ? `• Loading ${uploadProgress}%` : '• Locked & Loaded'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {isUploading ? (
                          <div className="w-12 bg-white/5 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-indigo-600 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                          </div>
                        ) : (
                          <button 
                            onClick={removeResume}
                            className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* SPECIFIC SUB FORM IF FRESHER */}
                {category === 'fresher' && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-semibold tracking-wider text-slate-400 block uppercase">
                          Target IT Role / Domain
                        </label>
                        <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-lg">
                          <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
                          <span className="text-[10px] font-mono font-medium text-slate-300">Let AI Suggest</span>
                          <button 
                            onClick={() => setLetAiRecommend(!letAiRecommend)}
                            type="button"
                            className={`relative inline-flex h-4.5 w-8.5 items-center rounded-full transition-colors ${letAiRecommend ? 'bg-indigo-500' : 'bg-white/10'}`}
                          >
                            <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${letAiRecommend ? 'translate-x-4.5' : 'translate-x-1'}`} />
                          </button>
                        </div>
                      </div>
                      
                      <input 
                        type="text" 
                        placeholder={letAiRecommend ? "🤖 Trajectory matrix automatically targeted..." : "e.g. AI Agent Developer"}
                        value={letAiRecommend ? "" : targetJobRole}
                        disabled={letAiRecommend}
                        onChange={(e) => setTargetJobRole(e.target.value)}
                        className={`w-full bg-white/[0.03] border rounded-xl py-3 px-4 text-sm focus:outline-none transition-all ${letAiRecommend ? 'border-indigo-500/20 bg-white/[0.01] text-indigo-400 placeholder-indigo-400/40 font-mono' : 'border-white/10 text-white placeholder-slate-600 focus:border-indigo-400/50 focus:bg-white/[0.04]'}`}
                      />
                    </div>
                  </div>
                )}

                {/* SPECIFIC SUB FORM IF CAREER SHIFTER */}
                {category === 'shifter' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                          Current Domain / Field
                        </label>
                        <input 
                          type="text" 
                          placeholder="e.g. Marketing, High-school Teacher"
                          value={currentDomain}
                          onChange={(e) => setCurrentDomain(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.04] transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                          Target IT Sector
                        </label>
                        <input 
                          type="text" 
                          placeholder="e.g. Cloud DevOps, Cybersecurity"
                          value={targetDomain}
                          onChange={(e) => setTargetDomain(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.04] transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* SPECIFIC SUB FORM IF LAID-OFF / EXPERIENCED */}
                {category === 'laidoff' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                          Previous Employer
                        </label>
                        <input 
                          type="text" 
                          placeholder="e.g. Google, Stripe"
                          value={previousCompany}
                          onChange={(e) => setPreviousCompany(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-pink-500/50 focus:bg-white/[0.04] transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                          Last Role Held
                        </label>
                        <input 
                          type="text" 
                          placeholder="e.g. Senior engineer"
                          value={lastRoleHeld}
                          onChange={(e) => setLastRoleHeld(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-pink-500/50 focus:bg-white/[0.04] transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                          Years Of Service
                        </label>
                        <input 
                          type="number" 
                          min={1}
                          max={35}
                          value={yearsOfExperience}
                          onChange={(e) => setYearsOfExperience(Number(e.target.value))}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-pink-500/50 focus:bg-white/[0.04] transition-all"
                        />
                      </div>
                    </div>

                    {/* Skill Tags matrix input */}
                    <div>
                      <label className="text-xs font-semibold tracking-wider text-slate-400 block mb-2 uppercase">
                        Mastery Tech Profile Tags
                      </label>
                      
                      <div className="flex flex-wrap gap-1.5 mb-3 bg-white/[0.01] border border-white/15 rounded-xl p-3 min-h-[46px]">
                        {coreSkills.length === 0 ? (
                          <span className="text-xs text-slate-600 italic">No credentials cataloged yet.</span>
                        ) : (
                          coreSkills.map(skill => (
                            <span 
                              key={skill}
                              className="inline-flex items-center gap-1.5 text-xs bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 pl-2.5 pr-1.5 py-1 rounded-md"
                            >
                              <span>{skill}</span>
                              <button 
                                onClick={() => handleRemoveSkill(skill)}
                                className="text-slate-400 hover:text-white hover:bg-white/10 rounded p-0.5"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))
                        )}
                      </div>

                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Add skill (e.g. Kubernetes, Python, Golang)"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          className="flex-1 bg-white/[0.03] border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.04] transition-all"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              const cleanTag = tagInput.trim();
                              if (cleanTag && !coreSkills.includes(cleanTag)) {
                                setCoreSkills([...coreSkills, cleanTag]);
                                setTagInput('');
                              }
                            }
                          }}
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            const cleanTag = tagInput.trim();
                            if (cleanTag && !coreSkills.includes(cleanTag)) {
                              setCoreSkills([...coreSkills, cleanTag]);
                              setTagInput('');
                            }
                          }}
                          className="px-4 py-2.5 text-xs font-sans uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl transition-colors shrink-0 cursor-pointer"
                        >
                          Add Node
                        </button>
                      </div>
                    </div>

                    {/* Paid Mentor toggle with custom layout */}
                    <div className="flex items-start gap-3 p-4 bg-purple-950/25 border border-purple-500/20 rounded-xl">
                      <input 
                        type="checkbox" 
                        id="mentor-chk"
                        checked={openToMentorship}
                        onChange={(e) => setOpenToMentorship(e.target.checked)}
                        className="mt-1 w-4 h-4 text-purple-600 bg-white/5 rounded border-white/10 focus:ring-purple-500"
                      />
                      <label 
                        htmlFor="mentor-chk"
                        className="text-xs text-purple-150 text-slate-300 leading-relaxed select-none cursor-pointer"
                      >
                        <span className="font-sans font-black text-purple-400 block text-[11px] uppercase tracking-wide">
                          🚀 Paid Academy Mentor Core
                        </span>
                        Open to acting as a compensation-rate Expert Technical Mentor for incoming Students and Freshers onboarded to the CareerAI grid.
                      </label>
                    </div>
                  </div>
                )}

                {/* Foot Buttons */}
                <div className="mt-8 flex justify-between border-t border-white/10 pt-5">
                  <button 
                    onClick={() => setStep(2)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-sans uppercase tracking-wider text-slate-450 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button 
                    onClick={handleFormSubmit}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.35)] transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <span>Finalize Trajectory</span>
                    <Sparkles className="w-4 h-4 text-white" />
                  </button>
                </div>
              </motion.div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
