import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onExploreCollection: () => void;
  onVisitShowroom: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onExploreCollection, onVisitShowroom }) => {
  return (
    <section className="relative py-36 sm:py-48 bg-[#0D0C0B] overflow-hidden border-t border-[#F5F0E8]/10">
      
      {/* Background High-Contrast Cinematic Interior Scene */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90"
          alt="Shilp Decor Grand Interior"
          className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.2] scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Soft Radial Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A] via-[#0C0B0A]/60 to-[#0C0B0A]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Glass Floating Panel */}
        <div className="p-8 sm:p-16 rounded-3xl bg-[#11100F]/80 backdrop-blur-xl border border-[#C6A15B]/30 shadow-2xl space-y-8 max-w-3xl mx-auto">
          
          <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.35em] bg-[#1A1816] px-4 py-1.5 rounded-full border border-[#C6A15B]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE SHILP INVITATION</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-[#F5F0E8] leading-[1.1] tracking-tight">
            Bring Character <br />
            <span className="italic font-normal text-[#C6A15B]">Home.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#F5F0E8]/80 font-light leading-relaxed max-w-xl mx-auto">
            Discover something beautiful at Shilp Decor, Indore. Experience the scale, material depth, and craftsmanship in person at our flagship gallery.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onExploreCollection}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#C6A15B] text-[#11100F] hover:bg-[#F5F0E8] text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center space-x-2.5 shadow-xl"
            >
              <span>Explore Collection</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={onVisitShowroom}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#1A1816] border border-[#C6A15B]/50 text-[#F5F0E8] hover:border-[#C6A15B] hover:text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center space-x-2.5"
            >
              <span>Visit Showroom</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-2 text-[10px] font-mono uppercase tracking-widest text-[#C6A15B]">
            Kanadia Main Road, Sanchar Nagar Ext, Indore
          </div>

        </div>

      </div>
    </section>
  );
};
