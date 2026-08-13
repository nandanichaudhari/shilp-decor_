import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface StatementBannerProps {
  onExploreStatementPieces: () => void;
}

export const StatementBanner: React.FC<StatementBannerProps> = ({ onExploreStatementPieces }) => {
  return (
    <section className="relative py-32 sm:py-40 bg-[#0D0C0B] overflow-hidden">
      
      {/* Full Width Cinematic Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90"
          alt="Shilp Decor Statement Room"
          className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.15] scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#11100F] via-[#11100F]/70 to-[#11100F]/90" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-6">
          
          <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.35em] bg-[#11100F]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C6A15B]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EDITORIAL FEATURE</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-[#F5F0E8] leading-[1.1] tracking-tight">
            Make Space for Something Extraordinary.
          </h2>

          <p className="text-base sm:text-lg text-[#F5F0E8]/80 font-light leading-relaxed max-w-xl">
            Statement pieces designed to become part of the story of your space.
          </p>

          <div className="pt-4">
            <button
              onClick={onExploreStatementPieces}
              className="group px-8 py-4 rounded-full bg-[#C6A15B] text-[#11100F] hover:bg-[#F5F0E8] text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center space-x-3 shadow-2xl hover:shadow-[#C6A15B]/20"
            >
              <span>Explore Statement Pieces</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
