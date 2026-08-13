import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      if (!target) return;

      const interactive = target.closest('button, a, input, select, textarea, [role="button"]');
      setIsPointer(!!interactive);

      const exploreData = target.closest('[data-cursor]');
      if (exploreData) {
        setCursorText(exploreData.getAttribute('data-cursor'));
      } else {
        setCursorText(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isTouchDevice) return null;

  return (
    <div
      className="fixed pointer-events-none z-50 transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 hidden lg:block"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Outer Ring */}
      <div
        className={`rounded-full border border-[#C6A15B]/70 flex items-center justify-center transition-all duration-300 ${
          cursorText
            ? 'w-16 h-16 bg-[#11100F]/90 backdrop-blur-md text-[9px] font-mono tracking-widest text-[#C6A15B] uppercase border-[#C6A15B]'
            : isPointer
            ? 'w-10 h-10 bg-[#C6A15B]/15 scale-125 border-[#C6A15B]'
            : 'w-6 h-6 bg-transparent border-[#C6A15B]/40'
        }`}
      >
        {cursorText && <span>{cursorText}</span>}
      </div>

      {/* Center Dot */}
      {!cursorText && (
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A15B] transition-all duration-200 ${
            isPointer ? 'w-2 h-2' : 'w-1.5 h-1.5'
          }`}
        />
      )}
    </div>
  );
};
