import { LogIn, Compass, Terminal } from 'lucide-react';

interface NavbarProps {
  onSignInClick: () => void;
  onExploreFieldsClick: () => void;
  onResetToHome: () => void;
  className?: string;
}

export default function Navbar({ onSignInClick, onExploreFieldsClick, onResetToHome }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/10 px-8 py-4.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Section */}
        <button 
          onClick={onResetToHome}
          className="flex items-center gap-2 group focus:outline-none focus:ring-1 focus:ring-purple-500/50 rounded-lg p-1 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)] transition-all duration-300 group-hover:scale-105">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M2 20h20" />
              <path d="m12 11 3-3-3-3" />
              <path d="M12 11v9" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tighter text-white select-none font-sans uppercase">
            CAREER<span className="text-indigo-400">AI</span>
          </span>
        </button>

        {/* Links & Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          <button 
            onClick={onResetToHome}
            className="text-white/60 hover:text-white transition-colors duration-200 cursor-pointer font-medium"
          >
            Home
          </button>
          <a 
            href="#features" 
            className="text-white/60 hover:text-white transition-colors duration-200 cursor-pointer font-medium"
          >
            Features
          </a>
          <a 
            href="#about" 
            className="text-white/60 hover:text-white transition-colors duration-200 cursor-pointer font-medium"
          >
            About
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onExploreFieldsClick}
            className="px-4 py-2 rounded-full border border-cyan-500/50 text-cyan-400 bg-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:bg-cyan-500/10 transition-all text-xs font-semibold cursor-pointer flex items-center gap-2"
          >
            <Compass className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-45 transition-transform duration-300" />
            <span>🧭 Explore IT Fields</span>
          </button>

          <button 
            onClick={onSignInClick}
            className="text-white/80 hover:text-white text-xs font-semibold px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5 inline mr-1.5" />
            <span>Sign In</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
