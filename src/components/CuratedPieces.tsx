import React from 'react';
import { PRODUCTS, Product } from '../data/products';
import { ArrowUpRight, MessageCircle, Sparkles, Eye } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface CuratedPiecesProps {
  onOpenProductDetail: (product: Product) => void;
}

export const CuratedPieces: React.FC<CuratedPiecesProps> = ({ onOpenProductDetail }) => {
  // Select 6 standout hero creations matching Shilp Instagram style
  const curatedProducts = PRODUCTS.filter((p) =>
    ['shilp-001', 'shilp-011', 'shilp-012', 'shilp-002', 'shilp-013', 'shilp-014'].includes(p.id)
  );

  const handleWhatsAppEnquiry = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const text = encodeURIComponent(
      `Hello Shilp Decor Indore! I would like to enquire about the curated piece "${product.title}" (Code: ${product.code}). Please share availability and private viewing options at your Shree Arcade showroom.`
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
  };

  return (
    <section id="curated-pieces" className="py-24 bg-[#11100F] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C6A15B]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE SHOWROOM GALLERIA</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F5F0E8] tracking-tight">
            Curated Pieces
          </h2>
          <p className="text-sm sm:text-base text-[#F5F0E8]/70 font-light max-w-xl mx-auto leading-relaxed">
            Standout creations chosen for their sculptural gravity, material integrity, and commanding spatial presence.
          </p>
        </div>

        {/* Editorial Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {curatedProducts.map((product, idx) => {
            // Alternate card background surfaces for studio gallery feel
            const bgStyles = [
              'bg-[#1A1816] border-[#C6A15B]/20',
              'bg-[#161412] border-[#C6A15B]/25',
              'bg-[#1F1C18] border-[#C6A15B]/30'
            ][idx % 3];

            return (
              <div
                key={product.id}
                onClick={() => onOpenProductDetail(product)}
                className={`group rounded-3xl overflow-hidden ${bgStyles} border hover:border-[#C6A15B]/70 transition-all duration-700 cursor-pointer flex flex-col justify-between transform hover:-translate-y-2 shadow-2xl relative`}
              >
                {/* Product Image Area - Art piece focus */}
                <div className="relative aspect-[4/3] sm:aspect-[1/1] overflow-hidden bg-[#0D0C0B]">
                  <img
                    src={product.mainImage}
                    alt={product.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-[1.06] transition-transform duration-1000 ease-out filter brightness-90 contrast-105"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />

                  {/* Gentle gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500" />

                  {/* Top Minimal Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-mono tracking-widest text-[#C6A15B] uppercase px-3 py-1 rounded-full bg-[#11100F]/80 backdrop-blur-md border border-[#C6A15B]/30">
                      {product.category}
                    </span>
                  </div>

                  {/* Floating Action Button on Hover */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    <div className="w-10 h-10 rounded-full bg-[#C6A15B] text-[#11100F] flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Minimal Editorial Card Details */}
                <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#F5F0E8]/50 block uppercase">
                      CODE: {product.code} • {product.material.split('&')[0]}
                    </span>

                    <h3 className="font-serif text-2xl font-normal text-[#F5F0E8] group-hover:text-[#C6A15B] transition-colors leading-snug">
                      {product.title}
                    </h3>

                    <p className="text-xs text-[#F5F0E8]/65 font-light leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* Bottom Minimal CTA Bar */}
                  <div className="pt-4 border-t border-[#F5F0E8]/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#F5F0E8]/40 block">Guiding Value</span>
                      <span className="font-serif text-lg font-medium text-[#F5F0E8]">{product.price}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProductDetail(product);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#F5F0E8]/10 hover:bg-[#F5F0E8]/20 text-[#F5F0E8] text-xs font-medium transition-colors flex items-center space-x-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#C6A15B]" />
                        <span>Inspect</span>
                      </button>

                      <button
                        onClick={(e) => handleWhatsAppEnquiry(e, product)}
                        className="px-3.5 py-2 rounded-xl bg-[#C6A15B]/20 hover:bg-[#C6A15B] hover:text-[#11100F] text-[#C6A15B] text-xs font-semibold tracking-wider transition-all flex items-center space-x-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
