import React, { useState } from 'react';
import { 
  ArrowRight, Sparkles, ShieldCheck, Truck, Layers, Award, CheckCircle2,
  Eye, PhoneCall, ChevronRight, Compass, Heart, Scissors, Clock, Globe2, MapPin, Feather
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import { FEATURED_JOURNAL_PREVIEWS, TOTAL_JOURNAL_COUNT } from '../data/featuredJournal';
import { ProductCard } from '../components/ProductCard';
import { InstagramIcon } from '../components/InstagramIcon';
const BulkOrderEnquiryForm = React.lazy(() => import('../components/BulkOrderEnquiryForm').then(m => ({ default: m.BulkOrderEnquiryForm })));
import { resolveProductImage, resolveWebpImage, resolveAvifImage } from '../utils/imageUtils';
import { usePageSEO, DEFAULT_SEO } from '../utils/seo';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  usePageSEO(DEFAULT_SEO.home);

  const { openQuickQuote, showToast } = useApp();
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('all');
  const [showAllHomeProducts, setShowAllHomeProducts] = useState<boolean>(false);
  const [activeCraftCluster, setActiveCraftCluster] = useState<'sanganer' | 'bagru' | 'kantha'>('sanganer');
  const filteredProducts = activeCategoryTab === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategoryTab);
  const displayedProducts = activeCategoryTab === 'all' && !showAllHomeProducts
    ? filteredProducts.slice(0, 12)
    : filteredProducts;

  return (
    <div className="space-y-12 sm:space-y-16 md:space-y-24 bg-[#F5EEE6] text-[#241A16]">
      
      {/* =========================================================================
          1. HERO SECTION - SIGNATURE CRAFT OF PINK CITY SPLIT HERO
          ========================================================================= */}
      <section className="relative pt-3 pb-6 sm:pt-6 sm:pb-12 lg:pt-10 lg:pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Heading, Subtext, Action Buttons */}
            <div className="lg:col-span-6 xl:col-span-7 space-y-4 sm:space-y-6 text-left">
              
              {/* Crafted in Jaipur Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF5EE] border border-[#D4AF37]/45 text-[#9B332C] text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase font-royal-title shadow-sm">
                <Sparkles className="w-3 h-3 text-[#9B332C]" />
                <span>Jaipur Atelier • Est. Rajasthan</span>
              </div>

              {/* Editorial Headline */}
              <h1 className="font-playfair text-[31px] sm:text-5xl md:text-6xl lg:text-[58px] xl:text-[66px] font-medium text-[#241A16] leading-[1.1] tracking-tight">
                Authentic Hand Block Textiles &amp; Quilted Bags, <span className="italic font-editorial font-normal text-[#9B332C]">Crafted</span> in Jaipur.
              </h1>

              {/* Subtext */}
              <p className="text-stone-700 font-royal-body text-[13px] sm:text-base lg:text-lg leading-relaxed max-w-xl">
                Direct workshop manufacturing of pure cotton hand-block fabrics, channel-quilted travel duffles, and artisanal vanity cases for global boutiques.
              </p>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  onMouseEnter={() => import('./ShopPage')}
                  onClick={() => onNavigate('/shop')}
                  className="pill-btn-rani flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-full shadow-md text-center"
                >
                  <span>Catalog ({PRODUCTS.length})</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                <button
                  onMouseEnter={() => import('./BulkOrderEnquiryPage')}
                  onClick={() => onNavigate('/bulk-enquiry')}
                  className="pill-btn-outline flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-full border-[#241A16]/30 hover:border-[#9B332C] hover:text-[#9B332C] text-center"
                >
                  <Scissors className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9B332C]" />
                  <span>Custom &amp; Bulk</span>
                </button>
              </div>

            </div>

            {/* Right Column: Clean Editorial Atelier Showcase */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="relative bg-[#FCF9F4] rounded-[24px] sm:rounded-[34px] p-3 sm:p-5 border border-[#D4AF37]/35 shadow-lg overflow-hidden">

                {/* Hero Showcase Image */}
                <div className="aspect-[4/4.3] sm:aspect-[4/4.5] rounded-[18px] sm:rounded-[26px] overflow-hidden bg-[#F0E6D8] shadow-inner relative group">
                  <picture className="w-full h-full block">
                    <source
                      media="(max-width: 640px)"
                      srcSet="/products/duffle-kantha-patchwork-mobile.avif"
                      type="image/avif"
                    />
                    <source
                      media="(max-width: 640px)"
                      srcSet="/products/duffle-kantha-patchwork-mobile.webp"
                      type="image/webp"
                    />
                    <source
                      srcSet={resolveAvifImage('/products/duffle-kantha-patchwork.jpg')}
                      type="image/avif"
                    />
                    <source
                      srcSet={resolveWebpImage('/products/duffle-kantha-patchwork.jpg')}
                      type="image/webp"
                    />
                    <img
                      src={resolveProductImage('/products/duffle-kantha-patchwork.jpg')}
                      alt="Artisan Jaipur Hand Block Quilted Patchwork Duffle Bag"
                      width="768"
                      height="864"
                      loading="eager"
                      // @ts-ignore
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </picture>
                  {/* Subtle Gradient Shade at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A120E]/85 via-[#1A120E]/35 to-transparent flex items-end justify-between p-4 sm:p-5">
                    <div className="text-white">
                      <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-[0.2em] text-[#E5C058] font-royal-title block">
                        Signature Collection &bull; 100% Cotton
                      </span>
                      <h3 className="font-playfair text-base sm:text-xl font-bold text-white mt-0.5">
                        Barmer Kantha Quilted Duffle
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Small Bottom Tag */}
                <div className="mt-3 sm:mt-4 flex items-center justify-between text-[11px] sm:text-xs text-stone-600 font-royal-body px-1">
                  <span className="font-medium">Hand-stitched channel padding</span>
                  <button 
                    onClick={() => { onNavigate('/category/bags'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="text-[#9B332C] hover:text-[#241A16] font-bold font-royal-title flex items-center gap-1 transition-colors"
                  >
                    <span>Explore Duffles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. JAIPUR CRAFT CLUSTERS INTERACTIVE ATLAS
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 content-visibility-auto">
        <div className="bg-[#EFE4D6] rounded-[24px] sm:rounded-[32px] p-4 sm:p-10 border border-[#D4AF37]/30 shadow-sm relative overflow-hidden">
          
          <div className="max-w-3xl mb-5 sm:mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF5EE] border border-[#D4AF37]/40 text-[#9B332C] text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase font-royal-title mb-2.5 shadow-sm">
              <MapPin className="w-3 h-3 text-[#9B332C]" />
              <span>Rajasthan Heritage Clusters</span>
            </div>
            <h2 className="font-playfair text-2xl sm:text-4xl text-[#241A16] font-bold tracking-tight">
              The Artisan Craft Quarters of Jaipur
            </h2>
            <p className="text-stone-700 font-royal-body text-xs sm:text-base mt-1.5 sm:mt-2 leading-relaxed">
              Every Ramam Textiles piece originates in historic Rajasthani craft settlements preserving centuries-old hand block carving and botanical dyeing.
            </p>
          </div>

          {/* Mobile Segmented Tab Switcher (Clean & Compact) */}
          <div className="md:hidden grid grid-cols-3 gap-1.5 p-1 bg-[#FAF5EE] rounded-2xl border border-[#D4AF37]/30 mb-4 shadow-sm">
            {([
              { id: 'sanganer', label: 'Sanganer' },
              { id: 'bagru', label: 'Bagru Indigo' },
              { id: 'kantha', label: 'Kantha Craft' },
            ] as const).map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCraftCluster(tab.id)}
                className={`py-2.5 px-2 rounded-xl text-[11px] font-royal-title font-bold uppercase tracking-wider transition-all touch-manipulation ${
                  activeCraftCluster === tab.id
                    ? 'bg-[#9B332C] text-[#FAF5EE] shadow-sm'
                    : 'text-stone-600 hover:text-[#241A16]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Desktop 3-Column Selector Cards */}
          <div className="hidden md:grid grid-cols-3 gap-4 mb-6">
            <div
              onMouseEnter={() => setActiveCraftCluster('sanganer')}
              onClick={() => {
                onNavigate('/blog/sanganeri-vs-bagru-print-differences');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`p-5 rounded-2xl text-left transition-all border cursor-pointer ${
                activeCraftCluster === 'sanganer'
                  ? 'bg-[#FCF9F4] border-[#9B332C] shadow-md'
                  : 'bg-[#FAF5EE] border-[#D4AF37]/30 hover:border-[#9B332C]/60 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF0EB] text-[#9B332C] border border-[#EACAC0] font-royal-title">
                  Floral Block Print
                </span>
                <span className="text-[11px] font-bold text-[#9B332C] flex items-center gap-1 font-royal-title">
                  <span>Story</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
              <h3 className={`font-playfair font-bold text-lg leading-snug ${activeCraftCluster === 'sanganer' ? 'text-[#9B332C]' : 'text-[#241A16]'}`}>
                Sanganer Atelier
              </h3>
              <p className="text-xs text-stone-600 font-royal-body mt-1 leading-relaxed">
                Delicate botanical bootis and Mughal trellis patterns printed on pure combed cotton.
              </p>
            </div>

            <div
              onMouseEnter={() => setActiveCraftCluster('bagru')}
              onClick={() => {
                onNavigate('/blog/alchemy-of-bagru-dabu-indigo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`p-5 rounded-2xl text-left transition-all border cursor-pointer ${
                activeCraftCluster === 'bagru'
                  ? 'bg-[#FCF9F4] border-[#9B332C] shadow-md'
                  : 'bg-[#FAF5EE] border-[#D4AF37]/30 hover:border-[#9B332C]/60 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF0EB] text-[#9B332C] border border-[#EACAC0] font-royal-title">
                  Dabu &amp; Indigo
                </span>
                <span className="text-[11px] font-bold text-[#9B332C] flex items-center gap-1 font-royal-title">
                  <span>Story</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
              <h3 className={`font-playfair font-bold text-lg leading-snug ${activeCraftCluster === 'bagru' ? 'text-[#9B332C]' : 'text-[#241A16]'}`}>
                Bagru Indigo Works
              </h3>
              <p className="text-xs text-stone-600 font-royal-body mt-1 leading-relaxed">
                Natural fermented indigo, clay mud-resist stamps, and sun-curing on riverbank fields.
              </p>
            </div>

            <div
              onMouseEnter={() => setActiveCraftCluster('kantha')}
              onClick={() => {
                onNavigate('/craftsmanship');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`p-5 rounded-2xl text-left transition-all border cursor-pointer ${
                activeCraftCluster === 'kantha'
                  ? 'bg-[#FCF9F4] border-[#9B332C] shadow-md'
                  : 'bg-[#FAF5EE] border-[#D4AF37]/30 hover:border-[#9B332C]/60 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF0EB] text-[#9B332C] border border-[#EACAC0] font-royal-title">
                  Quilted Stitching
                </span>
                <span className="text-[11px] font-bold text-[#9B332C] flex items-center gap-1 font-royal-title">
                  <span>Story</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
              <h3 className={`font-playfair font-bold text-lg leading-snug ${activeCraftCluster === 'kantha' ? 'text-[#9B332C]' : 'text-[#241A16]'}`}>
                Barmer Kantha Stitching
              </h3>
              <p className="text-xs text-stone-600 font-royal-body mt-1 leading-relaxed">
                Double-channel padded cotton batting, running kantha needlework, and candy-stripe piping.
              </p>
            </div>
          </div>

          {/* Interactive Cluster Spotlight Panel */}
          <div className="rounded-2xl p-4 sm:p-6 border shadow-sm mb-4 sm:mb-6 transition-all bg-[#FCF9F4] border-[#D4AF37]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
              
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-3 sm:space-y-4 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold font-royal-title uppercase tracking-wider border bg-[#FAF0EB] border-[#EACAC0] text-[#9B332C]">
                  <span>Artisan Craft Cluster</span>
                  <span>•</span>
                  <span>
                    {activeCraftCluster === 'sanganer' && 'Sanganer Woodblock Guild'}
                    {activeCraftCluster === 'bagru' && 'Bagru Dabu & Indigo Vats'}
                    {activeCraftCluster === 'kantha' && 'Barmer Hand Quilting'}
                  </span>
                </div>

                <h3 className="font-playfair text-lg sm:text-2xl font-bold text-[#241A16] leading-snug">
                  {activeCraftCluster === 'sanganer' && 'Centuries-Old Fine Flora Block Printing on Pure Cotton'}
                  {activeCraftCluster === 'bagru' && 'Fermented Natural Indigo Wells & Riverbed Mud Resist'}
                  {activeCraftCluster === 'kantha' && 'Tactile Hand-Stitched Channels & Heirloom Quilted Padding'}
                </h3>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-royal-body">
                  {activeCraftCluster === 'sanganer' && 'Originating over 500 years ago along the Saraswati river basin, Sanganeri printing is revered for delicate floral bootis, intricate Mughal trellises, and crisp outlines hand-pressed onto combed cotton.'}
                  {activeCraftCluster === 'bagru' && 'Bagru is world-renowned for its 300-year-old Dabu mud-resist method. Natural clay, tree gum, and saw dust are stamped before sun-drying and dipping in deep natural indigo ferment wells.'}
                  {activeCraftCluster === 'kantha' && 'Rooted in Thar desert artisanal traditions, Kantha quilting sandwiches soft combed cotton wadding between hand-printed layers, finished with running kantha needlework and signature handles.'}
                </p>

                {/* Craft Badges */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {(activeCraftCluster === 'sanganer' 
                    ? ['Pure Combed Cotton', 'Hand-Carved Teak Blocks', 'AZO-Free Pigments'] 
                    : activeCraftCluster === 'bagru' 
                    ? ['Fermented Indigo', 'Dabu Mud-Resist Clay', 'Riverbed Sun-Cured'] 
                    : ['Pure Cotton Batting', 'Dense Kantha Channels', 'Travel Durability']
                  ).map(tag => (
                    <span 
                      key={tag} 
                      className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-medium font-royal-body border bg-[#FAF5EE] text-[#241A16] border-[#D4AF37]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action CTA */}
                <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    onClick={() => { onNavigate('/shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="pill-btn-rani px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase rounded-full shadow-sm flex items-center gap-2"
                  >
                    <span>Explore {activeCraftCluster === 'sanganer' ? 'Sanganeri' : activeCraftCluster === 'bagru' ? 'Bagru Indigo' : 'Kantha Quilted'} Pieces</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => { onNavigate('/craftsmanship'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="pill-btn-outline px-4 py-2.5 text-[11px] sm:text-xs font-bold uppercase rounded-full flex items-center gap-1.5 border-[#D4AF37]/40 text-[#241A16] hover:border-[#9B332C] hover:text-[#9B332C]"
                  >
                    <span>Craft Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Image Card */}
              <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#F0E6D8] border border-[#D4AF37]/30 shadow-inner relative group order-1 lg:order-2">
                <picture className="w-full h-full block">
                  <source
                    srcSet={resolveWebpImage(
                      activeCraftCluster === 'sanganer'
                        ? '/products/vanity-trio-turquoise.jpg'
                        : activeCraftCluster === 'bagru'
                        ? '/products/duffle-indigo.jpg'
                        : '/products/duffle-kantha-patchwork.jpg'
                    )}
                    type="image/webp"
                  />
                  <img
                    src={resolveProductImage(
                      activeCraftCluster === 'sanganer'
                        ? '/products/vanity-trio-turquoise.jpg'
                        : activeCraftCluster === 'bagru'
                        ? '/products/duffle-indigo.jpg'
                        : '/products/duffle-kantha-patchwork.jpg'
                    )}
                    alt={activeCraftCluster}
                    width="800"
                    height="600"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </picture>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A120E]/80 via-[#1A120E]/30 to-transparent p-3.5 text-white">
                  <span className="text-[9.5px] uppercase font-bold tracking-widest text-[#E5C058] font-royal-title block">
                    Authentic Jaipur Atelier
                  </span>
                  <span className="font-playfair text-sm font-bold">
                    {activeCraftCluster === 'sanganer' ? 'Turquoise Sanganeri Cosmetic Trio' : activeCraftCluster === 'bagru' ? 'Indigo Mughal Travel Duffle' : 'Barmer Kantha Patchwork Duffle'}
                  </span>
                </div>
              </div>

            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#D4AF37]/25 text-[11px] sm:text-xs font-royal-title">
            <span className="text-[#241A16] font-bold">GI-Certified Jaipur Craftsmanship</span>
            <button 
              onClick={() => { onNavigate('/craftsmanship'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-[#9B332C] hover:text-[#241A16] font-bold flex items-center gap-1 transition-colors"
            >
              <span>Full craft story</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CATEGORY PILLARS SHOWCASE (HORIZONTAL SWIPE ON MOBILE)
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left md:text-center max-w-3xl md:mx-auto mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF5EE] border border-[#D4AF37]/40 text-[#9B332C] text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase font-royal-title mb-2.5">
            <span>Curated Collections</span>
          </div>
          <h2 className="font-playfair text-2xl sm:text-4xl text-[#241A16] font-bold tracking-tight">
            Handcrafted Lines of Rajasthan
          </h2>
          <p className="text-stone-600 font-royal-body text-xs sm:text-base leading-relaxed mt-1.5">
            Jaipur quilted duffles, ruffle tote bags, 3-piece vanity sets, and yoga carriers.
          </p>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`/category/${cat.id}`}
              onMouseEnter={() => import('./CategoryPage')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/category/${cat.id}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative w-[78vw] max-w-[310px] md:w-auto md:max-w-none shrink-0 snap-start h-80 sm:h-96 rounded-[24px] sm:rounded-[28px] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-[#FAF5EE] border border-[#D4AF37]/35 hover:border-[#9B332C] block text-left"
            >
              <picture className="w-full h-full block">
                <source srcSet={resolveWebpImage(cat.image)} type="image/webp" />
                <img
                  src={resolveProductImage(cat.image)}
                  alt={cat.name}
                  width="600"
                  height="800"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/90 via-[#1A120E]/35 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white flex flex-col justify-end">
                <span className="text-[9.5px] sm:text-[10.5px] font-royal-title uppercase tracking-widest mb-1.5 font-bold px-2.5 py-0.5 rounded-full w-fit bg-[#FAF5EE]/15 backdrop-blur-md text-[#E5C058] border border-[#D4AF37]/40">
                  {cat.id === 'bags' ? 'Bagru Indigo & Duffles' : cat.id === 'women' ? 'Sanganer Floral Sets' : 'Organizers & Carriers'}
                </span>
                <h3 className="font-playfair text-lg sm:text-2xl font-bold text-white group-hover:text-[#FAF3DC] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs font-royal-body text-stone-200 mt-1 line-clamp-2">
                  {cat.description}
                </p>

                <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-royal-title uppercase tracking-widest text-[#E5C058] group-hover:translate-x-1.5 transition-transform font-bold">
                  <span>View Collection</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* =========================================================================
          4. SIGNATURE PRODUCTS (2-COLUMN MOBILE GALLERY + CURATED SHOWCASE)
          ========================================================================= */}
      <section className="bg-[#EFE4D6] py-12 md:py-24 border-y border-[#D4AF37]/30 relative">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 gap-4">
            <div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#9B332C] font-bold mb-1.5 font-royal-title">
                Ready-To-Order &amp; Custom Production
              </div>
              <h2 className="font-playfair text-2xl sm:text-4xl text-[#241A16] font-bold tracking-tight">
                Signature Hand Block Creations
              </h2>
              <p className="text-stone-700 font-royal-body text-xs sm:text-base mt-1">
                Jaipur handcrafted pieces with pure cotton batting and export-grade stitching.
              </p>
            </div>

            {/* Category Filter Pill Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none -mx-3.5 px-3.5 md:mx-0 md:px-0">
              <button
                onClick={() => setActiveCategoryTab('all')}
                className={`pill-nav-btn text-[11px] ${
                  activeCategoryTab === 'all'
                    ? 'bg-[#9B332C] text-white border-[#9B332C] shadow-sm'
                    : 'hover:border-[#9B332C]'
                }`}
              >
                All ({PRODUCTS.length})
              </button>
              {CATEGORIES.map(cat => {
                const isActive = activeCategoryTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryTab(cat.id)}
                    className={`pill-nav-btn text-[11px] ${
                      isActive ? 'bg-[#9B332C] text-white border-[#9B332C] shadow-sm' : 'hover:border-[#9B332C]'
                    }`}
                  >
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Mobile Luxury Product Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-8">
            {displayedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="mt-8 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-3">
            {activeCategoryTab === 'all' && filteredProducts.length > 12 && !showAllHomeProducts && (
              <button
                type="button"
                onClick={() => setShowAllHomeProducts(true)}
                className="pill-btn-outline inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs uppercase tracking-wider rounded-full w-full sm:w-auto"
              >
                <span>Show All {PRODUCTS.length} Styles Here</span>
              </button>
            )}
            <button
              onMouseEnter={() => import('./ShopPage')}
              onClick={() => onNavigate('/shop')}
              className="pill-btn-rose inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 text-xs uppercase tracking-wider rounded-full shadow-lg w-full sm:w-auto text-center"
            >
              <span>Open Full Catalog ({PRODUCTS.length} SKUs)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. THE ARTISAN STORY & HERITAGE
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 content-visibility-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Visual Showcase with Real Product */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/5] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xl border-2 sm:border-4 border-[#FAF5EE] bg-[#F0E6D8]">
                <picture className="w-full h-full block">
                  <source srcSet={resolveWebpImage('/products/duffle-pink-botanical.jpg')} type="image/webp" />
                  <img
                    src={resolveProductImage('/products/duffle-pink-botanical.jpg')}
                    alt="Jaipur Hand Block Printed Quilted Weekender Bag"
                    width="640"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>

              {/* Overlapping Royal Medallion */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:-right-8 bg-[#FCF9F4] text-[#241A16] p-4 sm:p-6 rounded-2xl sm:rounded-[28px] shadow-lg border border-[#D4AF37]/40 max-w-full sm:max-w-xs">
                <div className="flex items-center gap-2 text-[#9B332C] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 font-royal-title">
                  <Award className="w-4 h-4 text-[#9B332C]" />
                  <span>Generational Jaipur Artistry</span>
                </div>
                <div className="font-playfair text-base sm:text-lg font-bold text-[#241A16]">Pure Quilted Indian Cotton</div>
                <p className="text-[11px] font-royal-body text-stone-700 mt-1 leading-relaxed">
                  Hand-stamped with wooden Sheesham blocks, channel-quilted with cotton batting, and finished with candy-stripe piping.
                </p>
              </div>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF5EE] border border-[#D4AF37]/40 text-[#9B332C] text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase font-royal-title">
              <Sparkles className="w-3.5 h-3.5 text-[#9B332C]" />
              <span>Living Heritage of Rajasthan</span>
            </div>

            <h2 className="font-playfair text-2xl sm:text-4xl lg:text-5xl text-[#241A16] font-bold leading-tight">
              Where Ancient Mud-Resist Meets Modern Travel Accessories.
            </h2>

            <p className="text-stone-700 font-royal-body text-sm sm:text-lg leading-relaxed">
              At <strong>Ramam Textiles</strong>, every bag is crafted in our Bagru and Sanganer workshops, where master printers stamp Mughal botanicals, rose bootas, and wildlife motifs onto 100% pure combed cotton.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-1">
              <div className="p-3.5 sm:p-4 bg-[#FCF9F4] rounded-2xl border border-[#D4AF37]/30 shadow-sm">
                <h4 className="font-royal-title font-bold text-[#241A16] text-xs sm:text-sm mb-1">Channel Quilting</h4>
                <p className="text-[11px] sm:text-xs font-royal-body text-stone-600">Soft combed cotton batting for structured travel durability.</p>
              </div>

              <div className="p-3.5 sm:p-4 bg-[#FCF9F4] rounded-2xl border border-[#D4AF37]/30 shadow-sm">
                <h4 className="font-royal-title font-bold text-[#241A16] text-xs sm:text-sm mb-1">Artisan Trims</h4>
                <p className="text-[11px] sm:text-xs font-royal-body text-stone-600">Signature striped carry handles, piping, and solid brass clips.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => { onNavigate('/craftsmanship'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="pill-btn-rose rounded-full px-6 py-3"
              >
                <span>Our Craft Process</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => { onNavigate('/about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="pill-btn-outline rounded-full px-6 py-3"
              >
                About Atelier
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. EDITORIAL LOOKBOOK PREVIEW (HORIZONTAL SWIPE ON MOBILE)
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 content-visibility-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 gap-3 sm:gap-4">
          <div>
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#9B332C] font-bold mb-1.5 font-royal-title">
              Editorial Lookbook
            </div>
            <h2 className="font-playfair text-2xl sm:text-4xl text-[#241A16] font-bold tracking-tight">
              2026 Quilted Lookbook
            </h2>
            <p className="text-stone-700 font-royal-body text-xs sm:text-base mt-1">
              Hand block-printed duffles, totes, vanity boxes, and yoga mat bags.
            </p>
          </div>

          <button
            onMouseEnter={() => import('./LookbookPage')}
            onClick={() => onNavigate('/lookbook')}
            className="pill-btn-outline rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider w-fit"
          >
            <span>Editorial Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 scrollbar-none">
          {LOOKBOOK_ITEMS.slice(0, 3).map((item) => (
            <div 
              key={item.id}
              onMouseEnter={() => import('./LookbookPage')}
              onClick={() => onNavigate('/lookbook')}
              className="group relative w-[74vw] max-w-[290px] md:w-auto md:max-w-none shrink-0 snap-start rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-md cursor-pointer aspect-[3/4] bg-[#FAF5EE] border border-[#D4AF37]/35 hover:border-[#9B332C] transition-all"
            >
              <picture className="w-full h-full block">
                <source srcSet={resolveWebpImage(item.image)} type="image/webp" />
                <img
                  src={resolveProductImage(item.image)}
                  alt={item.title}
                  width="600"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/90 via-[#1A120E]/25 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <span className="text-[9.5px] sm:text-[10px] font-royal-title uppercase tracking-widest text-[#E5C058] font-bold">{item.season}</span>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-white mt-1 group-hover:text-[#F5E6B5] transition-colors">{item.title}</h3>
                <p className="text-xs font-royal-body text-stone-300 mt-1 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          8. WHOLESALE BUYER ADVANTAGES & LOGISTICS (UNIFIED LUXURY PALETTE)
          ========================================================================= */}
      <section className="bg-[#EFE4D6]/85 py-12 md:py-20 border-y border-[#D4AF37]/30 content-visibility-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left md:text-center max-w-3xl md:mx-auto mb-7 sm:mb-12">
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#9B332C] font-bold mb-1.5 font-royal-title">
              Jaipur Manufacturing Partner
            </div>
            <h2 className="font-playfair text-2xl sm:text-4xl text-[#241A16] font-bold tracking-tight">
              Why Global Boutiques Partner With Ramam Textiles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            <div 
              onClick={() => { onNavigate('/custom-manufacturing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="p-5 sm:p-8 bg-[#FCF9F4] rounded-2xl sm:rounded-[28px] shadow-sm border border-[#D4AF37]/35 hover:border-[#9B332C] hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FAF0EB] text-[#9B332C] rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 border border-[#EACAC0]">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#9B332C]" />
                </div>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#241A16] mb-1.5">4-Point Quality Inspection</h3>
                <p className="text-xs font-royal-body text-stone-600 leading-relaxed">
                  Every stitched piece undergoes zero-defect inspection for zipper durability, strap tensile strength, quilting alignment, and clean binding.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between text-[11px] font-royal-title font-bold text-[#9B332C]">
                <span>OEM &amp; Quality Standards</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <div 
              onClick={() => { onNavigate('/wholesale'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="p-5 sm:p-8 bg-[#FCF9F4] rounded-2xl sm:rounded-[28px] shadow-sm border border-[#D4AF37]/35 hover:border-[#9B332C] hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FAF0EB] text-[#9B332C] rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 border border-[#EACAC0]">
                  <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-[#9B332C]" />
                </div>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#241A16] mb-1.5">Doorstep Air Express Freight</h3>
                <p className="text-xs font-royal-body text-stone-600 leading-relaxed">
                  Direct DHL / FedEx Express air shipments worldwide (4–7 business days) with full Certificate of Origin and customs clearance handled.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between text-[11px] font-royal-title font-bold text-[#9B332C]">
                <span>Wholesale Logistics Portal</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <div 
              onClick={() => { onNavigate('/bulk-enquiry'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="p-5 sm:p-8 bg-[#FCF9F4] rounded-2xl sm:rounded-[28px] shadow-sm border border-[#D4AF37]/35 hover:border-[#9B332C] hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FAF0EB] text-[#9B332C] rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 border border-[#EACAC0]">
                  <Scissors className="w-5 h-5 sm:w-6 sm:h-6 text-[#9B332C]" />
                </div>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#241A16] mb-1.5">Low MOQ &amp; Custom Labels</h3>
                <p className="text-xs font-royal-body text-stone-600 leading-relaxed">
                  Start with 20–25 pieces per style. Custom carved woodblocks, woven brand tags, and retail packaging tailored to your label.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between text-[11px] font-royal-title font-bold text-[#9B332C]">
                <span>Request Bulk Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. BULK ORDER ENQUIRY & WHOLESALE QUOTATION
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 content-visibility-auto">
        <React.Suspense fallback={
          <div className="min-h-[380px] rounded-[32px] bg-[#FAF5EE] border border-[#D4AF37]/35 flex flex-col items-center justify-center p-8 text-center">
            <span className="font-royal-title text-sm uppercase tracking-widest text-[#9B332C] font-bold">
              Ramam Textiles Wholesale Atelier
            </span>
            <span className="text-xs text-stone-500 font-royal-body mt-1">
              Preparing custom enquiry portal...
            </span>
          </div>
        }>
          <BulkOrderEnquiryForm id="bulk-enquiry" />
        </React.Suspense>
      </section>

      {/* =========================================================================
          10. JOURNAL & BLOG PREVIEW (HORIZONTAL SWIPE ON MOBILE)
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 content-visibility-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 gap-3 sm:gap-4">
          <div>
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#9B332C] font-bold mb-1.5 font-royal-title">
              Jaipur Craft Chronicles &amp; Artisan Blog
            </div>
            <h2 className="font-playfair text-2xl sm:text-4xl text-[#241A16] font-bold tracking-tight">
              Artisan Stories &amp; Sourcing Guides
            </h2>
          </div>

          <button
            onMouseEnter={() => import('./JournalPage')}
            onClick={() => onNavigate('/blog')}
            className="pill-btn-outline rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider w-fit"
          >
            <span>Read All {TOTAL_JOURNAL_COUNT} Guides</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 scrollbar-none">
          {FEATURED_JOURNAL_PREVIEWS.map(post => (
            <a 
              key={post.id}
              href={`/blog/${post.slug}`}
              onMouseEnter={() => import('./JournalDetailPage')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group w-[78vw] max-w-[310px] md:w-auto md:max-w-none shrink-0 snap-start bg-[#FCF9F4] rounded-2xl sm:rounded-[28px] overflow-hidden shadow-sm border border-[#D4AF37]/35 hover:border-[#9B332C] hover:shadow-xl transition-all cursor-pointer flex flex-col hover:-translate-y-1 block text-left"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <picture className="w-full h-full block">
                  <source srcSet={resolveWebpImage(post.image)} type="image/webp" />
                  <img
                    src={resolveProductImage(post.image)}
                    alt={post.title}
                    width="640"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </picture>
                <span className="absolute top-3 left-3 bg-[#FAF5EE]/95 backdrop-blur-md text-[#9B332C] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-royal-title border border-[#D4AF37]/40 shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between font-royal-body">
                <div>
                  <div className="text-[11px] text-stone-500 mb-2 flex items-center gap-2 font-mono">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-[#1F1612] group-hover:text-[#9B332C] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D4AF37]/25 flex items-center justify-between text-xs font-royal-title font-bold text-[#1F1612]">
                  <span className="text-[#9B332C]">Read Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#9B332C]" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
