import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryShowcase } from './components/CategoryShowcase';
import { CuratedPieces } from './components/CuratedPieces';
import { ProductCatalog } from './components/ProductCatalog';
import { FindYourStyle } from './components/FindYourStyle';
import { StatementBanner } from './components/StatementBanner';
import { RoomTransformation } from './components/RoomTransformation';
import { CollectionTrustIndicators } from './components/CollectionTrustIndicators';
import { BrandStory } from './components/BrandStory';
import { ShowroomExperience } from './components/ShowroomExperience';
import { EnquirySection } from './components/EnquirySection';
import { RoomVisualizer } from './components/RoomVisualizer';
import { SocialProofInstagram } from './components/SocialProofInstagram';
import { LookbookGallery } from './components/LookbookGallery';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PageLoader } from './components/PageLoader';
import { CustomCursor } from './components/CustomCursor';

import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { ProductDetailModal } from './components/ProductDetailModal';

import { PRODUCTS, Product } from './data/products';

export default function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['shilp-001', 'shilp-003']);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [prefilledVisitCode, setPrefilledVisitCode] = useState<string>('');

  const heroProduct = PRODUCTS.find((p) => p.isHeroObject) || PRODUCTS[0];

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (catId: string) => {
    setActiveCategory(catId);
    scrollToSection('collection');
  };

  const handleScheduleVisitForProduct = (productCode: string) => {
    setPrefilledVisitCode(productCode);
    scrollToSection('showroom');
  };

  return (
    <div className="min-h-screen bg-[#11100F] text-[#F5F0E8] font-sans antialiased selection:bg-[#C6A15B] selection:text-[#11100F] relative pb-12 sm:pb-0">
      
      {/* Short Luxury Page Loader (<1s) */}
      {loading && <PageLoader onComplete={() => setLoading(false)} />}

      {/* Non-intrusive Custom Cursor on Desktop */}
      <CustomCursor />

      {/* Liquid Glass Navigation Bar */}
      <Navbar
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigateSection={scrollToSection}
      />

      {/* Main Content Flow */}
      <main>
        {/* 1. Cinematic Hero Section */}
        <Hero
          heroProduct={heroProduct}
          onExploreClick={() => scrollToSection('categories')}
          onVisitClick={() => scrollToSection('showroom')}
          onProductClick={(p) => setSelectedProduct(p)}
        />

        {/* 2. "The Shilp Collection" Editorial Category Showcase */}
        <CategoryShowcase onSelectCategory={handleSelectCategory} />

        {/* 3. "Curated Pieces" Standout Hero Products */}
        <CuratedPieces onOpenProductDetail={(p) => setSelectedProduct(p)} />

        {/* 4. Full Filterable Collection Gallery */}
        <ProductCatalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenProductDetail={(p) => setSelectedProduct(p)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* 5. "Find Your Style" Discovery Section */}
        <FindYourStyle onOpenProductDetail={(p) => setSelectedProduct(p)} />

        {/* 6. "Statement Pieces" Editorial Banner */}
        <StatementBanner onExploreStatementPieces={() => scrollToSection('collection')} />

        {/* 7. "Ordinary Space → Curated Space" Before / After Transformation */}
        <RoomTransformation />

        {/* 8. Trust-Building Collection Highlights */}
        <CollectionTrustIndicators />

        {/* 9. Brand Story Section ("More Than Decor" & "Why Shilp") */}
        <BrandStory />

        {/* 10. Showroom Experience & Gallery ("Experience Shilp in Person") */}
        <ShowroomExperience />

        {/* 11. Consultative Enquiry Section ("Find the Piece That Belongs in Your Space") */}
        <EnquirySection />

        {/* 12. Interactive Room Studio & Decor Visualizer */}
        <RoomVisualizer />

        {/* 13. Social Proof & Instagram Archive ("Spaces, Chosen With Shilp") */}
        <SocialProofInstagram />

        {/* 14. Indore Styled Residential Lookbooks & Testimonials */}
        <LookbookGallery />

        {/* 15. The Last Impression Final CTA */}
        <FinalCTA
          onExploreCollection={() => scrollToSection('collection')}
          onVisitShowroom={() => scrollToSection('showroom')}
        />
      </main>

      {/* Footer */}
      <Footer onNavigateSection={scrollToSection} />

      {/* Floating WhatsApp Action & Mobile Quick Bar */}
      <FloatingWhatsApp />

      {/* Modals & Slide-out Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onScheduleVisit={handleScheduleVisitForProduct}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onRemoveFromWishlist={handleToggleWishlist}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

    </div>
  );
}
