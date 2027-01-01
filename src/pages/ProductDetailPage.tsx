import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, CheckCircle2, ShieldCheck, Truck, Sparkles, Heart, 
  Share2, Layers, HelpCircle, Package, Award, Scissors,
  Plus, Minus, Info, ChevronRight, FileText, Download, Star,
  ZoomIn, MessageCircle, Ruler, Maximize2, X
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { InstagramIcon } from '../components/InstagramIcon';
import { resolveProductImage, resolveWebpImage, resolveAvifImage } from '../utils/imageUtils';
import { buildWhatsAppPriceEnquiryUrl } from '../utils/whatsapp';
import { usePageSEO } from '../utils/seo';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, onNavigate }) => {
  const { 
    addToInquiry, 
    openQuickQuote, 
    showToast,
    openPolicyModal 
  } = useApp();

  const product = PRODUCTS.find(p => p.slug === slug) || PRODUCTS[0];

  usePageSEO({
    title: `${product.name} Wholesale — Hand Block Print, Jaipur Manufacturer | Ramam Textiles`,
    description: `Order ${product.name} (${product.sizes[0] || 'standard size'}, ${product.sku}) in bulk directly from Jaipur manufacturer. View size, MOQ and ${product.leadTime} lead time on page — get wholesale catalogue on WhatsApp.`,
    path: `/product/${product.slug}`,
    image: product.images[0]
  });

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Original Artisanal');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');
  const [quantity, setQuantity] = useState(product.moq || 25);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'wholesale' | 'custom'>('details');

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedColor(product.colors[0] || 'Original Artisanal');
    setSelectedSize(product.sizes[0] || 'Standard');
    setQuantity(product.moq || 25);
  }, [slug, product]);

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToBasket = () => {
    addToInquiry({
      product,
      selectedColor,
      selectedSize,
      quantity,
    });
    showToast(`Added ${quantity} pcs of ${product.name} to RFQ basket`, 'success');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} from Ramam Textiles Jaipur`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'info');
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Ramam Textiles Jaipur, I am interested in wholesale order for:\n\n• Product: ${product.name}\n• SKU: ${product.sku}\n• Colorway: ${selectedColor}\n• Size: ${selectedSize}\n• Quantity: ${quantity} Pcs\n\nPlease share official FOB quotation & estimated dispatch timeline.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10 sm:space-y-12 font-royal-body pb-20 md:pb-24 lg:pb-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-stone-500 tracking-wider">
        <button 
          onClick={() => { onNavigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="hover:text-[#C8376B] hover:underline transition-colors"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <button 
          onClick={() => { onNavigate('/shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="hover:text-[#C8376B] hover:underline transition-colors"
        >
          Jaipur Atelier
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <button 
          onClick={() => { onNavigate(`/category/${product.category}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="hover:text-[#C8376B] hover:underline capitalize transition-colors"
        >
          {product.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="text-[#1F1612] font-bold truncate max-w-[160px] sm:max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column: Image Gallery with Lightbox Zoom */}
        <div className="lg:col-span-7 space-y-4">
          <div 
            onClick={() => setIsZoomOpen(true)}
            className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-[#F0E6D8] shadow-xl border border-[#D4AF37]/35 group cursor-zoom-in"
          >
            <picture className="w-full h-full block">
              <source
                srcSet={resolveAvifImage(product.images[activeImageIndex] || product.images[0])}
                type="image/avif"
              />
              <source
                srcSet={resolveWebpImage(product.images[activeImageIndex] || product.images[0])}
                type="image/webp"
              />
              <img
                src={resolveProductImage(product.images[activeImageIndex] || product.images[0])}
                alt={product.name}
                width="800"
                height="1000"
                loading="eager"
                decoding="async"
                // @ts-ignore
                fetchPriority="high"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.dataset.fallbackTried) {
                    target.dataset.fallbackTried = 'true';
                    target.src = resolveProductImage('/products/duffle-kantha-patchwork.jpg');
                  }
                }}
              />
            </picture>

            {/* Zoom Icon Hint */}
            <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); setIsZoomOpen(true); }}
                className="p-3 rounded-full bg-[#FAF5EE]/95 backdrop-blur-md hover:bg-[#FAF5EE] text-[#241A16] shadow-lg border border-[#D4AF37]/40 transition-all hover:scale-105"
                title="Click to Zoom Fabric"
              >
                <Maximize2 className="w-4 h-4 text-[#241A16]" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleShare(); }}
                className="p-3 rounded-full bg-[#FAF5EE]/95 backdrop-blur-md hover:bg-[#FAF5EE] text-[#241A16] shadow-lg border border-[#D4AF37]/40 transition-all hover:scale-105"
                title="Share Creation"
              >
                <Share2 className="w-4 h-4 text-[#241A16]" />
              </button>
            </div>

            {/* Top Badges */}
            <div className="absolute top-5 left-5 flex flex-col gap-2 z-10">
              {product.isBestseller && (
                <span className="bg-[#FAF5EE]/95 backdrop-blur-md text-[#241A16] text-[10px] font-royal-title font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md border border-[#D4AF37]/50 flex items-center gap-1.5">
                  <Star className="w-3 h-3 text-[#E5A93C] fill-[#E5A93C]" />
                  <span>Bestseller</span>
                </span>
              )}
              {product.isFeatured && (
                <span className="bg-[#241A16]/90 backdrop-blur-md text-[#FAF5EE] text-[10px] font-royal-title font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border border-[#D4AF37]/45">
                  <Sparkles className="w-3 h-3 text-[#E5C058]" />
                  <span>Jaipur Signature</span>
                </span>
              )}
            </div>

            {/* Bottom SKU and Provenance Bar */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-[#FAF5EE]/95 backdrop-blur-md text-[#241A16] p-3 sm:p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs border border-[#D4AF37]/45 shadow-lg">
              <div className="flex items-center gap-2 font-mono">
                <span className="text-[#9B332C] font-royal-title font-bold">SKU:</span>
                <span className="font-semibold text-[#241A16]">{product.sku}</span>
              </div>
              <div className="text-[11px] text-stone-600">
                Crafted in <strong className="text-[#9B332C]">Jaipur Workshop Guilds</strong>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImageIndex(idx);
                    if (product.colors[idx]) setSelectedColor(product.colors[idx]);
                  }}
                  className={`relative w-20 h-24 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImageIndex === idx 
                      ? 'border-[#9B332C] ring-2 ring-[#9B332C]/30 shadow-md scale-105' 
                      : 'border-[#D4AF37]/35 opacity-70 hover:opacity-100'
                  }`}
                >
                  <picture className="w-full h-full block">
                    <source srcSet={resolveAvifImage(img)} type="image/avif" />
                    <source srcSet={resolveWebpImage(img)} type="image/webp" />
                    <img 
                      src={resolveProductImage(img)} 
                      alt={`${product.name} ${idx}`} 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover" 
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        if (!target.dataset.fallbackTried) {
                          target.dataset.fallbackTried = 'true';
                          target.src = resolveProductImage('/products/duffle-kantha-patchwork.jpg');
                        }
                      }}
                    />
                  </picture>
                </button>
              ))}
            </div>
          )}

          {/* Physical Spec & Dimension Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 bg-[#FAF5EE] rounded-2xl border border-[#D4AF37]/30 text-center shadow-sm">
              <span className="text-[10px] font-royal-title uppercase tracking-wider text-stone-500 block">Structure</span>
              <span className="text-xs font-bold text-[#241A16] mt-0.5 block">Double Cotton Padding</span>
            </div>
            <div className="p-3 bg-[#FAF5EE] rounded-2xl border border-[#D4AF37]/30 text-center shadow-sm">
              <span className="text-[10px] font-royal-title uppercase tracking-wider text-stone-500 block">Zippers</span>
              <span className="text-xs font-bold text-[#241A16] mt-0.5 block">Heavy-Duty YKK Brass</span>
            </div>
            <div className="p-3 bg-[#FAF5EE] rounded-2xl border border-[#D4AF37]/30 text-center shadow-sm">
              <span className="text-[10px] font-royal-title uppercase tracking-wider text-stone-500 block">Handles</span>
              <span className="text-xs font-bold text-[#241A16] mt-0.5 block">Reinforced Candy Stripe</span>
            </div>
            <div className="p-3 bg-[#FAF5EE] rounded-2xl border border-[#D4AF37]/30 text-center shadow-sm">
              <span className="text-[10px] font-royal-title uppercase tracking-wider text-stone-500 block">Dyes</span>
              <span className="text-xs font-bold text-[#241A16] mt-0.5 block">Botanical &amp; Colorfast</span>
            </div>
          </div>
        </div>

        {/* Right Column: Product Actions, B2B Volume Pricing & Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF0EB] border border-[#EACAC0] text-[#9B332C] text-[11px] font-royal-title uppercase tracking-widest font-bold mb-2">
              <span>{product.collection}</span>
            </div>
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F1612] leading-tight">
              {product.name}
            </h1>
            <p className="text-xs text-stone-600 mt-1.5 flex items-center gap-2">
              Technique: <span className="text-[#1F1612] font-semibold">{product.printTechnique}</span>
            </p>
          </div>

          {/* WhatsApp Price Enquiry & Order Volume Card */}
          <div className="p-5 bg-[#FAF5EE] rounded-[28px] border border-[#D4AF37]/35 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] text-[#9B332C] font-royal-title uppercase tracking-wider block font-bold">
                  Direct Factory &amp; Wholesale Quotation
                </span>
                <span className="text-lg sm:text-xl font-playfair font-bold text-[#241A16]">
                  Enquire Price on WhatsApp
                </span>
              </div>

              <a
                href={buildWhatsAppPriceEnquiryUrl({
                  productName: product.name,
                  sku: product.sku,
                  quantity,
                  color: selectedColor,
                  size: selectedSize,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-royal-title uppercase tracking-wider shadow-sm transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>+91 70143 05557</span>
              </a>
            </div>

            {/* MOQ Policy & Target Quantity */}
            <div className="space-y-2.5 pt-2 border-t border-[#D4AF37]/25">
              <p className="text-xs text-stone-700 leading-relaxed bg-white/70 border border-[#D4AF37]/30 rounded-xl p-2.5">
                MOQ is different for every product — it is clearly mentioned with each product in our catalogue.
              </p>
              <div className="flex justify-between text-xs font-royal-title font-bold text-[#241A16]">
                <span>Select Target Quantity</span>
                <span className="text-[#9B332C]">{quantity} Units</span>
              </div>
              <input
                type="range"
                min={5}
                max={500}
                step={5}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full h-2 bg-[#EFE4D6] rounded-lg appearance-none cursor-pointer accent-[#9B332C]"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => setQuantity(product.moq)}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all ${
                    quantity === product.moq 
                      ? 'bg-[#9B332C] text-white border-[#9B332C] font-bold shadow-sm' 
                      : 'bg-[#F5EDE1] text-stone-700 border-[#D4AF37]/35 hover:border-[#9B332C]'
                  }`}
                >
                  Catalogue MOQ
                </button>
                <button
                  type="button"
                  onClick={() => setQuantity(100)}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all ${
                    quantity === 100 
                      ? 'bg-[#9B332C] text-white border-[#9B332C] font-bold shadow-sm' 
                      : 'bg-[#F5EDE1] text-stone-700 border-[#D4AF37]/35 hover:border-[#9B332C]'
                  }`}
                >
                  100 pcs (Bulk Batch)
                </button>
                <button
                  type="button"
                  onClick={() => setQuantity(200)}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all ${
                    quantity === 200 
                      ? 'bg-[#9B332C] text-white border-[#9B332C] font-bold shadow-sm' 
                      : 'bg-[#F5EDE1] text-stone-700 border-[#D4AF37]/35 hover:border-[#9B332C]'
                  }`}
                >
                  200 pcs (Bulk Tier 3)
                </button>
                <button
                  type="button"
                  onClick={() => setQuantity(500)}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all ${
                    quantity === 500 
                      ? 'bg-[#9B332C] text-white border-[#9B332C] font-bold shadow-sm' 
                      : 'bg-[#F5EDE1] text-stone-700 border-[#D4AF37]/35 hover:border-[#9B332C]'
                  }`}
                >
                  500+ pcs (Enterprise)
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-[#D4AF37]/25 flex items-center justify-between text-xs text-[#241A16]">
              <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4" />
                Direct Jaipur FOB Factory Rate
              </span>
              <span className="text-stone-600 font-medium">Lead Time: {product.leadTime || '12-18 Days'}</span>
            </div>
          </div>

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <label className="block text-xs font-royal-title uppercase tracking-wider text-[#1F1612] font-bold mb-2">
                Colorway / Block Palette: <span className="text-[#9B332C] font-normal">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((col, idx) => {
                  const variantImg = product.images[idx];
                  return (
                    <button
                      key={col}
                      onClick={() => {
                        setSelectedColor(col);
                        if (variantImg) setActiveImageIndex(idx);
                      }}
                      className={`pill-nav-btn text-xs flex items-center gap-2 ${
                        selectedColor === col
                          ? 'pill-nav-btn-active bg-[#9B332C] text-white border-[#9B332C]'
                          : ''
                      }`}
                    >
                      {variantImg && (
                        <img
                          src={resolveProductImage(variantImg)}
                          alt={col}
                          className="w-5 h-5 rounded-full object-cover border border-white/60 shrink-0"
                          loading="lazy"
                        />
                      )}
                      <span>{col}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-royal-title uppercase tracking-wider text-[#1F1612] font-bold">
                  Size / Dimensions
                </label>
                <span className="text-[11px] text-stone-500 italic">Custom Dimensions for OEM Available</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(sz => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`pill-nav-btn text-xs ${
                      selectedSize === sz
                        ? 'pill-nav-btn-active bg-[#9B332C] text-white border-[#9B332C]'
                        : ''
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="space-y-3 pt-2">
            <a
              href={buildWhatsAppPriceEnquiryUrl({
                productName: product.name,
                sku: product.sku,
                quantity,
                color: selectedColor,
                size: selectedSize,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 rounded-full shadow-lg transition-all font-royal-title"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>Enquire Price on WhatsApp (+91 70143 05557)</span>
            </a>

            <button
              onClick={handleAddToBasket}
              className="pill-btn-rani w-full py-3.5 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 rounded-full shadow-md"
            >
              <Package className="w-4 h-4" />
              <span>Add {quantity} Pcs to Wholesale RFQ Basket</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://www.instagram.com/ramamtextiles"
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn-outline py-3 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm flex items-center justify-center gap-2 bg-[#FAF5EE] text-[#241A16] border border-[#D4AF37]/45 hover:bg-[#FAF0EB]"
              >
                <InstagramIcon className="w-4 h-4 text-[#9B332C]" />
                <span>DM on Instagram</span>
              </a>

              <button
                onClick={() => openQuickQuote(product)}
                className="pill-btn-outline py-3 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm flex items-center justify-center gap-1.5"
              >
                <FileText className="w-4 h-4 text-[#9B332C]" />
                <span>Request Custom Tech Pack</span>
              </button>
            </div>
          </div>

          {/* Store & Shipment Policies matching craftofpinkcity.shop */}
          <div className="pt-4 border-t border-[#D4AF37]/25 space-y-2.5">
            <div className="p-4 rounded-2xl bg-white border border-[#D4AF37]/35 space-y-2.5 shadow-xs text-xs text-stone-800">
              <div className="flex items-center justify-between pb-2 border-b border-[#D4AF37]/20">
                <span className="font-royal-title font-bold text-[#241A16] flex items-center gap-1.5 text-xs">
                  <Truck className="w-4 h-4 text-[#9B332C]" />
                  <span>Worldwide Express Export (150+ Countries) &amp; India Dispatch</span>
                </span>
                <button
                  type="button"
                  onClick={() => openPolicyModal('shipping')}
                  className="text-[11px] font-bold text-[#9B332C] hover:underline cursor-pointer"
                >
                  Shipping Terms →
                </button>
              </div>
              <p className="text-[11px] text-stone-600 leading-relaxed">
                Tracked door-to-door air cargo via DHL Express, FedEx Priority &amp; UPS worldwide, plus express pan-India couriers within 24-48 hours.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="flex items-center gap-1.5 text-stone-700">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>48-Hour Unboxing Defect Guarantee</span>
                </div>
                <div className="flex items-center gap-1.5 text-stone-700">
                  <FileText className="w-3.5 h-3.5 text-[#9B332C] shrink-0" />
                  <button 
                    type="button" 
                    onClick={() => openPolicyModal('privacy')}
                    className="hover:text-[#9B332C] underline text-left cursor-pointer font-medium"
                  >
                    60% Advance Milestone Policy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Detailed Technical Specifications & Wholesale Tiers */}
      <div className="bg-[#FAF5EE] rounded-[32px] p-6 sm:p-10 border border-[#D4AF37]/35 shadow-lg relative overflow-hidden">
        <div className="flex items-center gap-2 border-b border-[#D4AF37]/25 pb-4 overflow-x-auto scrollbar-none relative z-10">
          <button
            onClick={() => setActiveTab('details')}
            className={`pill-nav-btn ${
              activeTab === 'details'
                ? 'pill-nav-btn-active bg-[#9B332C] text-white border-[#9B332C]'
                : ''
            }`}
          >
            Craft Story &amp; Overview
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pill-nav-btn ${
              activeTab === 'specs'
                ? 'pill-nav-btn-active bg-[#9B332C] text-white border-[#9B332C]'
                : ''
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('wholesale')}
            className={`pill-nav-btn ${
              activeTab === 'wholesale'
                ? 'pill-nav-btn-active bg-[#9B332C] text-white border-[#9B332C]'
                : ''
            }`}
          >
            MOQ Tiers &amp; Lead Times
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`pill-nav-btn ${
              activeTab === 'custom'
                ? 'pill-nav-btn-active bg-[#9B332C] text-white border-[#9B332C]'
                : ''
            }`}
          >
            Custom Branding &amp; Care
          </button>
        </div>

        {/* Tab Content */}
        <div className="pt-6 relative z-10">
          {activeTab === 'details' && (
            <div className="space-y-4 max-w-4xl text-[#241A16] leading-relaxed text-sm">
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-[#241A16]">
                The Artisan Heritage of {product.name}
              </h3>
              <p className="text-base text-stone-600">{product.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="p-5 bg-[#F5EDE1] rounded-2xl border border-[#D4AF37]/30 shadow-sm">
                  <h4 className="font-royal-title font-bold text-[#9B332C] text-xs uppercase tracking-wider mb-1.5">Jaipur Block Print Craft</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Hand-stamped in Rajasthan using hand-carved Sheesham wood blocks. Subtle variations in shade or alignment are the authentic hallmarks of artisan heritage craftsmanship.
                  </p>
                </div>
                <div className="p-5 bg-[#F5EDE1] rounded-2xl border border-[#D4AF37]/30 shadow-sm">
                  <h4 className="font-royal-title font-bold text-[#9B332C] text-xs uppercase tracking-wider mb-1.5">Pre-Washed &amp; Colorfast</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Each fabric batch undergoes traditional river and steam washing to lock in natural mineral dyes and prevent post-purchase shrinkage.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-4xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#F5EDE1] p-4 rounded-xl border border-[#D4AF37]/30 flex justify-between items-center shadow-sm">
                  <span className="text-stone-500 font-medium font-royal-title uppercase">SKU Reference:</span>
                  <span className="font-mono font-bold text-[#241A16]">{product.sku}</span>
                </div>
                <div className="bg-[#F5EDE1] p-4 rounded-xl border border-[#D4AF37]/30 flex justify-between items-center shadow-sm">
                  <span className="text-stone-500 font-medium font-royal-title uppercase">Base Fabric:</span>
                  <span className="font-bold text-[#241A16]">{product.fabric}</span>
                </div>
                <div className="bg-[#F5EDE1] p-4 rounded-xl border border-[#D4AF37]/30 flex justify-between items-center shadow-sm">
                  <span className="text-stone-500 font-medium font-royal-title uppercase">Printing Technique:</span>
                  <span className="font-bold text-[#241A16]">{product.printTechnique}</span>
                </div>
                <div className="bg-[#F5EDE1] p-4 rounded-xl border border-[#D4AF37]/30 flex justify-between items-center shadow-sm">
                  <span className="text-stone-500 font-medium font-royal-title uppercase">Craft Origin:</span>
                  <span className="font-bold text-[#241A16]">Jaipur, Rajasthan (India)</span>
                </div>
                <div className="bg-[#F5EDE1] p-4 rounded-xl border border-[#D4AF37]/30 flex justify-between items-center shadow-sm">
                  <span className="text-stone-500 font-medium font-royal-title uppercase">Dye Formulation:</span>
                  <span className="font-bold text-[#241A16]">Botanical &amp; Natural Fermented Indigo</span>
                </div>
                <div className="bg-[#F5EDE1] p-4 rounded-xl border border-[#D4AF37]/30 flex justify-between items-center shadow-sm">
                  <span className="text-stone-500 font-medium font-royal-title uppercase">Export Carton Specs:</span>
                  <span className="font-bold text-[#241A16]">50 units/carton (Double Wall Corrugated)</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wholesale' && (
            <div className="max-w-4xl space-y-4">
              <h3 className="font-playfair text-lg font-bold text-[#241A16]">
                Wholesale Order MOQ &amp; Production Lead Times
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 bg-white/70 border border-[#D4AF37]/30 rounded-xl p-3">
                MOQ is different for every product — it is clearly mentioned with each product in our catalogue.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-[#D4AF37]/35 shadow-md">
                <table className="w-full text-left text-xs bg-[#FAF5EE]">
                  <thead className="bg-[#FAF0EB] text-[#6B2824] border-b border-[#D4AF37]/35 font-royal-title uppercase tracking-wider font-bold">
                    <tr>
                      <th className="p-3.5">Order Category</th>
                      <th className="p-3.5">Minimum Order (MOQ)</th>
                      <th className="p-3.5">Price Enquiry</th>
                      <th className="p-3.5">Production Lead Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D4AF37]/20 text-[#241A16]">
                    {[
                      { label: 'Sample Request', tier: 'As per catalogue', qty: 1, lead: '3 - 5 Days', tinted: false },
                      { label: 'Standard Wholesale Batch', tier: 'Mentioned per product in catalogue', qty: product.moq, lead: product.leadTime || '12 - 15 Days', tinted: true },
                      { label: 'Boutique Restock / Mix Prints', tier: 'Private label options supported', qty: 100, lead: '15 - 18 Days', tinted: false },
                      { label: 'Export / Custom Logo Batch', tier: 'Own design & tags welcome', qty: 200, lead: '20 - 25 Days', tinted: true },
                    ].map(row => (
                      <tr key={row.label} className={row.tinted ? 'bg-[#F7ECE5]/60 hover:bg-[#F7ECE5] transition-colors' : 'hover:bg-[#F0E6D8]/60 transition-colors'}>
                        <td className="p-3.5 font-semibold">{row.label}</td>
                        <td className="p-3.5 text-[#9B332C] font-bold">{row.tier}</td>
                        <td className="p-3.5">
                          <a
                            href={buildWhatsAppPriceEnquiryUrl({
                              productName: product.name,
                              sku: product.sku,
                              quantity: row.qty,
                              color: selectedColor,
                              size: selectedSize,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-bold underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Enquire Price on WhatsApp</span>
                          </a>
                        </td>
                        <td className="p-3.5">{row.lead}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'custom' && (
            <div className="max-w-4xl space-y-4 text-xs text-stone-700">
              <h3 className="font-playfair text-lg font-bold text-[#241A16]">
                Custom Production &amp; Care Guide
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F5EDE1] p-5 rounded-2xl border border-[#D4AF37]/30 space-y-2 shadow-sm">
                  <h4 className="font-royal-title font-bold text-[#9B332C] uppercase tracking-wider">Custom OEM Atelier Services:</h4>
                  <ul className="list-disc pl-4 space-y-1 text-stone-600">
                    <li>Custom Wooden Printing Block Carvings with bespoke motifs</li>
                    <li>Custom Colorway Strike-offs &amp; Lab Dips</li>
                    <li>Bespoke Product Dimensions &amp; Quilted Pattern Stitching</li>
                    <li>Sealed export polybag packaging with barcode tags</li>
                  </ul>
                </div>
                <div className="bg-[#F5EDE1] p-5 rounded-2xl border border-[#D4AF37]/30 space-y-2 shadow-sm">
                  <h4 className="font-royal-title font-bold text-[#9B332C] uppercase tracking-wider">Fabric Care Instructions:</h4>
                  <ul className="list-disc pl-4 space-y-1 text-stone-600">
                    <li>Gentle cold hand wash or machine wash on delicate cycle</li>
                    <li>Use mild eco-friendly liquid detergent</li>
                    <li>Do not bleach or dry in harsh direct sunlight</li>
                    <li>Warm iron inside-out to maintain block print luster</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-royal-title text-[#9B332C] font-bold uppercase tracking-widest">Atelier Suggestions</span>
              <h2 className="font-playfair text-2xl font-bold text-[#241A16]">
                Complementary Creations in this Line
              </h2>
            </div>
            <button
              onClick={() => { onNavigate(`/category/${product.category}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-xs font-royal-title font-bold text-[#9B332C] uppercase tracking-widest hover:underline"
            >
              View Full Category →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Image Zoom Modal */}
      {isZoomOpen && (
        <div 
          id="product-zoom-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Product Image Zoom Lightbox"
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 p-4 sm:p-8 flex items-center justify-center animate-fade-in cursor-zoom-out"
        >
          <button 
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <picture className="max-h-[90vh] max-w-[90vw] flex items-center justify-center">
            <source 
              srcSet={resolveWebpImage(product.images[activeImageIndex] || product.images[0])} 
              type="image/webp" 
            />
            <img 
              src={resolveProductImage(product.images[activeImageIndex] || product.images[0])} 
              alt={product.name}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (!target.dataset.fallbackTried) {
                  target.dataset.fallbackTried = 'true';
                  target.src = resolveProductImage('/products/duffle-kantha-patchwork.jpg');
                }
              }}
            />
          </picture>
        </div>
      )}

      {/* Sticky Mobile Bottom Action Bar (positioned cleanly above MobileBottomBar on phones) */}
      <div className="lg:hidden fixed bottom-[calc(4.15rem+env(safe-area-inset-bottom))] md:bottom-0 inset-x-0 bg-[#FAF5EE]/95 backdrop-blur-md border-t border-[#D4AF37]/35 px-3 py-2.5 md:pb-[max(0.75rem,env(safe-area-inset-bottom))] z-30 shadow-lg flex items-center gap-2">
        <a
          href={buildWhatsAppPriceEnquiryUrl({
            productName: product.name,
            sku: product.sku,
            quantity,
            color: selectedColor,
            size: selectedSize,
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase rounded-full shadow-md flex items-center justify-center gap-1.5 touch-manipulation"
          title="Enquire Price on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 shrink-0 text-white" />
          <span className="truncate">WhatsApp Price</span>
        </a>
        <button
          onClick={handleAddToBasket}
          className="flex-1 min-h-[44px] pill-btn-rani py-2.5 px-3 text-xs font-bold uppercase rounded-full shadow-md flex items-center justify-center gap-1.5 touch-manipulation"
        >
          <Package className="w-4 h-4 shrink-0" />
          <span className="truncate">Add to RFQ</span>
        </button>
      </div>

    </div>
  );
};

export default ProductDetailPage;
