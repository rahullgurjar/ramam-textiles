import React from 'react';
import { ArrowLeft, Sparkles, ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { resolveProductImage, resolveWebpImage } from '../utils/imageUtils';
import { usePageSEO } from '../utils/seo';

interface CategoryPageProps {
  categoryId: string;
  onNavigate: (path: string) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categoryId, onNavigate }) => {
  const category = CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[0];
  const categoryProducts = PRODUCTS.filter(p => p.category === category.id);

  usePageSEO({
    title: `Wholesale ${category.name} — Hand Block Print | Ramam Textiles`,
    description: `Wholesale ${category.name.toLowerCase()} direct from our Jaipur manufacturer for boutiques, resellers, and private label brands. ${category.description}`,
    path: `/category/${category.id}`,
    image: category.image
  });

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-10 font-royal-body">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-500 font-royal-body">
        <button onClick={() => { onNavigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#9B332C] hover:underline font-royal-title font-bold">Atelier</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <button onClick={() => { onNavigate('/shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#9B332C] hover:underline font-royal-title font-bold">Catalog</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="text-[#241A16] font-bold font-royal-title">{category.name}</span>
      </nav>

      {/* Category Hero Banner */}
      <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#FAF0EB] text-[#241A16] min-h-[200px] sm:min-h-[260px] flex items-center p-5 sm:p-10 md:p-12 shadow-sm border border-[#D4AF37]/35">
        <picture className="absolute inset-0 w-full h-full block">
          <source srcSet={resolveWebpImage(category.image)} type="image/webp" />
          <img
            src={resolveProductImage(category.image)}
            alt={category.name}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover opacity-15 scale-105"
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              if (!target.dataset.fallbackTried) {
                target.dataset.fallbackTried = 'true';
                target.src = resolveProductImage('/products/duffle-kantha-patchwork.jpg');
              }
            }}
          />
        </picture>
        <div className="absolute inset-0 bg-[#FAF0EB]/80" />
        <div className="absolute inset-0 bg-jaipur-jaali opacity-30 pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FAF5EE] border border-[#EACAC0] rounded-full text-[#9B332C] text-xs font-bold uppercase tracking-wider font-royal-title shadow-sm">
            <span>Jaipur Hand Block Line</span>
          </div>
          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight text-[#241A16]">
            {category.name}
          </h1>
          <p className="text-stone-700 font-royal-body text-base md:text-lg leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/25">
          <span className="text-xs text-stone-600 font-medium font-royal-body">
            Showing <strong className="text-[#241A16] font-bold">{categoryProducts.length}</strong> handcrafted designs in this line
          </span>
          <button
            onClick={() => { onNavigate('/shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="pill-btn-outline text-xs bg-[#FAF5EE] border border-[#D4AF37]/40"
          >
            View All Categories →
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {categoryProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
