
import React from 'react';
import { Shield } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Main Navbar */}
      <nav className="w-full border-b border-[#00ff88]/20 bg-black/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-orbitron font-black text-2xl tracking-tighter leading-none italic flex items-center gap-1">
              LOOT<span className="text-[#00ff88]">CREST</span>
            </span>
            <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Cyber-Injection Hub</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-xs font-mono uppercase tracking-widest">
          <div className="flex items-center gap-1 text-[#00ff88] font-light">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff88] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff88]"></span>
            </span>
            SECURE CONNECTION
          </div>
          <div className="flex items-center gap-1 text-yellow-500 font-light">
            <Shield className="w-3 h-3" />
            ENCRYPTION ACTIVE
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
