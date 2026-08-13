import React, { useState } from 'react';
import { Product } from '../data/products';
import { X, Heart, MessageCircle, MapPin, Sparkles, CheckCircle2, Ruler, Layers, Compass } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onScheduleVisit: (productCode: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onScheduleVisit,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.mainImage);

  const handleWhatsAppEnquiry = () => {
    const text = encodeURIComponent(
      `Hello Shilp Decor Team! I am reviewing the "${product.title}" (Item Code: ${product.code}, Price: ${product.price}) from your online showcase. Could you please confirm if this piece is available for viewing at Shop No. 101, Shree Arcade, Indore?`
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
  };

  const allImages = [product.mainImage, ...product.secondaryImages];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11100F]/90 backdrop-blur-xl overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#1A1816] rounded-3xl border border-[#C6A15B]/30 shadow-2xl overflow-hidden my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-[#11100F]/80 text-[#F5F0E8] hover:text-[#C6A15B] border border-[#C6A15B]/30 transition-colors"
          aria-label="Close detail modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Media Column */}
          <div className="p-6 md:p-8 bg-[#11100F] flex flex-col justify-between space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-[#C6A15B]/20 bg-[#1A1816]">
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-full object-cover object-center transition-all duration-500"
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
              <span className="absolute top-4 left-4 bg-[#11100F]/90 text-[#C6A15B] font-mono text-xs px-3 py-1 rounded-md border border-[#C6A15B]/30 backdrop-blur-md">
                {product.code}
              </span>
            </div>

            {/* Thumbnail Gallery */}
            {allImages.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImage === img ? 'border-[#C6A15B]' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={handleImageError} />
                  </button>
                ))}
              </div>
            )}

            {/* In-Store Availability Badge */}
            <div className="p-3 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 flex items-center space-x-3 text-xs text-[#C6A15B]">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Available for physical inspection at Shree Arcade Showroom, Indore.</span>
            </div>
          </div>

          {/* Right Product Specifications Column */}
          <div className="p-6 md:p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-[#C6A15B] font-bold">
                  {product.category}
                </span>

                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className={`flex items-center space-x-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                    isWishlisted
                      ? 'bg-[#C6A15B] text-[#11100F] border-[#C6A15B]'
                      : 'border-[#C6A15B]/30 text-[#F5F0E8]/80 hover:text-[#C6A15B]'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>{isWishlisted ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F0E8] leading-snug">
                {product.title}
              </h2>

              <div className="p-4 rounded-xl bg-[#11100F] border border-[#C6A15B]/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/50 block">Guide Price</span>
                  <span className="font-serif text-2xl font-bold text-[#C6A15B]">{product.price}</span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#25D366] bg-[#25D366]/10 px-2.5 py-1 rounded border border-[#25D366]/30 font-medium">
                  Direct Showroom Price
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#F5F0E8]/80 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Spec Grid */}
              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-[#11100F]/60 border border-[#F5F0E8]/5">
                  <Ruler className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/50 block">Dimensions</span>
                    <span className="font-medium text-[#F5F0E8]">{product.dimensions}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-xl bg-[#11100F]/60 border border-[#F5F0E8]/5">
                  <Layers className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/50 block">Material & Finish</span>
                    <span className="font-medium text-[#F5F0E8]">{product.material} ({product.finish})</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-xl bg-[#11100F]/60 border border-[#F5F0E8]/5">
                  <Compass className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/50 block">Recommended Placement</span>
                    <span className="font-medium text-[#F5F0E8]">{product.placement}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-3 border-t border-[#F5F0E8]/10">
              <button
                onClick={handleWhatsAppEnquiry}
                className="w-full py-3.5 rounded-xl bg-[#25D366] text-[#11100F] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-[#20bd5a] transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire via WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onScheduleVisit(product.code);
                }}
                className="w-full py-3 rounded-xl border border-[#C6A15B]/40 text-[#F5F0E8] font-semibold text-xs uppercase tracking-wider hover:bg-[#C6A15B]/10 transition-colors flex items-center justify-center space-x-2"
              >
                <MapPin className="w-4 h-4 text-[#C6A15B]" />
                <span>Schedule Private Viewing in Indore</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
