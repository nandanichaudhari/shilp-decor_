import React, { useState } from 'react';
import { SlidersHorizontal, Sparkles, CheckCircle2 } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

export const RoomTransformation: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging && e.type !== 'mousemove' && e.type !== 'touchmove') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  return (
    <section id="room-transformation" className="py-24 bg-[#11100F] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#C6A15B]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERIOR TRANSFORMATION PSYCHOLOGY</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F5F0E8] tracking-tight">
            Ordinary Space → Curated Sanctuary
          </h2>
          <p className="text-sm sm:text-base text-[#F5F0E8]/70 font-light max-w-xl mx-auto leading-relaxed">
            Drag the slider to experience how thoughtful placement of sculptural art, warm lighting, and textured murals elevates an unadorned room into an extraordinary living experience.
          </p>
        </div>

        {/* Interactive Comparison Slider Box */}
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-[#C6A15B]/30 shadow-2xl bg-[#1A1816] select-none">
          
          <div
            className="relative aspect-[16/10] sm:aspect-[16/9] cursor-ew-resize overflow-hidden"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleMove}
          >
            {/* 1. Curated Space Image (Right Layer - Underneath) */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
                alt="Curated Space with Shilp Decor"
                className="w-full h-full object-cover object-center filter brightness-100 contrast-110"
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
              <div className="absolute top-6 right-6 bg-[#11100F]/90 text-[#C6A15B] px-4 py-2 rounded-full border border-[#C6A15B]/40 text-xs font-serif font-bold tracking-wider backdrop-blur-md flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A15B]" />
                <span>Curated Space (Shilp Decor)</span>
              </div>
            </div>

            {/* 2. Ordinary Space Image (Left Layer - Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85"
                alt="Ordinary Empty Space"
                className="w-full h-full object-cover object-center filter grayscale contrast-90 brightness-75"
                style={{ width: '100%', minWidth: '100%', height: '100%' }}
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
              <div className="absolute top-6 left-6 bg-[#11100F]/90 text-[#F5F0E8]/70 px-4 py-2 rounded-full border border-[#F5F0E8]/20 text-xs font-serif font-medium tracking-wider backdrop-blur-md">
                Unadorned Space
              </div>
            </div>

            {/* Divider Line & Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#C6A15B] shadow-[0_0_15px_rgba(198,161,91,0.8)] z-30"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#11100F] border-2 border-[#C6A15B] text-[#C6A15B] flex items-center justify-center shadow-2xl cursor-ew-resize">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
            </div>

          </div>

          {/* Bottom Interactive Guidance */}
          <div className="p-6 bg-[#11100F] border-t border-[#C6A15B]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F5F0E8]/70 gap-4">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#C6A15B] animate-pulse" />
              <span className="font-light">Drag handle horizontally to compare transformation</span>
            </div>

            <div className="flex items-center space-x-6 text-[11px] font-mono uppercase text-[#C6A15B]">
              <span>+ Spatial Depth</span>
              <span>+ Warm Illumination</span>
              <span>+ Heritage Character</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
