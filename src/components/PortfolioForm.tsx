import React from 'react';
import { Terminal, Cpu, Layers, Award, Activity } from 'lucide-react';

interface PortfolioFormProps {
  formName: string;
  setFormName: (val: string) => void;
  formCollege: string;
  setFormCollege: (val: string) => void;
  formDegree: string;
  setFormDegree: (val: string) => void;
  formGitHub: string;
  setFormGitHub: (val: string) => void;
  formLinkedIn: string;
  setFormLinkedIn: (val: string) => void;
  formAvatarChoice: string;
  setFormAvatarChoice: (val: string) => void;
  formAvatarUrl: string;
  setFormAvatarUrl: (val: string) => void;
  formTrainingTitle: string;
  setFormTrainingTitle: (val: string) => void;
  formTrainingCompany: string;
  setFormTrainingCompany: (val: string) => void;
  formTrainingDuration: string;
  setFormTrainingDuration: (val: string) => void;
  formTrainingDescription: string;
  setFormTrainingDescription: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function PortfolioForm({
  formName,
  setFormName,
  formCollege,
  setFormCollege,
  formDegree,
  setFormDegree,
  formGitHub,
  setFormGitHub,
  formLinkedIn,
  setFormLinkedIn,
  formAvatarChoice,
  setFormAvatarChoice,
  formAvatarUrl,
  setFormAvatarUrl,
  formTrainingTitle,
  setFormTrainingTitle,
  formTrainingCompany,
  setFormTrainingCompany,
  formTrainingDuration,
  setFormTrainingDuration,
  formTrainingDescription,
  setFormTrainingDescription,
  onSubmit
}: PortfolioFormProps) {
  return (
    <div id="portfolio-form-container" className="relative z-10 max-w-2xl mx-auto space-y-6 select-text selection:bg-cyan-500/20">
      
      {/* Visual Section Header */}
      <div id="portfolio-form-header" className="flex items-center gap-3.5 pb-5 border-b border-white/10 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/35 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] animate-pulse">
          <Terminal className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h2 id="intake-title" className="text-lg font-orbitron font-extrabold text-white tracking-widest uppercase">
            PORTFOLIO STRUCTURE INTAKE
          </h2>
          <p id="intake-subtitle" className="text-xs text-slate-405 font-mono">
            Bind your dynamic educational, social, and internship vectors to your credentials.
          </p>
        </div>
      </div>

      <form id="portfolio-intake-form" onSubmit={onSubmit} className="space-y-6 text-left">
        
        {/* Row 1: Core System Identity */}
        <div id="section-core-identity" className="space-y-4 bg-black/35 rounded-2xl border border-white/5 p-5">
          <h3 className="text-xs font-orbitron font-black text-cyan-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            01. CORE SYSTEM IDENTITY
          </h3>
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-bold">Full Name Credentials</label>
            <input
              id="input-full-name"
              type="text"
              placeholder="Gowtham M."
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
              required
            />
          </div>
        </div>

        {/* Row 2: Academic Core */}
        <div id="section-academic-core" className="space-y-4 bg-black/35 rounded-2xl border border-white/5 p-5 font-mono">
          <h3 className="text-xs font-orbitron font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
            02. INSTITUTIONAL &amp; DEGREES VECTOR
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase text-slate-400 font-bold">College / University Name</label>
              <input
                id="input-college-name"
                type="text"
                placeholder="Vidyavardhaka College of Engineering (VVCE)"
                value={formCollege}
                onChange={(e) => setFormCollege(e.target.value)}
                className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
                required
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase text-slate-400 font-bold">Degree / Specialization</label>
              <input
                id="input-degree"
                type="text"
                placeholder="B.E. Computer Science &amp; Engineering"
                value={formDegree}
                onChange={(e) => setFormDegree(e.target.value)}
                className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
                required
              />
            </div>
          </div>
        </div>

        {/* Row 3: Professional Outbound Links */}
        <div id="section-social-links" className="space-y-4 bg-black/35 rounded-2xl border border-white/5 p-5 font-mono">
          <h3 className="text-xs font-orbitron font-black text-cyan-400 tracking-widest uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            03. NETWORKING ANCHORS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase text-slate-400 font-bold">GitHub Portfolio URL</label>
              <input
                id="input-github"
                type="url"
                placeholder="https://github.com/developer-name"
                value={formGitHub}
                onChange={(e) => setFormGitHub(e.target.value)}
                className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
                required
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase text-slate-400 font-bold">LinkedIn Profile URL</label>
              <input
                id="input-linkedin"
                type="url"
                placeholder="https://linkedin.com/in/developer-name"
                value={formLinkedIn}
                onChange={(e) => setFormLinkedIn(e.target.value)}
                className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
                required
              />
            </div>
          </div>
        </div>

        {/* Row 4: Avatar Selector */}
        <div id="section-avatar-selection" className="space-y-4 bg-black/35 rounded-2xl border border-white/5 p-5 font-mono">
          <h3 className="text-xs font-orbitron font-black text-indigo-400 tracking-widest uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
            04. CYBER AVATAR REPRESENTATION
          </h3>

          <div className="space-y-3">
            <label className="text-[10px] uppercase text-slate-400 font-bold">Choose a Digital Specialization Avatar Node</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Code Pilot */}
              <button
                type="button"
                onClick={() => setFormAvatarChoice('code_pilot')}
                className={`p-3 bg-black/40 border rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  formAvatarChoice === 'code_pilot' 
                    ? 'border-cyan-500 bg-cyan-500/5 shadow-[0_0_10px_rgba(6,182,212,0.15)] text-cyan-400' 
                    : 'border-white/5 text-slate-500 hover:border-white/10'
                }`}
              >
                <Terminal className="w-5 h-5 text-cyan-450" />
                <span className="text-[9px] uppercase font-bold">CODE PILOT</span>
              </button>

              {/* Neural Weaver */}
              <button
                type="button"
                onClick={() => setFormAvatarChoice('neural_weaver')}
                className={`p-3 bg-black/40 border rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  formAvatarChoice === 'neural_weaver' 
                    ? 'border-purple-500 bg-purple-500/5 shadow-[0_0_10px_rgba(168,85,247,0.15)] text-purple-400' 
                    : 'border-white/5 text-slate-500 hover:border-white/10'
                }`}
              >
                <Activity className="w-5 h-5 text-purple-450" />
                <span className="text-[9px] uppercase font-bold">NEURAL SENSOR</span>
              </button>

              {/* Mesh Architect */}
              <button
                type="button"
                onClick={() => setFormAvatarChoice('cloud_architect')}
                className={`p-3 bg-black/40 border rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  formAvatarChoice === 'cloud_architect' 
                    ? 'border-amber-500 bg-amber-500/5 shadow-[0_0_10px_rgba(245,158,11,0.15)] text-amber-400' 
                    : 'border-white/5 text-slate-500 hover:border-white/10'
                }`}
              >
                <Layers className="w-5 h-5 text-amber-450" />
                <span className="text-[9px] uppercase font-bold">MESH ARCHITECT</span>
              </button>

              {/* Quantum Operator */}
              <button
                type="button"
                onClick={() => setFormAvatarChoice('quantum_operative')}
                className={`p-3 bg-black/40 border rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  formAvatarChoice === 'quantum_operative' 
                    ? 'border-rose-500 bg-rose-500/5 shadow-[0_0_10px_rgba(244,63,94,0.15)] text-rose-450' 
                    : 'border-white/5 text-slate-500 hover:border-white/10'
                }`}
              >
                <Award className="w-5 h-5 text-rose-450" />
                <span className="text-[9px] uppercase font-bold">QUANTUM CORE</span>
              </button>
            </div>

            <div className="space-y-1.5 pt-2">
              <label className="text-[10px] uppercase text-slate-400 font-bold">Or Feed Custom Image Avatar Link (Optional)</label>
              <input
                id="input-avatar-url"
                type="url"
                placeholder="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
                value={formAvatarUrl}
                onChange={(e) => setFormAvatarUrl(e.target.value)}
                className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Row 5: Training Block */}
        <div id="section-training-details" className="space-y-4 bg-black/35 rounded-2xl border border-white/5 p-5 font-mono">
          <h3 className="text-xs font-orbitron font-black text-cyan-400 tracking-widest uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            05. PROFESSIONAL INTERNSHIP &amp; COURSES LOGS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase text-slate-400 font-bold">Training Assignment / Title</label>
              <input
                id="input-training-title"
                type="text"
                placeholder="Full-Stack Application Trainee"
                value={formTrainingTitle}
                onChange={(e) => setFormTrainingTitle(e.target.value)}
                className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
                required
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase text-slate-400 font-bold">Host Company / Organization</label>
              <input
                id="input-training-company"
                type="text"
                placeholder="Vidyavardhaka Technical Center"
                value={formTrainingCompany}
                onChange={(e) => setFormTrainingCompany(e.target.value)}
                className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase text-slate-400 font-bold">Duration (e.g., Jan 2026 - Present)</label>
            <input
              id="input-training-duration"
              type="text"
              placeholder="Jan 2026 - Present"
              value={formTrainingDuration}
              onChange={(e) => setFormTrainingDuration(e.target.value)}
              className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase text-slate-400 font-bold">Assignments deep-dive achievements</label>
            <textarea
              id="input-training-desc"
              rows={4}
              placeholder="• Designed and implemented full-stack career pipeline nodes with React overlay layouts.&#10;• Constructed offline-first state persistence adapters using client-side store systems."
              value={formTrainingDescription}
              onChange={(e) => setFormTrainingDescription(e.target.value)}
              className="w-full bg-black/60 border border-white/10 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all resize-none font-sans"
              required
            />
          </div>
        </div>

        {/* Submission Button */}
        <div id="form-submit-block" className="pt-2">
          <button
            id="btn-publish-portfolio"
            type="submit"
            className="w-full py-4 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/35 text-cyan-300 font-bold tracking-widest border border-cyan-500/40 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] cursor-pointer transition-all duration-300 font-orbitron text-xs flex justify-center items-center gap-2"
          >
            <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>SAVE &amp; PUBLISH RESIDENT PORTFOLIO</span>
          </button>
        </div>

      </form>
    </div>
  );
}
