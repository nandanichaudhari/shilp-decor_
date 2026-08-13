import React, { useState } from 'react';
import { PRODUCTS, Product } from '../data/products';
import { ArrowUpRight, Compass, Check } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface StylePersonality {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  accentColor: string;
  matchingProductCodes: string[];
}

const STYLES: StylePersonality[] = [
  {
    id: 'modern',
    title: 'Modern',
    tagline: 'Clean geometry and sharp metallic balance.',
    description: 'Crisp architectural silhouettes, electroplated chrome, brushed nickel, and sleek geometric precision designed for high-ceiling contemporary apartments.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#C6A15B',
    matchingProductCodes: ['SD-SH-110', 'SD-SP-812', 'SD-WC-309'],
  },
  {
    id: 'minimal',
    title: 'Minimal',
    tagline: 'Purity of form and calming spatial rhythm.',
    description: 'Uncluttered organic curves, smoked matte ceramics, monochromatic marble, and quiet luxury objects that let your architecture breathe.',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#D4AF37',
    matchingProductCodes: ['SD-VA-204', 'SD-SC-102', 'SD-HA-905'],
  },
  {
    id: 'statement',
    title: 'Statement',
    tagline: 'Unapologetic drama for expansive spaces.',
    description: 'Captivating high-impact showpieces, grand stag sculptures, and 3D metallic murals designed to anchor double-height foyer walls.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#E6CA65',
    matchingProductCodes: ['SD-MU-412', 'SD-SC-101', 'SD-SC-104'],
  },
  {
    id: 'elegant',
    title: 'Elegant',
    tagline: 'Refined Italian marble and 24K champagne gold.',
    description: 'Agate coasters, crystal facets, gold-leaf accents, and hand-waxed teak wood pieces tailored for formal entertaining salons.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#C6A15B',
    matchingProductCodes: ['SD-WC-309', 'SD-SP-811', 'SD-PA-501'],
  },
  {
    id: 'artistic',
    title: 'Artistic',
    tagline: 'Textured impasto canvases and hand-carved heritage.',
    description: 'Hand-cast bronze sculptures, original oil art with gold-leaf highlights, and carved timber relics with rich artisan texture.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#C6A15B',
    matchingProductCodes: ['SD-PA-501', 'SD-AR-703', 'SD-SC-101'],
  },
  {
    id: 'contemporary',
    title: 'Contemporary',
    tagline: 'Fluid blue glass and kinetic ribbons in motion.',
    description: 'Translucent ocean-blue crystal sculptures, infinite kinetic ribbon loops, and botanical silk greenery bringing nature inside.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#C6A15B',
    matchingProductCodes: ['SD-SC-103', 'SD-AP-608', 'SD-SH-110'],
  },
];

interface FindYourStyleProps {
  onOpenProductDetail: (product: Product) => void;
}

export const FindYourStyle: React.FC<FindYourStyleProps> = ({ onOpenProductDetail }) => {
  const [activeStyleId, setActiveStyleId] = useState<string>('modern');

  const activeStyle = STYLES.find((s) => s.id === activeStyleId) || STYLES[0];

  const matchingProducts = PRODUCTS.filter((p) =>
    activeStyle.matchingProductCodes.includes(p.code)
  );

  return (
    <section id="find-your-style" className="py-24 bg-[#161412] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C6A15B]/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0 pb-8 border-b border-[#F5F0E8]/10">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em] mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>INTERIOR PERSONALITY DISCOVERY</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F5F0E8] tracking-tight">
              Which style represents your home?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F0E8]/70 font-light max-w-md leading-relaxed">
            Select an aesthetic direction to view curated objects engineered to complement your interior vision.
          </p>
        </div>

        {/* Style Selector Tabs (Horizontal Grid / Carousel) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
          {STYLES.map((style) => {
            const isActive = style.id === activeStyleId;
            return (
              <button
                key={style.id}
                onClick={() => setActiveStyleId(style.id)}
                onMouseEnter={() => setActiveStyleId(style.id)}
                className={`px-4 py-4 rounded-2xl border text-left transition-all duration-300 relative group overflow-hidden ${
                  isActive
                    ? 'bg-[#11100F] border-[#C6A15B] shadow-xl text-[#F5F0E8]'
                    : 'bg-[#1A1816]/70 border-[#F5F0E8]/10 text-[#F5F0E8]/70 hover:border-[#C6A15B]/40 hover:text-[#F5F0E8]'
                }`}
              >
                {/* Active Indicator bar */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#C6A15B] animate-fadeIn" />
                )}

                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif text-lg font-medium">{style.title}</span>
                  {isActive && <Check className="w-3.5 h-3.5 text-[#C6A15B]" />}
                </div>

                <span className="text-[10px] font-mono text-[#C6A15B] block truncate">
                  {style.matchingProductCodes.length} MATCHES
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Interactive Preview Canvas */}
        <div className="liquid-glass-card rounded-3xl p-6 sm:p-10 border border-[#C6A15B]/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Atmospheric Room Image */}
          <div className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl group">
            <img
              key={activeStyle.id}
              src={activeStyle.image}
              alt={activeStyle.title}
              className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-105 transition-all duration-1000 ease-out filter brightness-90 contrast-105"
              referrerPolicy="no-referrer"
              onError={handleImageError}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-transparent to-transparent opacity-80" />

            <div className="absolute bottom-6 left-6 right-6 space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A15B] bg-[#11100F]/80 px-3 py-1 rounded-full border border-[#C6A15B]/30 backdrop-blur-md inline-block">
                {activeStyle.title} ARCHETYPE
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F0E8] font-normal">
                "{activeStyle.tagline}"
              </h3>
            </div>
          </div>

          {/* Right Column: Style Manifesto & Matching Curated Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C6A15B]">
                THE {activeStyle.title.toUpperCase()} ESSENCE
              </span>
              <h3 className="font-serif text-3xl font-light text-[#F5F0E8] leading-tight">
                {activeStyle.tagline}
              </h3>
              <p className="text-sm text-[#F5F0E8]/75 font-light leading-relaxed">
                {activeStyle.description}
              </p>
            </div>

            {/* Gold Line Divider */}
            <div className="w-16 h-[1px] bg-[#C6A15B]" />

            {/* Matching Products Thumbnails */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
                RECOMMENDED {activeStyle.title.toUpperCase()} CREATIONS
              </span>

              <div className="grid grid-cols-3 gap-3">
                {matchingProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => onOpenProductDetail(p)}
                    className="group/item cursor-pointer rounded-xl bg-[#11100F] border border-[#C6A15B]/20 hover:border-[#C6A15B] p-2 transition-all space-y-1.5 text-center"
                  >
                    <div className="aspect-square rounded-lg overflow-hidden bg-[#1A1816]">
                      <img
                        src={p.mainImage}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        onError={handleImageError}
                      />
                    </div>
                    <span className="text-[10px] font-serif text-[#F5F0E8] group-hover/item:text-[#C6A15B] block truncate font-medium">
                      {p.title}
                    </span>
                    <span className="text-[9px] font-mono text-[#C6A15B] block">
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
