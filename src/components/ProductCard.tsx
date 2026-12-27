import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { resolveProductImage, resolveWebpImage, resolveAvifImage } from '../utils/imageUtils';
import { buildWhatsAppPriceEnquiryUrl } from '../utils/whatsapp';
import {
  ShoppingBag,
  Layers,
  Check,
  FileText,
  MessageCircle,
  ArrowUpRight
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onNavigate: (path: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onNavigate }) => {
  const { addToInquiry, openQuickQuote } = useApp();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Natural');
  const [selectedSize] = useState(product.sizes[0] || 'Standard');
  const [isAdded, setIsAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToInquiry({
      product,
      selectedColor,
      selectedSize,
      quantity: product.moq
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleCardClick = () => {
    onNavigate(`/product/${product.slug}`);
  };

  return (
    <div
      onClick={handleCardClick}
      onMouseEnter={() => import('../pages/ProductDetailPage')}
      className="group bg-[#FCF9F4] rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative hover:-translate-y-1 hover:border-[#9B332C]/65"
    >
      {/* Portrait Image Frame */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#F0E6D8]"
        onMouseEnter={() => {
          if (product.images.length > 1 && currentImgIndex !== 1) setCurrentImgIndex(1);
        }}
        onMouseLeave={() => {
          if (product.images.length > 1 && currentImgIndex !== 0) setCurrentImgIndex(0);
        }}
      >
        <picture className="w-full h-full block">
          <source
            srcSet={resolveAvifImage(product.images[currentImgIndex] || product.images[0])}
            type="image/avif"
          />
          <source
            srcSet={resolveWebpImage(product.images[currentImgIndex] || product.images[0])}
            type="image/webp"
          />
          <img
            src={resolveProductImage(product.images[currentImgIndex] || product.images[0])}
            alt={product.name}
            width="600"
            height="750"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              if (!target.dataset.fallbackTried) {
                target.dataset.fallbackTried = 'true';
                target.src = resolveProductImage('/products/duffle-kantha-patchwork.jpg');
              }
            }}
          />
        </picture>

        {/* Quiet Single MOQ Pill */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10">
          <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#FAF5EE]/92 backdrop-blur-sm text-[#241A16] text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase rounded-full border border-[#D4AF37]/40 shadow-sm font-royal-title">
            MOQ {product.moq}+
          </span>
        </div>

        {/* Desktop Quick Quote Hover */}
        <div className="hidden sm:flex absolute bottom-3 inset-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-250 gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              openQuickQuote(product);
            }}
            className="flex-1 py-2.5 px-3 bg-[#241A16]/92 hover:bg-[#9B332C] backdrop-blur-sm text-[#FAF5EE] text-[11px] font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-1.5 border border-[#D4AF37]/40 shadow-lg transition-all font-royal-title"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Instant Quote</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-3 sm:p-5 flex flex-col flex-grow justify-between bg-[#FCF9F4] font-royal-body">
        <div>
          <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] text-[#9B332C] font-semibold uppercase tracking-[0.12em] mb-1 font-royal-title">
            <span className="truncate">{product.collection}</span>
            <span className="hidden sm:inline text-stone-400 font-mono shrink-0">{product.sku}</span>
          </div>

          <h3 className="font-playfair text-[13px] sm:text-[16px] font-bold text-[#241A16] group-hover:text-[#9B332C] transition-colors line-clamp-2 leading-snug mb-1.5 sm:mb-2">
            {product.name}
          </h3>

          <p className="hidden sm:block text-xs text-stone-600 line-clamp-2 mb-3 leading-relaxed">
            {product.description}
          </p>

          <div className="hidden sm:flex text-[11px] text-[#241A16] bg-[#FAF0EB] border border-[#EACAC0]/80 px-2.5 py-2 rounded-xl mb-3 items-center gap-1.5 font-medium">
            <Layers className="w-3.5 h-3.5 text-[#9B332C] shrink-0" />
            <span className="line-clamp-1">{product.fabric}</span>
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-1 sm:gap-1.5 mb-2.5 sm:mb-3 flex-wrap">
              {product.images.slice(0, 4).map((img, idx) => (
                <button
                  key={`${product.id}-sw-${idx}`}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImgIndex(idx);
                    if (product.colors[idx]) setSelectedColor(product.colors[idx]);
                  }}
                  title={product.colors[idx] || `Print Variant ${idx + 1}`}
                  aria-label={`Select ${product.colors[idx] || `Print Variant ${idx + 1}`}`}
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full overflow-hidden border transition-all shrink-0 touch-manipulation ${
                    currentImgIndex === idx
                      ? 'border-2 border-[#9B332C] scale-110 shadow-sm'
                      : 'border-[#D4AF37]/45 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={resolveProductImage(img)}
                    alt={product.colors[idx] || product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
              {product.images.length > 4 && (
                <span className="text-[9.5px] sm:text-[10px] font-bold text-[#9B332C] px-1.5 py-0.5 rounded-full bg-[#FAF0EB] border border-[#EACAC0] font-royal-title">
                  +{product.images.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="pt-2 sm:pt-3 border-t border-[#D4AF37]/25 mt-auto">
          <div className="hidden sm:flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-[11px] text-[#165B46] font-bold font-royal-title">
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Wholesale Price on WhatsApp</span>
            </div>
            <span className="text-[11px] text-stone-500 font-medium">
              {product.wholesaleTiers[0]?.leadTimeWeeks || '2-3 wks'}
            </span>
          </div>

          <div className="flex gap-1.5 sm:gap-2">
            <a
              href={buildWhatsAppPriceEnquiryUrl({
                productName: product.name,
                sku: product.sku,
                quantity: product.moq,
                color: selectedColor,
                size: selectedSize,
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex-1 py-2 px-2 sm:py-2.5 sm:px-3 min-h-[38px] sm:min-h-[42px] text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1 sm:gap-1.5 shadow-sm font-royal-title touch-manipulation bg-[#165B46] hover:bg-[#0F4232] text-[#FAF5EE]"
              title="Enquire Price on WhatsApp (+91 70143 05557)"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Enquire</span>
              <span className="hidden sm:inline">WhatsApp Price</span>
            </a>

            <button
              onClick={handleQuickAdd}
              className={`min-h-[38px] min-w-[38px] sm:min-h-[42px] sm:min-w-[42px] px-2.5 rounded-xl transition-all flex items-center justify-center font-royal-title touch-manipulation ${
                isAdded
                  ? 'bg-[#165B46] text-white'
                  : 'bg-[#FAF0EB] hover:bg-[#9B332C] text-[#9B332C] hover:text-white border border-[#9B332C]/35'
              }`}
              title={`Add ${product.moq} pcs to RFQ Basket`}
              aria-label={`Add ${product.name} to RFQ Basket`}
            >
              {isAdded ? (
                <Check className="w-4 h-4" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
              className="hidden sm:flex min-w-[42px] min-h-[42px] p-2 border border-[#D4AF37]/40 rounded-xl hover:bg-[#FAF0EB] hover:border-[#9B332C] text-[#241A16] hover:text-[#9B332C] transition-colors items-center justify-center touch-manipulation"
              title="View full technical specs"
              aria-label={`View specs for ${product.name}`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
