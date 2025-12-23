
import React, { useState, useCallback } from 'react';
import { AppStep, UserState, ResourcePackage } from './types';
import { SOUNDS } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Step1Connection from './components/Step1Connection';
import Step2Loading from './components/Step2Loading';
import Step3Resources from './components/Step3Resources';
import Step4Console from './components/Step4Console';
import Step5Verification from './components/Step5Verification';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>('connection');
  const [userState, setUserState] = useState<UserState>({
    username: '',
    platform: 'iOS',
    selectedPackage: null
  });

  const playSound = useCallback((type: keyof typeof SOUNDS) => {
    const audio = new Audio(SOUNDS[type]);
    audio.volume = type === 'TICK' ? 0.3 : 0.6;
    audio.play().catch(e => console.log('Audio blocked:', e));
  }, []);

  const handleConnection = (username: string, platform: 'iOS' | 'Android') => {
    playSound('SUCCESS');
    if (!username.trim()) return;
    setUserState(prev => ({ ...prev, username, platform }));
    setCurrentStep('loading');
    
    setTimeout(() => {
      playSound('SUCCESS');
      setCurrentStep('resources');
    }, 3000);
  };

  const handleResourceSelect = (pkg: ResourcePackage) => {
    setUserState(prev => ({ ...prev, selectedPackage: pkg }));
    setCurrentStep('console');
  };

  const handleConsoleComplete = () => {
    playSound('ALERT');
    // Transition to verification step to allow manual claim as requested by "CLAIM REWARDS" feedback
    setCurrentStep('verification');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'connection':
        return <Step1Connection onConnect={handleConnection} playSound={playSound} />;
      case 'loading':
        return <Step2Loading />;
      case 'resources':
        return <Step3Resources onSelect={handleResourceSelect} playSound={playSound} />;
      case 'console':
        return <Step4Console onComplete={handleConsoleComplete} playSound={playSound} />;
      case 'verification':
        return <Step5Verification playSound={playSound} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col bg-blur-village">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-0"></div>
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,255,0,0.06))] bg-[length:100%_2px,3px_100%]"></div>

      <div className="relative z-20 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-4xl">
            {renderStep()}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
