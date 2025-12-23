
import React, { useEffect, useState } from 'react';

const Step2Loading: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1.2 : 100));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center animate-fadeIn">
      <div className="relative w-48 h-48 mb-10">
        {/* Animated Rings */}
        <div className="absolute inset-0 border-4 border-[#00ff88]/10 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-[#00ff88] rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-2 border-transparent border-b-[#ffd700] rounded-full animate-[spin_1.5s_linear_infinite_reverse]"></div>
        
        {/* Core Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-orbitron text-4xl font-black text-[#00ff88] neon-text">{Math.floor(progress)}%</span>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Status</span>
        </div>
      </div>

      <h3 className="font-orbitron text-2xl font-bold tracking-widest mb-4">
        SEARCHING <span className="text-[#ffd700]">DATABASE</span>...
      </h3>
      
      <div className="flex gap-1 justify-center">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className="w-2 h-8 bg-[#00ff88]/20 relative overflow-hidden"
          >
            <div 
              className="absolute bottom-0 left-0 w-full bg-[#00ff88] animate-[bounce_1s_infinite]" 
              style={{ animationDelay: `${i * 0.1}s`, height: `${20 + (i * 15)}%` }}
            ></div>
          </div>
        ))}
      </div>

      <div className="mt-8 font-mono text-xs text-gray-500 uppercase tracking-[0.3em]">
        Handshaking with server nodes...
      </div>
    </div>
  );
};

export default Step2Loading;
