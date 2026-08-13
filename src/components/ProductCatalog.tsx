import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES, Product } from '../data/products';
import { Heart, Eye, MessageCircle, Filter, Search, Sparkles, Check, ArrowUpDown } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface ProductCatalogProps {
  activeCategory: string;
  onSelectCategory: (catId: string) => void;
  onOpenProductDetail: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenProductDetail,
  wishlistIds,
  onToggleWishlist,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('ALL');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const materials = ['ALL', 'Bronze', 'Marble', 'Brass', 'Wood', 'Ceramic', 'Crystal'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      // Category match
      const catMatch =
        activeCategory === 'ALL' ||
        item.category.toLowerCase().replace(/\s+/g, '-') === activeCategory ||
        item.category.toLowerCase() === activeCategory.toLowerCase();

      // Search match
      const searchMatch =
        searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Material match
      const matMatch =
        selectedMaterial === 'ALL' ||
        item.material.toLowerCase().includes(selectedMaterial.toLowerCase());

      return catMatch && searchMatch && matMatch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') {
        const pA = parseInt(a.price.replace(/[^\d]/g, ''), 10);
        const pB = parseInt(b.price.replace(/[^\d]/g, ''), 10);
        return pA - pB;
      }
      if (sortBy === 'price-desc') {
        const pA = parseInt(a.price.replace(/[^\d]/g, ''), 10);
        const pB = parseInt(b.price.replace(/[^\d]/g, ''), 10);
        return pB - pA;
      }
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [activeCategory, searchQuery, selectedMaterial, sortBy]);

  const handleWhatsAppEnquiry = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const text = encodeURIComponent(
      `Hello Shilp Decor Indore! I am interested in inquiring about "${product.title}" (Code: ${product.code}, Price: ${product.price}). Please share availability and viewing details at your Shree Arcade showroom.`
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
  };

  return (
    <section id="collection" className="py-20 bg-[#11100F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#C6A15B] flex items-center justify-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXCLUSIVE CURATED DISPLAY</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F5F0E8]">
            Explore the Shilp Decor Gallery
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F0E8]/70 font-light">
            Every creation is inspected for structural elegance, material authenticity, and tactile perfection.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center overflow-x-auto space-x-2 pb-4 mb-8 no-scrollbar scroll-smooth">
          <button
            onClick={() => onSelectCategory('ALL')}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all duration-300 ${
              activeCategory === 'ALL'
                ? 'bg-[#C6A15B] text-[#11100F] shadow-lg shadow-[#C6A15B]/20'
                : 'bg-[#1A1816] text-[#F5F0E8]/80 hover:text-[#C6A15B] border border-[#C6A15B]/20'
            }`}
          >
            All Collections ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const catSlug = cat.id;
            const isSelected = activeCategory === catSlug;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(catSlug)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all duration-300 ${
                  isSelected
                    ? 'bg-[#C6A15B] text-[#11100F] shadow-lg shadow-[#C6A15B]/20'
                    : 'bg-[#1A1816] text-[#F5F0E8]/80 hover:text-[#C6A15B] border border-[#C6A15B]/20'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Filter Controls Bar */}
        <div className="liquid-glass-card rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 border border-[#C6A15B]/20">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C6A15B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by code, title or material..."
              className="w-full bg-[#11100F]/90 border border-[#C6A15B]/30 rounded-xl pl-10 pr-4 py-2 text-xs text-[#F5F0E8] placeholder-[#F5F0E8]/40 focus:outline-none focus:border-[#C6A15B]"
            />
          </div>

          {/* Material Quick Filter */}
          <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto">
            <span className="text-[10px] uppercase tracking-widest text-[#C6A15B] font-bold flex items-center space-x-1 shrink-0">
              <Filter className="w-3 h-3" />
              <span>Material:</span>
            </span>
            {materials.map((mat) => (
              <button
                key={mat}
                onClick={() => setSelectedMaterial(mat)}
                className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-colors shrink-0 ${
                  selectedMaterial === mat
                    ? 'bg-[#C6A15B]/20 text-[#C6A15B] border border-[#C6A15B]/50'
                    : 'text-[#F5F0E8]/60 hover:text-[#F5F0E8]'
                }`}
              >
                {mat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2 shrink-0 self-end md:self-auto">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#C6A15B]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              aria-label="Sort products"
              className="bg-[#11100F] border border-[#C6A15B]/30 rounded-xl px-3 py-2 text-xs text-[#F5F0E8] focus:outline-none"
            >
              <option value="featured">Sort: Curated Highlights</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="liquid-glass-card rounded-3xl p-12 text-center my-12 space-y-4">
            <p className="font-serif text-2xl text-[#F5F0E8]/70">No pieces match your filter criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedMaterial('ALL');
                onSelectCategory('ALL');
              }}
              className="px-6 py-2.5 rounded-xl bg-[#C6A15B] text-[#11100F] text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  onClick={() => onOpenProductDetail(product)}
                  className="group liquid-glass-card rounded-3xl overflow-hidden border border-[#C6A15B]/20 hover:border-[#C6A15B]/60 transition-all duration-500 cursor-pointer flex flex-col justify-between"
                >
                  {/* Card Image Container */}
                  <div className="relative aspect-[4/3] bg-[#1A1816] overflow-hidden">
                    <img
                      src={product.mainImage}
                      alt={product.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-widest bg-[#11100F]/85 text-[#C6A15B] px-2.5 py-1 rounded-md border border-[#C6A15B]/30 backdrop-blur-md">
                        {product.code}
                      </span>

                      {/* Wishlist Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(product.id);
                        }}
                        aria-label={isWishlisted ? "Remove from Saved" : "Save to Wishlist"}
                        className={`p-2.5 rounded-full backdrop-blur-md transition-all ${
                          isWishlisted
                            ? 'bg-[#C6A15B] text-[#11100F]'
                            : 'bg-[#11100F]/70 text-[#F5F0E8]/80 hover:text-[#C6A15B]'
                        }`}
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    {/* Quick View Floating Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="px-4 py-2 rounded-xl bg-[#11100F]/90 backdrop-blur-md border border-[#C6A15B]/40 text-[#F5F0E8] text-xs font-medium flex items-center space-x-2 shadow-xl">
                        <Eye className="w-3.5 h-3.5 text-[#C6A15B]" />
                        <span>Inspect Dimensions & Materials</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content Footer */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-[#C6A15B] uppercase tracking-wider">
                        <span>{product.category}</span>
                        <span>{product.material.split('&')[0]}</span>
                      </div>

                      <h3 className="font-serif text-xl font-medium text-[#F5F0E8] group-hover:text-[#C6A15B] transition-colors leading-snug">
                        {product.title}
                      </h3>

                      <p className="text-xs text-[#F5F0E8]/60 line-clamp-2 font-light">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F5F0E8]/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#F5F0E8]/50 block">Guide Price</span>
                        <span className="font-serif text-lg font-bold text-[#F5F0E8]">{product.price}</span>
                      </div>

                      <button
                        onClick={(e) => handleWhatsAppEnquiry(e, product)}
                        className="px-3.5 py-2 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-[#11100F] text-xs font-semibold tracking-wider flex items-center space-x-1.5 transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
