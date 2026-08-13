import React, { useEffect, useState } from 'react';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Check if user has already loaded in this session
    const hasLoadedBefore = sessionStorage.getItem('shilp_loaded_v1');
    const duration = hasLoadedBefore ? 400 : 800; // Under 1 sec load

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFadeOut(true);
          setTimeout(() => {
            sessionStorage.setItem('shilp_loaded_v1', 'true');
            onComplete();
          }, 350);
          return 100;
        }
        return prev + 12;
      });
    }, duration / 8);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#11100F] flex flex-col items-center justify-center transition-opacity duration-500 ease-out ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center space-y-6 max-w-xs px-6 text-center">
        
        {/* Brand Crest */}
        <div className="w-12 h-12 rounded-full bg-[#1A1816] border border-[#C6A15B]/40 flex items-center justify-center text-[#C6A15B] font-serif text-2xl font-bold tracking-widest shadow-2xl animate-pulse">
          S
        </div>

        {/* Brand Name */}
        <div className="space-y-1">
          <h1 className="font-serif text-2xl sm:text-3xl font-light text-[#F5F0E8] tracking-[0.25em] uppercase">
            SHILP DECOR
          </h1>
          <span className="text-[9px] font-mono tracking-[0.3em] text-[#C6A15B] uppercase block">
            INDORE • CURATED SPACES
          </span>
        </div>

        {/* Champagne Gold Expanding Line */}
        <div className="w-48 h-[1.5px] bg-[#1A1816] rounded-full overflow-hidden relative border border-[#C6A15B]/10">
          <div
            className="h-full bg-gradient-to-r from-[#C6A15B]/40 via-[#C6A15B] to-[#F5F0E8] transition-all duration-150 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Micro Copy */}
        <span className="text-[10px] font-mono text-[#F5F0E8]/40 tracking-widest uppercase">
          REVEALING GALLERY
        </span>

      </div>
    </div>
  );
};
