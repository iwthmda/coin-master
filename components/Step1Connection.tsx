
import React, { useState, useEffect } from 'react';
import { ChevronRight, Zap, Apple, AlertCircle } from 'lucide-react';
import { Platform } from '../types';
import { SOUNDS } from '../constants';

interface Props {
  onConnect: (username: string, platform: Platform) => void;
  playSound: (type: keyof typeof SOUNDS) => void;
}

const AndroidIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M17.5 8a5.5 5.5 0 1 0-11 0" />
    <path d="M12 13V8" />
    <path d="M9 13v4" />
    <path d="M15 13v4" />
    <path d="M7 9l-1.5-2" />
    <path d="M17 9l1.5-2" />
    <rect width="14" height="10" x="5" y="11" rx="2" />
  </svg>
);

const Step1Connection: React.FC<Props> = ({ onConnect, playSound }) => {
  const [username, setUsername] = useState('');
  const [platform, setPlatform] = useState<Platform>('iOS');
  const [error, setError] = useState<string | null>(null);
  const [isTouched, setIsTouched] = useState(false);

  const validateUsername = (val: string) => {
    if (!val) return "USERNAME REQUIRED TO ESTABLISH LINK";
    if (val.length < 3) return "TOO SHORT! NEED AT LEAST 3 CHARACTERS";
    if (val.length > 20) return "TOO LONG! MAXIMUM 20 CHARACTERS";
    if (!/^[a-zA-Z0-9_]+$/.test(val)) return "ONLY LETTERS, NUMBERS & UNDERSCORES ALLOWED";
    return null;
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUsername(val);
    if (isTouched) {
      const err = validateUsername(val);
      setError(err);
      if (err && !error) playSound('TICK');
    } else if (val.length > 0) {
      // Clear error immediately if user starts typing after a previous error
      setError(null);
    }
  };

  const handleBlur = () => {
    setIsTouched(true);
    setError(validateUsername(username));
  };

  const handlePlatformChange = (p: Platform) => {
    setPlatform(p);
    playSound('CLICK');
  };

  const handleDeploy = () => {
    // Play interaction sound as requested
    playSound('CLICK');
    
    const err = validateUsername(username);
    if (err) {
      setError(err);
      setIsTouched(true);
      playSound('ALERT');
      return;
    }
    onConnect(username, platform);
  };

  const hasError = isTouched && !!error;

  return (
    <div className="animate-fadeIn space-y-8">
      {/* Game Branding Header */}
      <div className="flex flex-col items-center justify-center text-center space-y-4 mb-8">
        <div className="relative">
          <h1 className="font-orbitron flex flex-col items-center tracking-tighter leading-tight italic">
            <div className="text-4xl md:text-7xl font-black">
              <span className="text-white">COIN</span>
              <span className="text-[#ffd700] drop-shadow-[0_0_20px_rgba(255,215,0,0.6)]"> MASTER</span>
            </div>
            <div className="text-2xl md:text-4xl font-black mt-[-5px]">
              <span className="text-[#00ff88] neon-text">FREE SPINS & COINS</span>
            </div>
            <div className="text-xl md:text-3xl font-bold tracking-[0.3em] uppercase text-white/90 mt-1">
              GENERATOR
            </div>
          </h1>
          <div className="flex flex-col items-center gap-2 mt-6">
            <div className="flex items-center justify-center gap-2">
              <div className={`h-px w-8 transition-colors duration-500 ${hasError ? 'bg-red-500' : 'bg-[#00ff88]'}`}></div>
              <span className={`font-mono text-sm md:text-base tracking-[0.5em] uppercase font-bold transition-colors duration-500 ${hasError ? 'text-red-500' : 'text-[#00ff88]'}`}>
                {hasError ? 'CORRECTION NEEDED' : 'SECURE REWARDS HUB'}
              </span>
              <div className={`h-px w-8 transition-colors duration-500 ${hasError ? 'bg-red-500' : 'bg-[#00ff88]'}`}></div>
            </div>
            
            {/* Status Line Moved Here */}
            {!hasError && (
              <div className="animate-fadeIn">
                <span className="text-[9px] md:text-[11px] font-mono text-gray-400 tracking-[0.2em] uppercase">
                  DAILY UPDATE: <span className="text-white font-bold">December 22, 2025</span> • STATUS: <span className="text-[#00ff88] font-bold">🟢 ONLINE</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`bg-black/60 border rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,255,136,0.1)] relative overflow-hidden transition-all duration-500 ${hasError ? 'border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.2)]' : 'border-[#00ff88]/30'}`}>
        {/* Subtle tech background pattern */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `radial-gradient(${hasError ? '#ef4444' : '#00ff88'} 0.5px, transparent 0.5px)`, backgroundSize: '20px 20px' }}></div>
        
        <div className="text-center mb-10 relative z-10">
          <h2 className="font-orbitron text-2xl md:text-3xl font-black text-white mb-2 tracking-tight uppercase">
            CONNECT <span className={`transition-colors duration-500 ${hasError ? 'text-red-500 shadow-[0_0_10px_#ef4444]' : 'text-[#00ff88] neon-text'}`}>TERMINAL</span>
          </h2>
          <p className="text-gray-400 font-medium max-w-lg mx-auto text-sm md:text-base">
            {hasError ? 'SYSTEM REQUIRES VALID INPUT. PLEASE UPDATE YOUR USERNAME BELOW.' : 'ENTER YOUR GAME USERNAME TO BEGIN THE SECURE RESOURCE BALANCING SEQUENCE.'}
          </p>
        </div>

        <div className="space-y-8 max-w-lg mx-auto relative z-10">
          {/* Username Field */}
          <div className="relative group">
            <div className="flex items-center justify-between mb-2 ml-1">
              <label className={`flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors duration-500 ${hasError ? 'text-red-500' : 'text-[#00ff88]'}`}>
                <Zap className={`w-3 h-3 fill-current ${hasError ? 'animate-pulse' : ''}`} />
                IDENTITY UPLINK / USERNAME
              </label>
              {hasError && (
                <span className="flex items-center gap-1 text-[9px] font-mono text-red-500 font-bold animate-fadeIn">
                  <AlertCircle className="w-3 h-3" />
                  {error}
                </span>
              )}
            </div>
            <input
              type="text"
              value={username}
              onChange={handleUsernameChange}
              onBlur={handleBlur}
              placeholder="ENTER USERNAME"
              className={`w-full bg-black/40 border rounded-lg py-4 px-6 text-xl font-mono text-white placeholder-gray-700 focus:outline-none transition-all shadow-inner ${
                hasError 
                ? 'border-red-500 focus:ring-1 focus:ring-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                : 'border-[#00ff88]/20 focus:border-[#00ff88] focus:ring-1 focus:ring-[#00ff88]'
              }`}
            />
          </div>

          {/* Platform Selector */}
          <div>
            <label className="block text-[10px] font-mono text-[#00ff88] uppercase tracking-[0.2em] mb-4 ml-1">
              TARGET DEPLOYMENT SYSTEM / OS ARCHITECTURE
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handlePlatformChange('iOS')}
                className={`flex items-center justify-center gap-3 py-4 rounded-lg border transition-all relative overflow-hidden group/btn ${
                  platform === 'iOS' 
                  ? 'bg-[#00ff88]/10 border-[#00ff88] text-[#00ff88] shadow-[0_0_20px_rgba(0,255,136,0.2)]' 
                  : 'bg-black/20 border-white/10 text-gray-500 hover:border-white/30'
                }`}
              >
                <Apple className={`w-6 h-6 transition-all ${platform === 'iOS' ? 'drop-shadow-[0_0_8px_rgba(0,255,136,0.8)]' : ''}`} />
                <span className="font-bold tracking-widest text-sm uppercase">iOS</span>
                {platform === 'iOS' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#00ff88] animate-pulse"></div>}
              </button>
              <button
                onClick={() => handlePlatformChange('Android')}
                className={`flex items-center justify-center gap-3 py-4 rounded-lg border transition-all relative overflow-hidden group/btn ${
                  platform === 'Android' 
                  ? 'bg-[#00ff88]/10 border-[#00ff88] text-[#00ff88] shadow-[0_0_20px_rgba(0,255,136,0.2)]' 
                  : 'bg-black/20 border-white/10 text-gray-500 hover:border-white/30'
                }`}
              >
                <AndroidIcon className={`w-6 h-6 transition-all ${platform === 'Android' ? 'drop-shadow-[0_0_8px_rgba(0,255,136,0.8)]' : ''}`} />
                <span className="font-bold tracking-widest text-sm uppercase">Android</span>
                {platform === 'Android' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#00ff88] animate-pulse"></div>}
              </button>
            </div>
          </div>

          {/* Action Button */}
          <button
            disabled={!username.trim() && !isTouched}
            onClick={handleDeploy}
            onMouseEnter={() => !hasError && username.trim() && playSound('TICK')}
            className={`w-full group relative flex items-center justify-center gap-3 py-5 rounded-lg overflow-hidden transition-all shadow-[0_10px_30px_rgba(0,0,0,0.3)] ${
              (!username.trim() && !isTouched)
              ? 'bg-gray-800 cursor-not-allowed text-gray-500' 
              : hasError
                ? 'bg-red-500/20 border border-red-500 text-red-500 animate-pulse'
                : 'bg-[#00ff88] text-black hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_30px_rgba(0,255,136,0.4)]'
            }`}
          >
            <div className={`absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 ${hasError ? 'bg-red-500/20' : 'bg-white/20'}`}></div>
            <span className="font-orbitron font-black text-xl tracking-wider uppercase">
              {hasError ? 'UPDATE IDENTITY' : 'Initiate Connection / Deploy'}
            </span>
            <ChevronRight className={`w-6 h-6 group-hover:translate-x-1 transition-transform ${hasError ? 'text-red-500' : ''}`} />
          </button>

          <div className="flex justify-center gap-6 pt-4 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            <span className={hasError ? 'text-red-900' : ''}>BIT-SECURE</span>
            <span className={hasError ? 'text-red-900' : ''}>DATA-LINK v4.2</span>
            <span className={hasError ? 'text-red-900' : ''}>PROXY_NODE_3</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1Connection;
