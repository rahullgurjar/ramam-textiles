import React, { useState } from 'react';
import { Sparkles, Eye, ArrowRight, Download, CheckCircle2 } from 'lucide-react';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import { useApp } from '../context/AppContext';
import { resolveProductImage, resolveWebpImage } from '../utils/imageUtils';
import { usePageSEO, DEFAULT_SEO } from '../utils/seo';

interface LookbookPageProps {
  onNavigate: (path: string) => void;
}

export const LookbookPage: React.FC<LookbookPageProps> = ({ onNavigate }) => {
  usePageSEO(DEFAULT_SEO.lookbook);
  const { showToast } = useApp();
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [selectedImageModal, setSelectedImageModal] = useState<any | null>(null);

  const seasons = ['all', 'Spring / Summer 2026', 'Autumn / Resort 2026', 'Festive / Couture 2026', 'Core Evergreen Series'];

  const filteredItems = selectedSeason === 'all' 
    ? LOOKBOOK_ITEMS 
    : LOOKBOOK_ITEMS.filter((i: any) => i.season === selectedSeason);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 font-royal-body">
      {/* Header Banner */}
      <div className="bg-[#FAF0EB] text-[#241A16] rounded-[32px] p-8 sm:p-12 relative overflow-hidden border border-[#D4AF37]/40 shadow-sm text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('${resolveWebpImage('/products/yoga-safari.jpg')}')` }}
        />
        <div className="absolute inset-0 bg-[#FAF0EB]/85" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FAF0EB] border border-[#EACAC0] rounded-full text-[#9B332C] text-xs font-royal-title font-bold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#9B332C]" />
            <span>Royal Editorial Gallery</span>
          </div>
          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight text-[#241A16]">
            2026 Seasonal Royal Lookbook
          </h1>
          <p className="text-stone-700 font-royal-body text-base sm:text-lg leading-relaxed">
            High-fashion editorial campaigns celebrating Jaipur's artisanal textile soul. Photographed in historical Havelis, sand dunes, and artisan printing courtyards.
          </p>
        </div>
      </div>

      {/* Season Filters */}
      <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {seasons.map((s, sIdx) => {
          const isSelected = selectedSeason === s;
          const activeBg = 
            sIdx === 0 ? 'bg-[#9B332C] text-white border-[#9B332C]' :
            sIdx === 1 ? 'bg-[#BE185D] text-white border-[#BE185D]' :
            sIdx === 2 ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]' :
            sIdx === 3 ? 'bg-[#D97706] text-white border-[#D97706]' :
            'bg-[#047857] text-white border-[#047857]';

          return (
            <button
              key={s}
              onClick={() => setSelectedSeason(s)}
              className={`px-4 py-2.5 min-h-[40px] shrink-0 rounded-full text-xs font-royal-title font-bold uppercase tracking-wider transition-all whitespace-nowrap shadow-sm ${
                isSelected
                  ? `${activeBg} shadow-md`
                  : 'bg-[#FAF5EE] text-[#241A16] hover:bg-[#F5EDE1] border border-[#D4AF37]/35'
              }`}
            >
              {s === 'all' ? 'All Seasons' : s}
            </button>
          );
        })}
      </div>

      {/* Lookbook Gallery Masonry */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {filteredItems.map((item: any) => (
          <div
            key={item.id}
            onClick={() => setSelectedImageModal(item)}
            className="group relative rounded-3xl overflow-hidden shadow-xl cursor-pointer bg-stone-100 aspect-[4/3] border border-[#D4AF37]/35"
          >
            <picture className="w-full h-full block">
              <source srcSet={resolveWebpImage(item.image)} type="image/webp" />
              <img
                src={resolveProductImage(item.image)}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.dataset.fallbackTried) {
                    target.dataset.fallbackTried = 'true';
                    target.src = resolveProductImage('/products/duffle-kantha-patchwork.jpg');
                  }
                }}
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-[#6B2824]/90 via-[#6B2824]/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white flex flex-col justify-end">
              <span className="text-[10px] font-royal-title uppercase tracking-widest text-[#E5A93C] font-bold">
                {item.season} • {item.location}
              </span>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white group-hover:text-[#F5E6B5] transition-colors mt-1">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm font-royal-body text-stone-200 mt-1 line-clamp-2">
                {item.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-xs font-royal-title uppercase tracking-widest text-[#F5E6B5]">
                <span>View Full Editorial</span>
                <Eye className="w-4 h-4 text-[#E5A93C] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox / Modal */}
      {selectedImageModal && (
        <div 
          id="lookbook-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lookbook-modal-title"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-4 sm:p-8 flex items-center justify-center animate-fade-in font-royal-body"
        >
          <div className="bg-[#FAF5EE] rounded-3xl overflow-hidden max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 shadow-2xl border border-[#D4AF37]/45 text-[#241A16]">
            <div className="md:col-span-7 bg-black max-h-[70vh] md:max-h-[80vh] flex items-center justify-center">
              <picture className="w-full h-full block">
                <source srcSet={resolveWebpImage(selectedImageModal.image)} type="image/webp" />
                <img
                  src={resolveProductImage(selectedImageModal.image)}
                  alt={selectedImageModal.title}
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
            </div>
            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-royal-title uppercase tracking-widest text-[#9B332C] font-bold">
                  {selectedImageModal.season}
                </span>
                <h3 id="lookbook-modal-title" className="font-playfair text-2xl font-bold text-[#241A16]">
                  {selectedImageModal.title}
                </h3>
                <p className="text-xs sm:text-sm font-royal-body text-stone-700 leading-relaxed">
                  {selectedImageModal.description}
                </p>

                <div className="pt-3 border-t border-[#E0D6CB] text-xs font-royal-body text-stone-700 space-y-1">
                  <p><strong>Artisan Technique:</strong> Hand Block Stamped</p>
                  <p><strong>Material:</strong> 100% Pure Cambric / Muslin</p>
                  <p><strong>Location:</strong> {selectedImageModal.location}</p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setSelectedImageModal(null);
                    onNavigate('/shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="pill-btn-rose w-full py-3.5 font-royal-title font-bold text-xs uppercase tracking-widest rounded-full shadow-lg"
                >
                  Shop Featured Creations
                </button>
                <button
                  onClick={() => setSelectedImageModal(null)}
                  className="pill-btn-outline w-full py-2.5 font-royal-title text-xs uppercase tracking-wider rounded-full"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
