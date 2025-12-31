
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-center z-50">
      <div className="w-12 h-12 border-t-2 border-red-600 rounded-full animate-spin mb-8"></div>
      <h1 className="text-xs uppercase tracking-[0.5em] text-white/50">Calibrating Time...</h1>
    </div>
  );
};

export default LoadingScreen;
