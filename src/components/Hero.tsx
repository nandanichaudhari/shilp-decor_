import React from 'react';
import { ArrowDown, Sparkles, MapPin, Compass } from 'lucide-react';
import { Product } from '../data/products';
import { handleImageError } from '../utils/imageFallback';

interface HeroProps {
  heroProduct: Product;
  onExploreClick: () => void;
  onVisitClick: () => void;
  onProductClick: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({
  heroProduct,
  onExploreClick,
  onVisitClick,
  onProductClick,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-[#11100F]"
    >
      {/* Background Interior Image with Cinematic Warm Lighting */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity scale-105 transition-transform duration-1000 ease-out">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Shilp Decor Luxury Interior Environment"
          className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.1]"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-[#11100F]/60 to-[#11100F]/80" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#11100F]/40 to-[#11100F]" />
      </div>

      {/* Decorative Gold Light Beams & Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C6A15B]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-[#244B63]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Main Grid Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Editorial Content (7 Columns) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Location & Heritage Eyebrow Badge */}
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-[#C6A15B]/30 bg-[#11100F]/70 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#C6A15B] animate-ping" />
              <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F5F0E8]/90">
                KANADIA MAIN ROAD, INDORE
              </span>
              <span className="text-[#C6A15B]/50">•</span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] font-medium">
                LUXURY SHOWROOM
              </span>
            </div>

            {/* Main Editorial Headline */}
            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#F5F0E8] leading-[1.08] tracking-tight">
                Curate a Home <br />
                <span className="italic font-normal text-[#C6A15B] gold-shimmer-text">
                  That Feels Extraordinary.
                </span>
              </h1>
            </div>

            {/* Short Supporting Statement */}
            <p className="text-base sm:text-lg text-[#F5F0E8]/75 max-w-xl font-light leading-relaxed">
              Discover thoughtfully curated artifacts, sculptures, paintings and decor designed to bring character to your space.
            </p>

            {/* Dual Action Buttons & Showroom Stats */}
            <div className="pt-2 space-y-8">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={onExploreClick}
                  className="px-7 py-4 rounded-xl bg-gradient-to-r from-[#C6A15B] via-[#D1AD67] to-[#A3803C] text-[#11100F] text-xs font-bold uppercase tracking-[0.18em] shadow-lg shadow-[#C6A15B]/25 hover:shadow-[#C6A15B]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center space-x-2 group"
                >
                  <Compass className="w-4 h-4 transition-transform group-hover:rotate-45" />
                  <span>Explore Collection</span>
                </button>

                <button
                  onClick={onVisitClick}
                  className="px-7 py-4 rounded-xl border border-[#C6A15B]/40 bg-[#11100F]/60 backdrop-blur-md text-[#F5F0E8] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C6A15B]/10 hover:border-[#C6A15B] transition-all duration-300 flex items-center space-x-2"
                >
                  <MapPin className="w-4 h-4 text-[#C6A15B]" />
                  <span>Visit Showroom</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 border-t border-[#F5F0E8]/10 grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#C6A15B] block">1000+</span>
                  <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/60 font-medium">Curated Artifacts</span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#C6A15B] block">Indore</span>
                  <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/60 font-medium">Shree Arcade Showroom</span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#C6A15B] block">100%</span>
                  <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/60 font-medium">Handcrafted Finish</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Featured Hero Object Composition (5 Columns) */}
          <div className="lg:col-span-5 relative">
            <div className="relative group cursor-pointer" onClick={() => onProductClick(heroProduct)}>
              
              {/* Glass Backing Card Panel */}
              <div className="liquid-glass-card rounded-3xl p-6 lg:p-8 transform rotate-1 group-hover:rotate-0 transition-all duration-700 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#C6A15B]/20 to-transparent rounded-bl-full pointer-events-none" />
                
                {/* Featured Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A15B] font-semibold flex items-center space-x-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>FEATURED SCULPTURE</span>
                  </span>
                  <span className="text-xs font-mono text-[#F5F0E8]/60">{heroProduct.code}</span>
                </div>

                {/* Overlapping Hero Object Image with realistic shadows */}
                <div className="relative my-4 aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-[#11100F]/40 to-[#11100F] p-4 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[#C6A15B]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <img
                    src={heroProduct.mainImage}
                    alt={heroProduct.title}
                    className="w-full h-full object-cover rounded-xl shadow-2xl transform group-hover:scale-105 transition-transform duration-700 ease-out filter contrast-[1.05]"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />

                  {/* Overlapping Glass Product Badge Tag */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#11100F]/80 backdrop-blur-md border border-[#C6A15B]/30 flex items-center justify-between">
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-[#F5F0E8] truncate">{heroProduct.title}</h4>
                      <p className="text-[11px] text-[#C6A15B]">{heroProduct.material}</p>
                    </div>
                    <span className="font-serif text-sm font-bold text-[#F5F0E8] px-2.5 py-1 rounded bg-[#C6A15B]/20 border border-[#C6A15B]/40">
                      {heroProduct.price}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] text-[#F5F0E8]/70">Tap to inspect details & dimensions</span>
                  <span className="text-xs text-[#C6A15B] font-semibold uppercase tracking-wider group-hover:underline">
                    Quick Inspect →
                  </span>
                </div>
              </div>

              {/* Ambient Floating Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 p-4 rounded-2xl liquid-glass border border-[#C6A15B]/30 hidden sm:block animate-float-slow">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#C6A15B]/20 flex items-center justify-center text-[#C6A15B]">
                    ✦
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/60 block">Craftsmanship</span>
                    <span className="text-xs font-semibold text-[#F5F0E8]">24K Champagne Gold Leaf</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-70 hover:opacity-100 transition-opacity">
        <button
          onClick={onExploreClick}
          className="flex flex-col items-center space-y-1.5 focus:outline-none group"
          aria-label="Scroll to explore collection"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#C6A15B] group-hover:text-[#F5F0E8] transition-colors">
            SCROLL TO EXPLORE
          </span>
          <div className="w-5 h-8 rounded-full border border-[#C6A15B]/40 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-[#C6A15B] animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
};
