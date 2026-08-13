import React, { useState } from 'react';
import { PRODUCTS, Product } from '../data/products';
import { Search, X, ArrowRight } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const results = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.code.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.material.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-[#11100F]/90 backdrop-blur-xl animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#1A1816] rounded-3xl border border-[#C6A15B]/30 shadow-2xl p-6 space-y-4">
        
        {/* Search Input Bar */}
        <div className="flex items-center space-x-3 pb-4 border-b border-[#F5F0E8]/10">
          <Search className="w-5 h-5 text-[#C6A15B]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product code (e.g. SD-SC-101), material or title..."
            className="w-full bg-transparent text-sm sm:text-base text-[#F5F0E8] placeholder-[#F5F0E8]/40 focus:outline-none font-light"
          />
          <button onClick={onClose} className="p-2 text-[#F5F0E8]/60 hover:text-[#C6A15B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Box */}
        <div className="max-h-80 overflow-y-auto space-y-2">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-xs text-[#F5F0E8]/50">
              Type to search Shilp Decor artifacts, wall clocks, sculptures, and vases...
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#F5F0E8]/50">
              No creations found matching "{query}".
            </div>
          ) : (
            results.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onClose();
                  onSelectProduct(item);
                }}
                className="p-3 rounded-2xl bg-[#11100F] border border-[#C6A15B]/20 hover:border-[#C6A15B]/60 flex items-center justify-between cursor-pointer transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <img src={item.mainImage} alt={item.title} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" onError={handleImageError} />
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-[#F5F0E8] group-hover:text-[#C6A15B]">
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-[#C6A15B] font-mono">{item.code} • {item.category}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="font-serif text-xs font-bold text-[#F5F0E8]">{item.price}</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A15B] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
