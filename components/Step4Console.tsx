
import React, { useState, useEffect, useRef } from 'react';
import { CONSOLE_LOGS, SOUNDS } from '../constants';
import { Terminal } from 'lucide-react';

interface Props {
  onComplete: () => void;
  playSound: (type: keyof typeof SOUNDS) => void;
}

const Step4Console: React.FC<Props> = ({ onComplete, playSound }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    let currentLine = 0;
    const logsArray = CONSOLE_LOGS || [];
    
    const interval = setInterval(() => {
      if (currentLine < logsArray.length) {
        const nextLog = logsArray[currentLine];
        if (nextLog !== undefined) {
          setLogs(prev => [...prev, nextLog]);
          playSound('TICK');
        }
        currentLine++;
      } else {
        clearInterval(interval);
        if (!completedRef.current) {
          completedRef.current = true;
          // Small delay before transition to allow user to read the last log
          setTimeout(onComplete, 1000);
        }
      }
    }, 300);

    return () => clearInterval(interval);
  }, [onComplete, playSound]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="animate-fadeIn w-full">
      <div className="bg-[#0a0a0a] border border-[#00ff88]/40 rounded-lg overflow-hidden shadow-[0_0_60px_rgba(0,255,136,0.15)]">
        <div className="bg-[#111] px-4 py-3 flex items-center justify-between border-b border-[#00ff88]/20">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#00ff88]" />
            <span className="text-[10px] font-mono text-[#00ff88] uppercase tracking-widest">LootCrest_Injection_Console.sh</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#00ff88]/30"></div>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="p-6 h-[400px] overflow-y-auto font-mono text-sm space-y-2 custom-scrollbar"
        >
          {logs.map((log, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-gray-600 shrink-0">[{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]</span>
              <span className={log && log.includes('WARNING') ? 'text-yellow-400' : 'text-[#00ff88]'}>
                <span className="mr-2">&gt;</span>
                {log}
              </span>
            </div>
          ))}
          <div className="animate-pulse inline-block w-2 h-4 bg-[#00ff88] ml-2"></div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-ping"></div>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">System Override Active</span>
        </div>
        <div className="h-px w-12 bg-white/10"></div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#ffd700]"></div>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Payload Delivered</span>
        </div>
      </div>
    </div>
  );
};

export default Step4Console;
