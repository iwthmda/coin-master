
import React, { useState, useEffect } from 'react';
import { RESOURCE_PACKAGES, SOUNDS } from '../constants';
import { ResourcePackage } from '../types';
import { Disc, Coins, Star, Fingerprint, Zap, CheckCircle2, ShieldCheck, X, AlertTriangle } from 'lucide-react';

interface Props {
  onSelect: (pkg: ResourcePackage) => void;
  playSound: (type: keyof typeof SOUNDS) => void;
}

const Step3Resources: React.FC<Props> = ({ onSelect, playSound }) => {
  const [selectedPkg, setSelectedPkg] = useState<ResourcePackage | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePackageClick = (pkg: ResourcePackage) => {
    if (isScanning || showModal) return;
    
    setSelectedPkg(pkg);
    setIsScanning(true);
    playSound('CLICK');
    
    // Simulate high-tech scanning delay
    setTimeout(() => {
      setIsScanning(false);
      setShowModal(true);
      playSound('SUCCESS');
    }, 1800);
  };

  const handleConfirm = () => {
    if (!selectedPkg) return;
    // Play ALERT sound to signify the start of the heavy injection process
    playSound('ALERT');
    setShowModal(false);
    onSelect(selectedPkg);
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedPkg(null);
    playSound('TICK');
  };

  return (
    <div className="animate-fadeIn relative">
      {/* Parallax Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div 
          className="absolute inset-0 opacity-[0.07]" 
          style={{ 
            backgroundImage: 'linear-gradient(#00ff88 1px, transparent 1px), linear-gradient(90deg, #00ff88 1px, transparent 1px)',
            backgroundSize: '100px 100px',
            transform: `translate3d(0, ${scrollY * 0.1}px, 0)`
          }}
        ></div>
      </div>

      <div className="relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-3xl md:text-5xl font-black mb-4 tracking-tight">
            CHOOSE <span className="text-[#ffd700] gold-glow">REWARDS</span>
          </h2>
          <p className="text-gray-400 font-medium max-w-md mx-auto uppercase text-xs tracking-[0.2em]">
            Select your resource payload for system injection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
          {RESOURCE_PACKAGES.map((pkg) => {
            const isThisSelected = selectedPkg?.id === pkg.id;
            
            return (
              <button
                key={pkg.id}
                disabled={isScanning || showModal}
                onMouseEnter={() => !isScanning && !showModal && playSound('TICK')}
                onClick={() => handlePackageClick(pkg)}
                className={`group relative bg-black/60 border rounded-xl p-8 pt-10 flex flex-col items-center transition-all duration-500 ease-out shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${
                  isThisSelected 
                    ? 'scale-[1.05] z-30 ring-2 ring-[#00ff88] border-[#00ff88] shadow-[0_0_50px_rgba(0,255,136,0.3)]' 
                    : (isScanning || showModal) 
                      ? 'opacity-40 scale-95 grayscale cursor-wait' 
                      : 'hover:scale-[1.04] border-white/10'
                } ${
                  !isThisSelected && pkg.tier === 'Legendary' 
                    ? 'border-[#ffd700]/30 hover:border-[#ffd700]' 
                    : !isThisSelected && pkg.tier === 'Rare'
                      ? 'border-[#00ff88]/30 hover:border-[#00ff88]'
                      : ''
                }`}
              >
                {/* Scanning Overlay */}
                {isThisSelected && isScanning && (
                  <div className="absolute inset-0 z-40 bg-[#00ff88]/5 overflow-hidden rounded-xl">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-[#00ff88] shadow-[0_0_15px_#00ff88] animate-[scan_1.5s_ease-in-out_infinite]"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-mono text-[10px] text-[#00ff88] animate-pulse bg-black/80 px-3 py-1 rounded border border-[#00ff88]/30">
                        SCANNING INTEGRITY...
                      </span>
                    </div>
                  </div>
                )}

                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 text-[11px] font-black rounded-md border-2 shadow-lg transition-all duration-300 ${
                  pkg.tier === 'Legendary' 
                  ? 'bg-[#ffd700] text-black border-[#ffd700]' 
                  : pkg.tier === 'Rare' 
                  ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                  : 'bg-gray-800 text-gray-300 border-gray-600'
                }`}>
                  <div className="flex items-center gap-1.5 uppercase tracking-[0.2em]">
                    {pkg.tier === 'Legendary' && <Star className="w-3 h-3 fill-current" />}
                    {pkg.tier}
                  </div>
                </div>

                <div className="mb-6 relative">
                  <div className={`absolute inset-0 blur-2xl opacity-20 transition-opacity duration-500 group-hover:opacity-60 ${
                    pkg.tier === 'Legendary' ? 'bg-[#ffd700]' : pkg.tier === 'Rare' ? 'bg-[#00ff88]' : 'bg-gray-500'
                  }`}></div>
                  
                  <div className="relative">
                    {pkg.tier === 'Legendary' ? (
                      <Star className="w-14 h-14 text-[#ffd700]" />
                    ) : pkg.tier === 'Rare' ? (
                      <Coins className="w-14 h-14 text-[#00ff88]" />
                    ) : (
                      <Disc className="w-14 h-14 text-gray-400" />
                    )}
                  </div>
                </div>

                <h4 className="font-orbitron text-xl font-black tracking-tight mb-2 uppercase text-white">
                  {pkg.label}
                </h4>

                <div className="w-full space-y-2 mt-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-1">
                    <span className="text-gray-500 text-[10px] uppercase font-mono">Spins</span>
                    <span className="font-bold text-[#00ff88] font-orbitron">+{pkg.spins.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-1">
                    <span className="text-gray-500 text-[10px] uppercase font-mono">Coins</span>
                    <span className="font-bold text-[#ffd700] font-orbitron">{pkg.coins}</span>
                  </div>
                </div>

                <div className="mt-6 w-full py-3 rounded bg-white/5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-[#00ff88] group-hover:text-black">
                  <Zap className="w-3 h-3" />
                  Select Package
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Verification Modal */}
      {showModal && selectedPkg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#0a0a0a] border-2 border-[#00ff88] rounded-2xl p-8 shadow-[0_0_100px_rgba(0,255,136,0.3)] overflow-hidden">
            {/* Modal Decorations */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00ff88] to-transparent"></div>
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#00ff88]/5 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#00ff88]/10 rounded-lg border border-[#00ff88]/30">
                    <ShieldCheck className="w-6 h-6 text-[#00ff88]" />
                  </div>
                  <div>
                    <h3 className="font-orbitron font-black text-xl text-white tracking-tight uppercase">Package Verified</h3>
                    <p className="font-mono text-[9px] text-[#00ff88] uppercase tracking-widest">Integrity Check Complete</p>
                  </div>
                </div>
                <button onClick={handleCancel} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-6 mb-10">
                <div className="bg-black/40 border border-white/5 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs font-mono uppercase">Target Resource</span>
                    <span className="text-white font-orbitron font-bold uppercase">{selectedPkg.label}</span>
                  </div>
                  <div className="h-px bg-white/5"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-600 font-mono uppercase block">Spins Yield</span>
                      <span className="text-[#00ff88] font-orbitron text-xl font-bold">+{selectedPkg.spins.toLocaleString()}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-600 font-mono uppercase block">Coins Yield</span>
                      <span className="text-[#ffd700] font-orbitron text-xl font-bold">{selectedPkg.coins}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-gray-400 font-medium leading-relaxed uppercase tracking-wider">
                    Proceeding will initiate the encrypted injection sequence. Ensure your network connection remains stable during the handshake.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={handleConfirm}
                  className="w-full py-5 bg-[#00ff88] hover:bg-[#00ff88]/90 text-black font-orbitron font-black text-lg tracking-[0.2em] rounded-xl shadow-[0_10px_30px_rgba(0,255,136,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98] uppercase"
                >
                  Confirm Injection
                </button>
                <button
                  onClick={handleCancel}
                  className="w-full py-3 text-[10px] font-mono text-gray-500 hover:text-white uppercase tracking-widest transition-colors"
                >
                  Cancel and re-select
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </div>
  );
};

export default Step3Resources;
