import React from 'react';
import { 
  Sparkles, 
  Award, 
  Cpu, 
  Terminal, 
  CheckCircle2, 
  Layers, 
  ChevronDown, 
  Github, 
  Linkedin, 
  ExternalLink,
  Zap,
  Activity,
  User
} from 'lucide-react';

interface CustomPortfolioData {
  fullName: string;
  collegeName: string;
  degree: string;
  gitHubUrl: string;
  linkedInUrl: string;
  avatarChoice: string;
  avatarUrl?: string;
  trainingTitle: string;
  trainingCompany: string;
  trainingDuration: string;
  trainingDescription: string;
}

interface PortfolioDisplayProps {
  portfolioData: CustomPortfolioData;
  onEdit: () => void;
  isArchGridOpen: boolean;
  setIsArchGridOpen: (val: boolean) => void;
}

export default function PortfolioDisplay({
  portfolioData,
  onEdit,
  isArchGridOpen,
  setIsArchGridOpen
}: PortfolioDisplayProps) {
  return (
    <div id="portfolio-display-wrapper" className="relative select-text selection:bg-indigo-505/25 select-text">
      
      {/* IN-PLACE PORTFOLIO MANAGER OVERLAY */}
      <button
        id="btn-trigger-edit-mode"
        type="button"
        onClick={onEdit}
        className="absolute top-4 right-4 z-20 px-3 py-1.5 bg-[#08f2f2]/10 hover:bg-[#08f2f2]/20 text-[#08f2f2] border border-[#08f2f2]/30 hover:border-[#08f2f2] rounded-lg text-[9px] font-mono uppercase tracking-widest font-black cursor-pointer transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(8,242,242,0.06)]"
        title="Modify Profile Data"
      >
        <Cpu className="w-3.5 h-3.5 text-[#08f2f2] animate-spin" style={{ animationDuration: '4s' }} />
        <span>EDIT PORTFOLIO PROTOCOL</span>
      </button>

      {/* IDENTITY HEADER & SOCIAL CORE ARCHITECTURE */}
      <div id="profile-identity-section" className="flex flex-col md:flex-row items-center gap-6 pb-6 border-b border-white/10 relative z-10 select-none">
        
        {/* Profile Avatar Frame with Pulsing Radial Orbit */}
        <div id="avatar-container" className="relative shrink-0">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 animate-spin blur-md opacity-40" style={{ animationDuration: '6s' }} />
          <div className="w-24 h-24 rounded-full bg-[#0a0a0f] border-2 border-cyan-400 p-1.5 relative flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)] overflow-hidden">
            <div className="w-full h-full rounded-full bg-gradient-to-b from-cyan-950/40 to-indigo-950/40 flex items-center justify-center border border-white/5 relative overflow-hidden">
              
              {portfolioData.avatarUrl ? (
                <img 
                  id="user-avatar-image"
                  src={portfolioData.avatarUrl} 
                  alt={portfolioData.fullName} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Safe fallback in case the image fails to load
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : null}

              {(!portfolioData.avatarUrl || !portfolioData.avatarUrl.trim()) && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0f]">
                  {portfolioData.avatarChoice === 'code_pilot' && <Terminal className="w-10 h-10 text-cyan-400 animate-pulse" />}
                  {portfolioData.avatarChoice === 'neural_weaver' && <Activity className="w-10 h-10 text-purple-405 animate-pulse" />}
                  {portfolioData.avatarChoice === 'cloud_architect' && <Layers className="w-10 h-10 text-amber-405 animate-pulse" />}
                  {portfolioData.avatarChoice === 'quantum_operative' && <Award className="w-10 h-10 text-rose-405 animate-pulse" />}
                </div>
              )}

              {/* Glowing pulse indicator */}
              <span className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-black shadow-[0_0_8px_#10b981] z-10" />
            </div>
          </div>
        </div>

        {/* Identity Details & Links */}
        <div id="identity-details-block" className="flex-1 text-center md:text-left space-y-1.5">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full select-none">
            <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span className="text-[9px] font-mono font-bold tracking-wider text-cyan-300 uppercase">Interactive Resident Node</span>
          </div>
          
          <h2 id="resident-display-name" className="text-2xl sm:text-3xl font-black text-white font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-200 select-text">
            {portfolioData.fullName}
          </h2>
          
          <p id="resident-sub-label" className="text-xs sm:text-sm text-cyan-405 font-mono tracking-wide select-text">
            Custom Calibrated Developer Path: IoT &amp; Systems Architect
          </p>

          {/* Networking Outbound Anchors */}
          <div id="outbound-networking-links" className="flex flex-wrap justify-center md:justify-start gap-3 mt-3 select-none">
            <a
              id="anchor-github"
              href={portfolioData.gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-white bg-white/5 hover:bg-white/10 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/40 px-3 py-1.5 rounded-lg transition-all duration-300 group/link shadow-md"
            >
              <Github className="w-4 h-4 text-slate-400 group-hover/link:text-white transition-colors" />
              <span>github/{portfolioData.gitHubUrl.replace(/https?:\/\/(www\.)?github\.com\//, '').split('/')[0] || 'link'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-505 group-hover/link:text-cyan-405 transition-colors" />
            </a>

            <a
              id="anchor-linkedin"
              href={portfolioData.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0077b5] bg-[#0077b5]/5 hover:bg-[#0077b5]/20 hover:text-cyan-300 border border-[#0077b5]/20 hover:border-cyan-500/40 px-3 py-1.5 rounded-lg transition-all duration-300 group/link shadow-md"
            >
              <Linkedin className="w-4 h-4 text-[#0077b5] group-hover/link:text-white transition-colors" />
              <span>linkedin/{portfolioData.linkedInUrl.replace(/https?:\/\/(www\.)?linkedin\.com\/(in\/)?/, '').split('/')[0] || 'link'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-505 group-hover/link:text-cyan-405 transition-colors" />
            </a>
          </div>
        </div>
      </div>

      {/* ACADEMIC FOUNDATION & INTERNSHIP TIMELINE GRID */}
      <div id="academic-internship-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-6 border-b border-white/10 relative z-10 selection:bg-indigo-500/20 selection:text-white pb-6">
        
        {/* Panel A: Educational Background */}
        <div id="panel-educational-bg" className="bg-[#0a0a0f]/80 rounded-xl border border-white/5 p-5 relative overflow-hidden group/panel">
          <div className="absolute top-0 right-0 w-20 h-[1px] bg-gradient-to-l from-indigo-500 to-transparent" />
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
              Academic Foundation
            </h3>
          </div>

          <div className="space-y-4">
            {/* Institutional Card */}
            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.05] relative hover:border-indigo-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-[10px] font-mono font-black text-indigo-300 uppercase tracking-widest">Institution node</h4>
                  <p id="college-display-name" className="text-sm font-bold text-white mt-1 select-text">
                    {portfolioData.collegeName}
                  </p>
                </div>
                <span id="degree-badge" className="text-[10px] bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono font-bold select-text">
                  {portfolioData.degree}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-3.5 pt-3 border-t border-white/[0.04] font-mono">
                <div>
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Current Status</span>
                  <span className="text-xs font-bold text-white mt-0.5 block">6th Semester Core</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block">average metric</span>
                  <span className="text-xs font-bold text-emerald-450 mt-0.5 block">8.42 CGPA Sync</span>
                </div>
              </div>
            </div>

            {/* Coursework Modules */}
            <div className="select-none">
              <h5 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">
                High-Priority Coursework Modules
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-center gap-2 p-2 bg-black/45 border border-white/5 rounded-lg text-xs hover:border-white/10 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="text-slate-300 font-medium">Data Structures &amp; Applications</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-black/45 border border-white/5 rounded-lg text-xs hover:border-white/10 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="text-slate-300 font-medium">Computer Organization</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Panel B: Internships & Training */}
        <div id="panel-internships-training" className="bg-[#0a0a0f]/80 rounded-xl border border-white/5 p-5 relative overflow-hidden group/panel">
          <div className="absolute top-0 right-0 w-20 h-[1px] bg-gradient-to-l from-cyan-500 to-transparent" />
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
              Internships &amp; Training
            </h3>
          </div>

          <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
            {/* User Input Dynamic Internship Log */}
            <div className="relative pl-7 group-hover/panel:translate-x-0.5 transition-transform duration-300">
              <span className="absolute left-[9px] top-1.5 w-2 h-2 rounded-full bg-cyan-400 ring-4 ring-cyan-400/10" />
              <div className="flex justify-between items-start">
                <div>
                  <h4 id="training-title" className="text-xs font-black text-white select-text">{portfolioData.trainingTitle}</h4>
                  <p id="training-company" className="text-[10px] text-cyan-405 font-mono mt-0.5 select-text">{portfolioData.trainingCompany}</p>
                </div>
                <span id="training-duration" className="text-[9px] font-mono text-slate-500 select-text">{portfolioData.trainingDuration}</span>
              </div>
              
              {/* Formatted dynamic highlights */}
              <div id="training-description" className="mt-2 text-[11px] leading-relaxed font-sans text-slate-300 select-text whitespace-pre-line bg-white/[0.01] border border-white/[0.04] rounded-lg p-3">
                {portfolioData.trainingDescription}
              </div>

              <div className="flex mt-3 gap-1.5 select-none font-mono">
                <span className="text-[8px] font-black uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-1.5 py-0.5 rounded">
                  React 19
                </span>
                <span className="text-[8px] font-black uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-1.5 py-0.5 rounded">
                  Tailwind CSS v4
                </span>
                <span className="text-[8px] font-black uppercase text-purple-400 bg-purple-400/10 border border-purple-400/20 px-1.5 py-0.5 rounded">
                  IoT Matrix
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CORE SKILLS COMPENDIUM */}
      <div id="skills-compendium-section" className="py-6 border-b border-white/10 relative z-10 select-none pb-6">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
            <Cpu className="w-4 h-4" />
          </div>
          <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
            Competency Skills Compendium
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Taxonomy Group 1 - Languages */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-3 bg-indigo-500 rounded-full" />
              01. Languages &amp; Core Runtimes
            </h4>
            <div className="flex flex-wrap gap-2">
              {['JavaScript', 'TypeScript', 'Embedded C', 'HTML5/CSS3'].map((lang) => (
                <span key={lang} className="text-xs bg-[#0a0a0f]/80 border border-white/5 px-3 py-1.5 rounded-lg text-slate-350 font-semibold hover:border-indigo-500/30 transition-colors">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Taxonomy Group 2 - Frameworks */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-3 bg-cyan-400 rounded-full" />
              02. Frameworks &amp; Libraries
            </h4>
            <div className="flex flex-wrap gap-2">
              {['React.js (Vite)', 'Tailwind CSS', 'Next.js Routing', 'Arduino Core'].map((fw) => (
                <span key={fw} className="text-xs bg-[#0a0a0f]/80 border border-white/5 px-3 py-1.5 rounded-lg text-slate-355 font-semibold hover:border-cyan-500/30 transition-colors">
                  {fw}
                </span>
              ))}
            </div>
          </div>

          {/* Taxonomy Group 3 - Tooling */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-3 bg-purple-500 rounded-full" />
              03. Tooling &amp; Protocols
            </h4>
            <div className="flex flex-wrap gap-2">
              {['Git/GitHub vcs', 'MQ-gas Systems', 'JSON Structures', 'LocalStorage Envs'].map((tool) => (
                <span key={tool} className="text-xs bg-[#0a0a0f]/80 border border-white/5 px-3 py-1.5 rounded-lg text-slate-355 font-semibold hover:border-purple-500/30 transition-colors">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED PROJECTS SHOWCASE */}
      <div id="featured-projects-section" className="py-6 border-b border-white/10 relative z-10 pb-6">
        <div className="flex items-center gap-2 mb-6 select-none">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
            <Terminal className="w-4 h-4" />
          </div>
          <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
            Featured Projects Showcase Matrix
          </h3>
        </div>

        <div className="bg-[#0a0a0f]/80 rounded-xl border border-[#22d3ee]/30 p-5 relative overflow-hidden group/project shadow-[0_0_20px_rgba(6,182,212,0.06)] hover:border-[#22d3ee]/60 transition-all duration-300">
          <div className="absolute top-0 right-0 text-[8px] font-mono font-black text-cyan-400 bg-cyan-400/10 border-l border-b border-cyan-400/20 px-3 py-1 uppercase rounded-bl select-none">
            FEATURED HARDWARE &amp; SMS CORE NODE
          </div>

          <div className="space-y-4">
            <div>
              <h4 id="project-title" className="text-base font-bold text-white uppercase font-sans tracking-wide select-text">
                Arduino-Based Fire &amp; Smoke Detection System
              </h4>
              <p id="project-category" className="text-[10px] text-slate-505 font-mono mt-0.5 select-none">
                Autonomous Environmental Safety Terminal (Hardware-Software Ingest)
              </p>
            </div>

            <p id="project-desc" className="text-xs text-slate-300 leading-relaxed font-sans text-left select-text">
              A comprehensive, high-reliability autonomous warning system integrated utilizing **Arduino Uno R4 WiFi**, specialized **MQ-series gas sensors**, and responsive **IR flame modules**. Engineered to run continuous real-time diagnostic checks utilizing cooperative **non-blocking millis() loop timers** to maintain sub-millisecond response latency. Features custom local **automatic alarm isolation filters** to minimize transient noise triggers, complete with hardware-controlled **integrated SMS alert triggers** channeled directly to network administration terminals.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 select-none">
              <a
                id="btn-project-source"
                href={portfolioData.gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono font-black text-white hover:text-cyan-300 bg-white/5 border border-white/10 hover:border-cyan-400 px-4 py-2 rounded-lg transition-all duration-200"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Source Code</span>
              </a>

              <a
                id="btn-wokwi-demo"
                href="https://wokwi.com/projects/382024734892461057"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono font-black text-cyan-400 hover:text-white bg-cyan-400/5 hover:bg-cyan-400/20 border border-cyan-400/30 hover:border-cyan-400 px-4 py-2 rounded-lg transition-all duration-200"
              >
                <Zap className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
                <span>Live Demo Prototype</span>
              </a>

              <button
                id="btn-architecture-collapse"
                type="button"
                onClick={() => setIsArchGridOpen(!isArchGridOpen)}
                className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-mono font-black uppercase text-slate-400 hover:text-white cursor-pointer px-2 py-1 hover:bg-white/5 rounded-md transition-all border border-transparent hover:border-white/5"
              >
                <span>View System Architecture Grid</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isArchGridOpen ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>
            </div>

            {isArchGridOpen && (
              <div id="architecture-grid-panel" className="mt-3 p-4 bg-black/85 border border-[#22d3ee]/20 rounded-lg text-left relative animate-fadeIn font-mono select-text">
                <div className="absolute top-2 right-2 text-[8px] text-cyan-400/50 select-none">V_01_SYS_GRID</div>
                <h5 className="text-[10px] font-black text-white uppercase tracking-widest mb-3.5 flex items-center gap-1.5 select-none">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  Hardware-Software Interface Topology Map
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                  {/* Inputs */}
                  <div className="p-2.5 bg-white/[0.01] border border-white/5 rounded">
                    <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-wider block mb-1 select-none">01. Inputs Array</span>
                    <ul className="space-y-1 text-[11px] text-slate-404">
                      <li>• MQ-2 Ingestion (CO/Gas)</li>
                      <li>• MQ-135 Air Core</li>
                      <li>• IR Fire Flame Registry</li>
                    </ul>
                  </div>

                  {/* Processing */}
                  <div className="p-2.5 bg-white/[0.01] border border-cyan-500/10 rounded">
                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider block mb-1 select-none">02. Core Processing</span>
                    <ul className="space-y-1 text-[11px] text-slate-404">
                      <li>• Arduino Uno R4 Control</li>
                      <li>• Real-Time millis() loop</li>
                      <li>• Isolation Filters logic</li>
                    </ul>
                  </div>

                  {/* Outputs */}
                  <div className="p-2.5 bg-white/[0.01] border border-white/5 rounded">
                    <span className="text-[9px] font-bold text-purple-400 uppercase tracking-wider block mb-1 select-none">03. Outputs Array</span>
                    <ul className="space-y-1 text-[11px] text-slate-404">
                      <li>• Loud alarm Buzzer</li>
                      <li>• 16x2 System Board</li>
                      <li>• Real-Time SMS Alert Ingest</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CREDENTIALS/ACHIEVEMENTS VAULT */}
      <div id="credentials-achievements-vault" className="pt-6 relative z-10 select-none">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
            <Award className="w-4 h-4" />
          </div>
          <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
            Credentials Vault &amp; Achievement Milestones
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Milestone 1 */}
          <div className="flex items-center gap-3.5 p-4 bg-black/50 border border-white/5 rounded-xl hover:border-cyan-500/20 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white font-sans uppercase">
                Sitaram Jindal Scholarship
              </h4>
              <p className="text-[10px] text-amber-400 font-mono mt-0.5">
                Distinguished Scholar Node
              </p>
            </div>
          </div>

          {/* Milestone 2 */}
          <div className="flex items-center gap-3.5 p-4 bg-black/50 border border-white/5 rounded-xl hover:border-cyan-500/20 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white font-sans uppercase">
                HackerRank Distinction
              </h4>
              <p className="text-[10px] text-cyan-400 font-mono mt-0.5">
                4★ Competitive Coding Badges
              </p>
            </div>
          </div>

          {/* Milestone 3 */}
          <div className="flex items-center gap-3.5 p-4 bg-[#6366f1]/5 border border-white/5 rounded-xl hover:border-[#6366f1]/25 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white font-sans uppercase">
                Institutional Merit Roll
              </h4>
              <p className="text-[10px] text-indigo-400 font-mono mt-0.5">
                Consistent Top 10% Academic Rank
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
