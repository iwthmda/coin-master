
import React, { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle, ArrowRight, Loader2, Lock, Gift, Sparkles } from 'lucide-react';
import { SOUNDS } from '../constants';

interface Props {
  playSound: (type: keyof typeof SOUNDS) => void;
}

const Step5Verification: React.FC<Props> = ({ playSound }) => {
  const [timeLeft, setTimeLeft] = useState(300);
  const [status, setStatus] = useState<'idle' | 'executing'>('idle');
  const LOCKER_URL = 'https://bbf1.xyz/cl/i/2lkjxl';

  useEffect(() => {
    if (timeLeft <= 0 || status !== 'idle') return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, status]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleVerify = () => {
    if (status !== 'idle') return;
    
    // Immediate response
    playSound('CLICK');
    playSound('SUCCESS');
    setStatus('executing');
    
    // Lightning fast redirection for high-performance feel
    setTimeout(() => {
      window.location.href = LOCKER_URL;
    }, 300);
  };

  const isUrgent = timeLeft <= 30;

  return (
    <div className="animate-fadeIn max-w-2xl mx-auto relative">
      {/* Background Pulse Effect */}
      <div className={`absolute inset-0 -z-10 blur-[100px] transition-colors duration-1000 ${isUrgent ? 'bg-emerald-500/15' : 'bg-[#00ff88]/5'}`}></div>

      <div className={`bg-black/80 border ${isUrgent ? 'border-[#00ff88]/60 shadow-[0_0_80px_rgba(0,255,136,0.2)]' : 'border-[#00ff88]/30 shadow-[0_0_80px_rgba(0,255,136,0.1)]'} rounded-2xl p-8 md:p-12 text-center relative overflow-hidden transition-all duration-500 backdrop-blur-xl`}>
        
        {/* Animated Scan Line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00ff88] to-transparent animate-[scan_3s_linear_infinite]"></div>

        <div className={`inline-flex p-5 ${isUrgent ? 'bg-[#00ff88]/10 border-[#00ff88]/20' : 'bg-[#00ff88]/10 border-[#00ff88]/20'} rounded-full border mb-8 transition-colors duration-500 relative group`}>
          <div className={`absolute inset-0 rounded-full blur-xl animate-pulse ${isUrgent ? 'bg-[#00ff88]/30' : 'bg-[#00ff88]/20'}`}></div>
          {status === 'executing' ? (
            <div className="relative z-10">
              <Gift className="w-12 h-12 text-[#ffd700] animate-bounce" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-[#00ff88] animate-pulse" />
            </div>
          ) : (
            <ShieldAlert className={`w-12 h-12 relative z-10 ${isUrgent ? 'text-[#00ff88] animate-pulse' : 'text-[#00ff88]'}`} />
          )}
        </div>

        <h2 className="font-orbitron text-3xl md:text-5xl font-black mb-4 tracking-tight leading-tight uppercase">
          {status === 'executing' ? 'Redirecting' : 'Human'} <span className={`${isUrgent ? 'text-[#00ff88]' : 'text-[#ffd700]'} neon-text transition-colors duration-500`}>{status === 'executing' ? 'Payload' : 'Verification'}</span>
        </h2>
        
        <p className="text-gray-400 mb-10 max-w-md mx-auto leading-relaxed text-sm md:text-base uppercase font-medium tracking-wide">
          {status === 'executing' 
            ? 'Handshake successful. Establishing secure link to reward gateway...'
            : 'THE RESOURCES HAVE BEEN INJECTED INTO THE GLOBAL NODE. COMPLETE THE FINAL HANDSHAKE TO RELEASE THEM TO YOUR ACCOUNT.'}
        </p>

        {status === 'idle' && (
          <div className={`bg-white/5 rounded-xl p-6 mb-10 inline-block border ${isUrgent ? 'border-[#00ff88]/40' : 'border-white/10'} transition-colors duration-500`}>
            <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2">Session Integrity Timeout</span>
            <span className={`font-orbitron text-4xl font-bold ${isUrgent ? 'text-[#00ff88] scale-110' : 'text-[#00ff88]'} tracking-widest inline-block transition-all duration-500`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        )}

        <button
          onClick={handleVerify}
          disabled={status !== 'idle'}
          onMouseEnter={() => status === 'idle' && playSound('TICK')}
          className={`group relative w-full flex items-center justify-center gap-4 py-6 rounded-xl bg-gradient-to-r from-[#00ff88] to-emerald-500 text-black font-black font-orbitron text-2xl tracking-widest shadow-[0_15px_40px_rgba(0,255,136,0.3)] transition-all ${
            status !== 'idle' 
            ? 'opacity-50 cursor-wait' 
            : 'hover:scale-[1.03] active:scale-[0.97] hover:shadow-[0_0_50px_rgba(0,255,136,0.5)]'
          } ${isUrgent && status === 'idle' ? 'animate-urgent-glow ring-2 ring-[#00ff88]/30' : ''}`}
        >
          {status === 'executing' ? (
            <>
              <Loader2 className="w-8 h-8 animate-spin" />
              SYNCHRONIZING...
            </>
          ) : (
            <>
              <Lock className="w-6 h-6" />
              CLAIM REWARDS
              <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </>
          )}
        </button>

        <div className="mt-12 space-y-4">
          <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">
            <CheckCircle className={`w-3 h-3 ${isUrgent ? 'text-[#00ff88]' : 'text-[#00ff88]'}`} />
            GATEWAY STATUS: {status === 'idle' ? 'LOCKED' : 'OPENING'}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(400px); opacity: 0; }
        }
      `}} />
    </div>
  );
};

export default Step5Verification;
