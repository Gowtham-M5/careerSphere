import React, { useState } from 'react';
import { Shield, Key, Mail, Sparkles, Terminal, Activity, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { supabase } from '../App';

interface GatewayAuthProps {
  onLoginSuccess: (email: string) => void;
}

export default function GatewayAuth({ onLoginSuccess }: GatewayAuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Strict email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Firebase Auth integration
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Pre-validations
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setErrorMsg('CRITICAL ERROR: Email field cannot be empty.');
      return;
    }

    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('CRITICAL ERROR: Invalid email structure format parsed.');
      return;
    }

    if (!password) {
      setErrorMsg('CRITICAL ERROR: Security cipher password is required.');
      return;
    }

    // Enforce password constraint
    if (password.length < 5) {
      setErrorMsg('Password must be between 5 and 10 characters long.');
      return;
    }

    if (isLogin) {
      supabase.auth.signInWithPassword({ email: trimmedEmail, password })
        .then(({ data, error }) => {
          if (error) {
            setErrorMsg(`ACCESS SHIELDED: ${error.message}`);
          } else {
            setSuccessMsg('DECRYPT SUCCESSFUL. Routing to dashboard track...');
            setTimeout(() => {
              onLoginSuccess(trimmedEmail);
            }, 800);
          }
        })
        .catch((error: any) => {
          setErrorMsg(`ACCESS SHIELDED: ${error.message}`);
        });
    } else {
      supabase.auth.signUp({ email: trimmedEmail, password })
        .then(({ data, error }) => {
          if (error) {
            setErrorMsg(`CRITICAL WARNING: ${error.message}`);
          } else {
            setSuccessMsg('SECURE IDENTITY COMMITTED. Writing profile structures...');
            setTimeout(() => {
              onLoginSuccess(trimmedEmail);
            }, 1000);
          }
        })
        .catch((error: any) => {
          setErrorMsg(`CRITICAL WARNING: ${error.message}`);
        });
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative bg-[#0a0a0f] overflow-hidden select-none">
      
      {/* Background neon atmospheric details */}
      <div className="absolute top-[10%] left-[15%] w-[400px] h-[400px] bg-purple-500/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] bg-cyan-500/[0.04] rounded-full blur-[140px] pointer-events-none" />

      {/* Cyberpunk centered auth card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-[#0b0c13]/75 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-8 sm:p-10 shadow-[0_0_50px_rgba(168,85,247,0.1)] relative overflow-hidden"
      >
        {/* Subtle decorative lights */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
        <div className="absolute bottom-0 right-0 text-[8px] font-mono text-purple-400/30 p-2.5">
          AUTH_SYSTEM_V4.22
        </div>

        {/* Brand System Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/35 text-purple-400 mb-2 shadow-[0_0_15px_rgba(168,85,247,0.15)] animate-pulse">
            <Shield className="w-6 h-6 text-purple-400" />
          </div>
          <h2 className="text-xl font-black tracking-widest text-white uppercase font-orbitron">
            {isLogin ? 'SYSTEM ACCESS GATE' : 'IDENTITY VERIFICATION REGISTER'}
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            {isLogin 
              ? 'Provide authentication sequence keys to connect.' 
              : 'Register secure credentials to assign your node.'
            }
          </p>
        </div>

        {/* Tab switch control */}
        <div className="grid grid-cols-2 bg-black/60 rounded-xl p-1 border border-white/5 mb-6">
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`py-2 text-[11px] font-mono font-bold tracking-widest uppercase rounded-lg transition-all cursor-pointer ${
              isLogin 
                ? 'bg-purple-500/15 border border-purple-500/35 text-purple-300 shadow-md' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            LOG IN
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`py-2 text-[11px] font-mono font-bold tracking-widest uppercase rounded-lg transition-all cursor-pointer ${
              !isLogin 
                ? 'bg-purple-500/15 border border-purple-500/35 text-purple-300 shadow-md' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            SIGN UP
          </button>
        </div>

        {/* Error and Success Display alerts */}
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 font-mono flex items-start gap-2 select-text"
          >
            <Activity className="w-4 h-4 text-red-500 shrink-0 mt-0.5 animate-pulse" />
            <span>{errorMsg}</span>
          </motion.div>
        )}

        {successMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-400 font-mono flex items-start gap-2 select-text"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 animate-bounce" />
            <span>{successMsg}</span>
          </motion.div>
        )}

        {/* Authentication submission Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          
          {/* Email input field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black flex items-center justify-between">
              <span>01. Email Reference Link</span>
              <span className="text-purple-400 font-bold">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-email-field"
                type="text"
                placeholder="developer@careerai.net"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/55 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
              />
            </div>
            <p className="text-[9px] font-mono text-slate-500">
              Identity verification requires parsing a valid email layout string structure.
            </p>
          </div>

          {/* Password input field with maxLength 10 restriction */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-black flex items-center justify-between">
              <span>Password (5 - 10 Characters)</span>
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-password-field"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                maxLength={10}
                className="w-full bg-black/55 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 rounded-xl pl-11 pr-11 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white p-1 rounded cursor-pointer"
                title={showPassword ? 'Hide Password matrix' : 'Decrypt Password matrix'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Glowing cyberpunk confirmation button */}
          <button
            id="auth-submit-btn"
            type="submit"
            className="w-full py-3.5 mt-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 font-semibold tracking-widest border border-purple-500/40 hover:border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.1)] hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:scale-[1.01] transition-all duration-300 font-orbitron text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <Terminal className="w-4 h-4" />
            <span>{isLogin ? 'ESTABLISH SECURE LINK' : 'INITIALIZE VERIFIED CELL'}</span>
          </button>
        </form>

        {/* Digital footprint footer */}
        <div className="mt-8 pt-5 border-t border-white/5 text-[9px] font-mono text-slate-500 flex justify-between">
          <span className="text-emerald-400">✓ CELL INTEGRITY VALID</span>
          <span>STRICT CONFIG ACTIVE</span>
        </div>

      </motion.div>
    </div>
  );
}
