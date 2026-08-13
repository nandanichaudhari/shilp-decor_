import React from 'react';
import { PRODUCTS, Product } from '../data/products';
import { X, Trash2, MessageCircle, Heart, ArrowRight } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onRemoveFromWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistIds,
  onRemoveFromWishlist,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const handleBatchEnquiry = () => {
    if (savedProducts.length === 0) return;
    const itemSummary = savedProducts
      .map((p) => `• ${p.title} (Code: ${p.code}, Price: ${p.price})`)
      .join('\n');

    const text = encodeURIComponent(
      `Hello Shilp Decor Indore! I have saved ${savedProducts.length} items from your online gallery:\n\n${itemSummary}\n\nPlease share bundled availability and showroom viewing slots at Shree Arcade, Indore.`
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#11100F]/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-[#1A1816] h-full shadow-2xl border-l border-[#C6A15B]/30 flex flex-col justify-between p-6 overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#F5F0E8]/10">
          <div className="flex items-center space-x-2.5">
            <Heart className="w-5 h-5 text-[#C6A15B] fill-current" />
            <h3 className="font-serif text-xl font-bold text-[#F5F0E8]">Your Saved Curation</h3>
            <span className="text-xs font-mono bg-[#C6A15B]/20 text-[#C6A15B] px-2 py-0.5 rounded-full border border-[#C6A15B]/30">
              {savedProducts.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5F0E8]/10 text-[#F5F0E8]"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of saved items */}
        <div className="my-6 flex-1 space-y-4 overflow-y-auto pr-1">
          {savedProducts.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <Heart className="w-12 h-12 text-[#C6A15B]/30 mx-auto" />
              <p className="font-serif text-lg text-[#F5F0E8]/60">Your wishlist is currently empty.</p>
              <p className="text-xs text-[#F5F0E8]/40">Tap the heart icon on any piece to save it for review.</p>
            </div>
          ) : (
            savedProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onClose();
                  onSelectProduct(item);
                }}
                className="p-3 rounded-2xl bg-[#11100F] border border-[#C6A15B]/20 flex items-center space-x-3 hover:border-[#C6A15B]/60 transition-all cursor-pointer group"
              >
                <img
                  src={item.mainImage}
                  alt={item.title}
                  className="w-16 h-16 rounded-xl object-cover border border-[#C6A15B]/30"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />

                <div className="flex-1 truncate">
                  <h4 className="font-serif text-sm font-semibold text-[#F5F0E8] group-hover:text-[#C6A15B] truncate">
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-[#C6A15B] font-mono block">{item.code}</span>
                  <span className="font-serif text-xs font-bold text-[#F5F0E8] block mt-0.5">{item.price}</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFromWishlist(item.id);
                  }}
                  className="p-2 text-[#F5F0E8]/40 hover:text-red-400 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {savedProducts.length > 0 && (
          <div className="pt-4 border-t border-[#F5F0E8]/10 space-y-3">
            <button
              onClick={handleBatchEnquiry}
              className="w-full py-3.5 rounded-xl bg-[#25D366] text-[#11100F] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-[#20bd5a] transition-all shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Request Curated Quote on WhatsApp</span>
            </button>

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl border border-[#C6A15B]/30 text-[#F5F0E8] text-xs font-medium uppercase tracking-wider hover:bg-[#C6A15B]/10"
            >
              Continue Exploring
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
