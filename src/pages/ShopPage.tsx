import React, { useState, useMemo, useEffect } from 'react';
import { 
  Filter, SlidersHorizontal, Grid3X3, Grid2X2, X, ChevronDown, 
  RotateCcw, Sparkles, Lock, Unlock, Search
} from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { resolveProductImage, resolveWebpImage } from '../utils/imageUtils';
import { usePageSEO, DEFAULT_SEO } from '../utils/seo';

interface ShopPageProps {
  onNavigate: (path: string) => void;
  initialCategory?: string;
  initialCollection?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({ onNavigate, initialCategory, initialCollection }) => {
  usePageSEO(DEFAULT_SEO.shop);

  const { isB2BPriceUnlocked } = useApp();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedCollection, setSelectedCollection] = useState<string>(initialCollection || 'all');
  const [selectedFabric, setSelectedFabric] = useState<string>('all');
  const [selectedTechnique, setSelectedTechnique] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [gridCols, setGridCols] = useState<3 | 4>(3);

  // Sync state when props change
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialCollection) {
      setSelectedCollection(initialCollection);
    }
  }, [initialCollection]);

  // Available Filter Options
  const fabrics = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach(p => set.add(p.fabric));
    return Array.from(set);
  }, []);

  const techniques = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach(p => set.add(p.printTechnique));
    return Array.from(set);
  }, []);

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Collection filter
      if (selectedCollection !== 'all' && product.collection !== selectedCollection) {
        return false;
      }
      // Fabric filter
      if (selectedFabric !== 'all' && product.fabric !== selectedFabric) {
        return false;
      }
      // Technique filter
      if (selectedTechnique !== 'all' && product.printTechnique !== selectedTechnique) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches = 
          product.name.toLowerCase().includes(q) ||
          product.sku.toLowerCase().includes(q) ||
          product.fabric.toLowerCase().includes(q) ||
          product.tags.some(t => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      const priceA = a.indicativeRetailInr || a.wholesaleTiers[0]?.pricePerUnitInr || 0;
      const priceB = b.indicativeRetailInr || b.wholesaleTiers[0]?.pricePerUnitInr || 0;
      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'moq-low') return a.moq - b.moq;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0; // featured default
    });
  }, [selectedCategory, selectedCollection, selectedFabric, selectedTechnique, searchQuery, sortBy]);

  const activeFiltersCount = [
    selectedCategory !== 'all',
    selectedCollection !== 'all',
    selectedFabric !== 'all',
    selectedTechnique !== 'all',
    Boolean(searchQuery.trim())
  ].filter(Boolean).length;

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedCollection('all');
    setSelectedFabric('all');
    setSelectedTechnique('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-royal-body">
      {/* Page Header - Craft of Pink City Style */}
      <div className="bg-[#FAF0EB] text-[#241A16] rounded-[32px] p-8 md:p-12 relative overflow-hidden border border-[#D4AF37]/40 shadow-sm">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url('${resolveWebpImage('/products/tote-sanganeri-ruffle-lifestyle.jpg')}')` }}
        />
        <div className="absolute inset-0 bg-[#FAF0EB]/85" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FAF5EE] border border-[#EACAC0] rounded-full text-[#9B332C] text-xs font-bold uppercase tracking-wider mb-4 font-royal-title shadow-sm">
            <span>2026 Wholesale &amp; Export Catalog</span>
          </div>
          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight text-[#241A16] mb-3">
            Handcrafted Textile Catalog
          </h1>
          <p className="text-stone-700 font-royal-body text-base md:text-lg leading-relaxed">
            Browse our Jaipur hand block-printed apparel, quilted duffles, vanity pouches, and running pure cotton yardage. Direct artisan pricing with worldwide DHL/FedEx export logistics.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6 bg-[#FAF5EE] p-6 rounded-[28px] border border-[#D4AF37]/40 h-fit sticky top-28 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/30">
            <div className="flex items-center gap-2 font-royal-title font-bold text-[#1F1612] text-base">
              <Filter className="w-4 h-4 text-[#9B332C]" />
              <span>Filter Catalog</span>
            </div>
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs text-[#9B332C] hover:underline flex items-center gap-1 font-bold font-royal-title"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset ({activeFiltersCount})</span>
              </button>
            )}
          </div>

          {/* Search Box */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-1.5 font-royal-title">
              Search Design / Fabric
            </label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-stone-500" />
              <input
                type="text"
                placeholder="e.g. Indigo, Duffle, Mulmul..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs focus:outline-none focus:border-[#9B332C] text-[#1F1612]"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-2 font-royal-title">
              Product Category
            </label>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full text-left px-3.5 py-2 rounded-xl text-xs transition-colors flex items-center justify-between font-royal-title ${
                  selectedCategory === 'all'
                    ? 'bg-[#9B332C] text-white font-bold shadow-md'
                    : 'text-[#1F1612] hover:bg-[#FAF0EB]'
                }`}
              >
                <span>All Categories</span>
                <span className="text-[10px] font-mono opacity-80">{PRODUCTS.length}</span>
              </button>
              {CATEGORIES.map(cat => {
                const count = PRODUCTS.filter(p => p.category === cat.id).length;
                const isSelected = selectedCategory === cat.id;
                const activeColor = 
                  cat.id === 'bags' 
                    ? 'bg-[#1D4ED8] text-white font-bold shadow-md'
                    : cat.id === 'women'
                    ? 'bg-[#DB2777] text-white font-bold shadow-md'
                    : 'bg-[#0E7490] text-white font-bold shadow-md';

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs transition-colors flex items-center justify-between font-royal-title ${
                      isSelected
                        ? activeColor
                        : 'text-[#1F1612] hover:bg-[#FAF0EB]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        cat.id === 'bags' ? 'bg-[#2563EB]' : cat.id === 'women' ? 'bg-[#EC4899]' : 'bg-[#06B6D4]'
                      }`}></span>
                      <span>{cat.name}</span>
                    </span>
                    <span className="text-[10px] font-mono opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collection Filter */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-2 font-royal-title">
              Artisan Collection
            </label>
            <select
              value={selectedCollection}
              onChange={e => setSelectedCollection(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs focus:outline-none focus:border-[#9B332C] text-[#1F1612]"
            >
              <option value="all">All Heritage Collections</option>
              {COLLECTIONS.map(col => (
                <option key={col.id} value={col.name}>{col.name}</option>
              ))}
            </select>
          </div>

          {/* Base Fabric Filter */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-2 font-royal-title">
              Base Fabric
            </label>
            <select
              value={selectedFabric}
              onChange={e => setSelectedFabric(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs focus:outline-none focus:border-[#9B332C] text-[#1F1612]"
            >
              <option value="all">All Fabrics</option>
              {fabrics.map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          {/* Technique Filter */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-2 font-royal-title">
              Print / Dye Technique
            </label>
            <select
              value={selectedTechnique}
              onChange={e => setSelectedTechnique(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs focus:outline-none focus:border-[#9B332C] text-[#1F1612]"
            >
              <option value="all">All Techniques</option>
              {techniques.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </aside>

        {/* Product Grid & Controls */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Bar Controls */}
          <div className="bg-[#FAF5EE] p-4 sm:p-5 rounded-[24px] border border-[#D4AF37]/40 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden pill-btn-rose text-xs font-bold flex items-center gap-1.5"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
              </button>
              <span className="text-xs text-stone-700 font-medium">
                Showing <strong className="text-[#1F1612] font-bold">{filteredProducts.length}</strong> creations
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-600 hidden sm:inline">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="px-3.5 py-2 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs font-medium focus:outline-none focus:border-[#9B332C] text-[#1F1612]"
                >
                  <option value="featured">Featured / Best Sellers</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="moq-low">MOQ: Lowest First</option>
                  <option value="name">Product Name (A-Z)</option>
                </select>
              </div>

              {/* Grid Toggle Buttons */}
              <div className="hidden sm:flex items-center gap-1 bg-[#F5EDE1] border border-[#D4AF37]/30 p-1 rounded-xl">
                <button
                  onClick={() => setGridCols(3)}
                  className={`p-2 rounded-lg transition-all ${gridCols === 3 ? 'bg-[#9B332C] text-white shadow-sm' : 'text-stone-600 hover:text-[#9B332C]'}`}
                  title="3 Columns"
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridCols(4)}
                  className={`p-2 rounded-lg transition-all ${gridCols === 4 ? 'bg-[#9B332C] text-white shadow-sm' : 'text-stone-600 hover:text-[#9B332C]'}`}
                  title="4 Columns"
                >
                  <Grid2X2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-stone-600 font-bold font-royal-title">Active Filters:</span>
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EFF6FF] text-[#1D4ED8] border border-[#93C5FD] rounded-full text-xs font-semibold shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>
                  Category: {CATEGORIES.find(c => c.id === selectedCategory)?.name || selectedCategory}
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-700 ml-0.5" onClick={() => setSelectedCategory('all')} />
                </span>
              )}
              {selectedCollection !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FDF2F8] text-[#BE185D] border border-[#F472B6] rounded-full text-xs font-semibold shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899]"></span>
                  Collection: {selectedCollection}
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-700 ml-0.5" onClick={() => setSelectedCollection('all')} />
                </span>
              )}
              {selectedFabric !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] rounded-full text-xs font-semibold shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                  Fabric: {selectedFabric}
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-700 ml-0.5" onClick={() => setSelectedFabric('all')} />
                </span>
              )}
              {selectedTechnique !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] rounded-full text-xs font-semibold shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  Technique: {selectedTechnique}
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-700 ml-0.5" onClick={() => setSelectedTechnique('all')} />
                </span>
              )}
              {searchQuery.trim() && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ECFEFF] text-[#0E7490] border border-[#67E8F9] rounded-full text-xs font-semibold shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]"></span>
                  Query: "{searchQuery}"
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-700 ml-0.5" onClick={() => setSearchQuery('')} />
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-[#BE185D] hover:underline font-bold ml-1 font-royal-title"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-[#FAF5EE] rounded-[28px] p-12 text-center border-2 border-dashed border-[#D4AF37]/35 space-y-4 shadow-sm">
              <div className="w-16 h-16 bg-[#FAF0EB] rounded-full flex items-center justify-center mx-auto text-[#9B332C] border border-[#EACAC0]">
                <Search className="w-8 h-8 text-[#9B332C]" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-[#241A16]">No matching creations found</h3>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                We couldn't find any designs matching your specific combination of filters. Try clearing some filters or searching for something else.
              </p>
              <button
                onClick={resetFilters}
                className="pill-btn-rose text-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6`}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Slide-over Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-0 sm:p-4 flex items-end sm:items-center justify-center animate-fade-in lg:hidden">
          <div className="w-full max-w-md bg-[#FAF5EE] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#D4AF37]/40 max-h-[88vh] overflow-y-auto p-5 sm:p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-5 text-[#1F1612]">
            <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/30">
              <h3 className="font-playfair text-lg font-bold text-[#1F1612]">Filter Products</h3>
              <button onClick={() => setIsMobileFilterOpen(false)} aria-label="Close filters" className="min-w-[40px] min-h-[40px] flex items-center justify-center text-stone-500 hover:text-[#1F1612] rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-2 font-royal-title">Category</label>
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="w-full p-3 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs text-[#1F1612]"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Collection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-2 font-royal-title">Collection</label>
              <select
                value={selectedCollection}
                onChange={e => setSelectedCollection(e.target.value)}
                className="w-full p-3 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs text-[#1F1612]"
              >
                <option value="all">All Collections</option>
                {COLLECTIONS.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Fabric */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1F1612] mb-2 font-royal-title">Fabric</label>
              <select
                value={selectedFabric}
                onChange={e => setSelectedFabric(e.target.value)}
                className="w-full p-3 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs text-[#1F1612]"
              >
                <option value="all">All Fabrics</option>
                {fabrics.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 pt-4 border-t border-[#D4AF37]/30">
              <button
                onClick={resetFilters}
                className="flex-1 py-3 pill-btn-outline text-xs font-bold uppercase"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-3 pill-btn-rose text-xs font-bold uppercase"
              >
                Show {filteredProducts.length} Items
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopPage;
