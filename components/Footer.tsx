
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/5 bg-black/80 px-8 py-10 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div className="space-y-4 max-w-xs">
          <span className="font-orbitron font-black text-xl tracking-tighter italic">
            LOOT<span className="text-[#00ff88]">CREST</span>
          </span>
          <p className="text-xs text-gray-500 font-medium leading-relaxed uppercase tracking-wider">
            LootCrest is a high-speed injection gateway providing secure resource balancing for gamers worldwide.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12">
          <div>
            <h5 className="text-[10px] font-mono font-bold text-[#00ff88] uppercase tracking-[0.3em] mb-4">Protocols</h5>
            <ul className="space-y-2 text-xs text-gray-500 font-mono uppercase">
              <li className="hover:text-white cursor-pointer transition-colors">Anti-Ban v8</li>
              <li className="hover:text-white cursor-pointer transition-colors">SSL Tunnel</li>
              <li className="hover:text-white cursor-pointer transition-colors">Proxy Chain</li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-mono font-bold text-[#00ff88] uppercase tracking-[0.3em] mb-4">Legal</h5>
            <ul className="space-y-2 text-xs text-gray-500 font-mono uppercase">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[10px] font-mono text-gray-700 uppercase tracking-widest">
          © 2024 LootCrest Systems. All rights reserved. Not affiliated with Moon Active.
        </p>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-[#00ff88] transition-colors cursor-pointer group">
            <div className="w-4 h-4 bg-gray-700 group-hover:bg-[#00ff88] transition-colors rounded-sm"></div>
          </div>
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-[#00ff88] transition-colors cursor-pointer group">
            <div className="w-4 h-4 bg-gray-700 group-hover:bg-[#00ff88] transition-colors rounded-sm"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
