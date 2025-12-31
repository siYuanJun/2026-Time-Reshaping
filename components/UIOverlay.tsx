
import React, { useState, useEffect, useRef } from 'react';
import { COLORS } from '../constants';

const UIOverlay: React.FC = () => {
  const [countdown, setCountdown] = useState(10);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const timerRef = useRef<any>(null);

  const startCountdown = () => {
    if (isActive) return;
    
    setIsActive(true);
    setIsFinished(false);
    setCountdown(10);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          triggerCelebration();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const triggerCelebration = () => {
    setIsActive(false);
    setIsFinished(true);
    window.dispatchEvent(new CustomEvent('triggerNewYear'));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-between p-8 pointer-events-none select-none relative z-10">
      {/* Top Header */}
      <div className="flex justify-between items-center w-full opacity-60">
        <div className="text-[10px] uppercase tracking-[0.5em] font-bold">2026 Epoch Reshaping</div>
        <div className="flex items-center gap-6">
          <div className="text-[10px] uppercase tracking-[0.5em] font-bold hidden md:block">Optimized Engine</div>
          {/* Fullscreen Toggle Button */}
          <button 
            onClick={toggleFullscreen}
            className="pointer-events-auto p-2 border border-white/20 hover:bg-white/10 hover:border-white/50 transition-all rounded flex items-center justify-center group"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white opacity-80 group-hover:opacity-100"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white opacity-80 group-hover:opacity-100"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Center Countdown Display - Fixed Centering */}
      <div className="flex flex-col items-center justify-center flex-1 w-full">
        {isActive ? (
          <div className="text-center w-full animate-pulse flex flex-col items-center">
            <span className="text-9xl md:text-[14rem] leading-none font-black font-['Orbitron'] text-white drop-shadow-[0_0_40px_rgba(155,27,48,0.6)]">
              {countdown}
            </span>
            <div className="text-[10px] uppercase tracking-[0.8em] mt-8 opacity-50">Seconds to Ignition</div>
          </div>
        ) : isFinished ? (
          <div className="text-center w-full animate-bounce flex flex-col items-center">
            <span className="text-8xl md:text-[10rem] leading-none font-black font-['Orbitron'] text-white bg-clip-text text-transparent bg-gradient-to-b from-white to-red-600 drop-shadow-[0_0_60px_rgba(255,0,0,0.7)]">
              2026
            </span>
            <div className="text-[14px] uppercase tracking-[1em] mt-12 text-red-500 font-bold">The Future is Here</div>
          </div>
        ) : (
          <div className="text-center w-full opacity-30">
             <span className="text-8xl md:text-[10rem] leading-none font-black font-['Orbitron'] text-white">
              2025
            </span>
          </div>
        )}
      </div>

      {/* Bottom Footer & Control */}
      <div className="flex flex-col items-center w-full max-w-xl text-center">
        {!isActive && (
          <button 
            onClick={startCountdown}
            className="pointer-events-auto mb-10 px-14 py-5 bg-red-600/10 border border-red-500/40 hover:bg-red-600/30 hover:border-red-500/80 transition-all rounded-full text-[12px] uppercase tracking-[0.5em] backdrop-blur-3xl group shadow-[0_0_40px_rgba(155,27,48,0.25)]"
          >
            <span className="group-hover:scale-105 inline-block transition-transform text-red-100 font-bold">
              {isFinished ? 'Restart Simulation' : 'Launch 10s Countdown'}
            </span>
          </button>
        )}
        
        <p className="text-[9px] font-medium leading-relaxed tracking-[0.3em] opacity-30 mb-6 uppercase">
          1,200 Morphing Ruby Particles • Low Latency Mode • WebGL 2.0
        </p>
        <div className="w-px h-16 bg-gradient-to-b from-red-600/80 to-transparent"></div>
      </div>
    </div>
  );
};

export default UIOverlay;
