import React, { useState, useEffect } from 'react';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Globe,
  ChevronDown,
  Sparkles,
  FileText,
  Mail,
  Phone,
  ShieldCheck,
  Factory,
  Layers,
  ArrowRight,
  MessageCircle,
  BookOpen
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/products';
import { FEATURED_JOURNAL_PREVIEWS, TOTAL_JOURNAL_COUNT } from '../data/featuredJournal';
import { InstagramIcon } from './InstagramIcon';
import { resolveProductImage, resolveWebpImage } from '../utils/imageUtils';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate }) => {
  const {
    inquiryItems,
    openInquiryDrawer,
    openSearch,
    openQuickQuote,
    isMobileMenuOpen,
    setIsMobileMenuOpen
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  const totalInquiryCount = inquiryItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    let ticking = false;
    let lastScrolled = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          if (scrolled !== lastScrolled) {
            lastScrolled = scrolled;
            setIsScrolled(scrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (path: string) => {
    setActiveMegaMenu(null);
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* MAIN LUXURY HEADER BAR */}

      <div className={`w-full transition-all duration-300 bg-[#FAF5EE]/95 backdrop-blur-md ${isScrolled
        ? 'shadow-sm border-b border-[#D4AF37]/30 py-1.5 sm:py-2'
        : 'border-b border-[#D4AF37]/20 py-2 sm:py-3'
        }`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 lg:gap-8 xl:gap-12">

          {/* Left: Mobile Toggle & Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 lg:mr-8 xl:mr-14">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden min-w-[42px] min-h-[42px] p-2 text-[#241A16] hover:text-[#9B332C] transition-colors rounded-xl hover:bg-[#FAF0EB] flex items-center justify-center touch-manipulation"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#241A16]" />}
            </button>

            <a
              href="/"
              onClick={(e) => { e.preventDefault(); handleNav('/'); }}
              aria-label="Ramam Textiles Jaipur - Return to Homepage"
              className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0"
            >
              <div className="relative shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-transparent border border-[#D4AF37]/50 shadow-sm flex items-center justify-center p-1 group-hover:border-[#9B332C] transition-all duration-300 group-hover:scale-105">
                <picture className="w-full h-full block">
                  <source srcSet="/logo.avif?v=20261119" type="image/avif" />
                  <source srcSet="/logo.webp?v=20261119" type="image/webp" />
                  <img
                    src="/logo.png?v=20261119"
                    alt="Ramam Textiles Jaipur"
                    width="48"
                    height="48"
                    decoding="async"
                    className="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
                  />
                </picture>
              </div>
              <div className="text-left whitespace-nowrap flex items-baseline gap-1 sm:gap-1.5 leading-none">
                <span className="font-playfair text-lg sm:text-2xl lg:text-[25px] font-bold tracking-tight text-[#241A16]">
                  Ramam
                </span>
                <span className="font-editorial italic text-lg sm:text-2xl lg:text-[25px] font-semibold text-[#9B332C]">
                  Textiles
                </span>
              </div>
            </a>
          </div>

          {/* Center: Refined Luxury Atelier Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3 font-royal-body">

            {/* Collection Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setActiveMegaMenu('shop');
                import('../pages/ShopPage');
              }}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button
                onClick={() => handleNav('/shop')}
                className={`nav-luxury-link ${currentPath.startsWith('/shop') || currentPath.startsWith('/category') ? 'active' : ''
                  }`}
              >
                <span>COLLECTION</span>
                <ChevronDown className="w-3 h-3 opacity-50" />
              </button>

              {activeMegaMenu === 'shop' && (
                <div className="absolute top-full left-0 mt-2 w-[min(720px,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] bg-[#FAF5EE] border border-[#D4AF37]/45 shadow-2xl rounded-2xl p-6 z-50 animate-fade-in text-[#241A16] overflow-hidden">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2">
                      <div className="flex items-center justify-between pb-2 border-b border-[#D4AF37]/30 mb-3">
                        <span className="text-[11px] font-bold text-[#241A16] tracking-widest uppercase font-royal-title">
                          Curated Jaipur Product Lines
                        </span>
                        <button
                          onClick={() => handleNav('/shop')}
                          className="text-[11px] text-[#9B332C] hover:text-[#241A16] flex items-center gap-1 font-semibold"
                        >
                          <span>view full catalog</span>
                          <ArrowRight className="w-3 h-3 text-[#9B332C]" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {CATEGORIES.map(cat => (
                          <div
                            key={cat.id}
                            onMouseEnter={() => import('../pages/CategoryPage')}
                            onClick={() => handleNav(`/category/${cat.id}`)}
                            className="group/item flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FAF0EB] cursor-pointer transition-all border border-[#D4AF37]/30 hover:border-[#9B332C] bg-[#FAF5EE] shadow-sm"
                          >
                            <picture className="w-12 h-12 rounded-lg shrink-0 overflow-hidden border border-[#D4AF37]/30 shadow-sm block">
                              <source srcSet={resolveWebpImage(cat.image)} type="image/webp" />
                              <img
                                src={resolveProductImage(cat.image)}
                                alt={cat.name}
                                className="w-full h-full object-cover"
                              />
                            </picture>
                            <div>
                              <h4 className="text-xs font-bold text-[#241A16] group-hover/item:text-[#9B332C] transition-colors font-royal-title">
                                {cat.name}
                              </h4>
                              <p className="text-[10px] text-stone-600 line-clamp-1">
                                {cat.subtitle}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Spotlight Card */}
                    <div className="bg-[#FAF0EB] p-5 rounded-2xl border border-[#D4AF37]/40 flex flex-col justify-between shadow-sm">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#9B332C] font-bold">
                          Featured Line
                        </span>
                        <h4 className="font-heading font-bold text-base mt-1 text-[#241A16]">
                          Quilted Duffles &amp; Bags
                        </h4>
                        <p className="text-[11px] text-stone-700 mt-2 leading-relaxed">
                          Hand-quilted in Bagru with 100% pure combed cotton batting.
                        </p>
                      </div>
                      <button
                        onMouseEnter={() => import('../pages/CategoryPage')}
                        onClick={() => handleNav('/category/bags')}
                        className="mt-4 w-full py-2 bg-[#FAF0EB] border border-[#EACAC0] text-[#9B332C] font-royal-title font-bold text-[10px] uppercase tracking-widest rounded-full hover:bg-[#9B332C] hover:text-white transition-colors shadow-sm"
                      >
                        Explore Bags →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Curated Sets */}
            <button
              onMouseEnter={() => import('../pages/CollectionsPage')}
              onClick={() => handleNav('/collections')}
              className={`nav-luxury-link ${currentPath === '/collections' ? 'active' : ''}`}
            >
              <span>CURATED SETS</span>
            </button>

            {/* Our Craft */}
            <button
              onMouseEnter={() => import('../pages/CraftsmanshipPage')}
              onClick={() => handleNav('/craftsmanship')}
              className={`nav-luxury-link ${currentPath === '/craftsmanship' ? 'active' : ''}`}
            >
              <span>OUR CRAFT</span>
            </button>

            {/* Lookbook */}
            <button
              onMouseEnter={() => import('../pages/LookbookPage')}
              onClick={() => handleNav('/lookbook')}
              className={`nav-luxury-link ${currentPath === '/lookbook' ? 'active' : ''}`}
            >
              <span>LOOKBOOK</span>
            </button>

            {/* Blog & Sourcing Journal Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setActiveMegaMenu('blog');
                import('../pages/JournalPage');
              }}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/blog');
                }}
                className={`nav-luxury-link flex items-center gap-1 ${currentPath.startsWith('/blog') || currentPath.startsWith('/blogs') || currentPath.startsWith('/journal') ? 'active' : ''
                  }`}
              >
                <span>BLOG</span>
                <ChevronDown className="w-3 h-3 opacity-50" />
              </a>

              {activeMegaMenu === 'blog' && (
                <div className="absolute top-full -left-28 mt-2 w-[min(560px,calc(100vw-2rem))] bg-[#FAF5EE] border border-[#D4AF37]/45 shadow-2xl rounded-2xl p-5 z-50 animate-fade-in text-[#241A16] overflow-hidden">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#D4AF37]/30 mb-3">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#9B332C]" />
                      <span className="text-[11px] font-bold text-[#241A16] tracking-widest uppercase font-royal-title">
                        Jaipur Artisan Blog &amp; Sourcing Guides
                      </span>
                    </div>
                    <a
                      href="/blog"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav('/blog');
                      }}
                      className="text-[11px] text-[#9B332C] hover:text-[#241A16] flex items-center gap-1 font-semibold"
                    >
                      <span>view all {TOTAL_JOURNAL_COUNT} articles</span>
                      <ArrowRight className="w-3 h-3 text-[#9B332C]" />
                    </a>
                  </div>

                  <div className="space-y-2.5">
                    {FEATURED_JOURNAL_PREVIEWS.map(post => (
                      <a
                        key={post.id}
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav(`/blog/${post.slug}`);
                        }}
                        className="group/item flex items-center gap-3 p-2 rounded-xl hover:bg-[#FAF0EB] cursor-pointer transition-all border border-[#D4AF37]/25 hover:border-[#9B332C] bg-[#FAF5EE] block text-left"
                      >
                        <picture className="w-12 h-12 rounded-lg shrink-0 overflow-hidden border border-[#D4AF37]/30 shadow-sm block">
                          <source srcSet={resolveWebpImage(post.image)} type="image/webp" />
                          <img
                            src={resolveProductImage(post.image)}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        </picture>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 text-[10px] text-stone-500 font-mono">
                            <span className="text-[#9B332C] font-royal-title font-bold uppercase">{post.category}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                          </div>
                          <h4 className="text-xs font-bold text-[#241A16] group-hover/item:text-[#9B332C] transition-colors font-royal-title truncate">
                            {post.title}
                          </h4>
                        </div>
                      </a>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#D4AF37]/20 flex items-center justify-end text-[11px]">
                    <button
                      onClick={() => handleNav('/blog')}
                      className="text-[#9B332C] font-bold hover:underline"
                    >
                      Browse Full Archive →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* About */}
            <button
              onMouseEnter={() => import('../pages/AboutPage')}
              onClick={() => handleNav('/about')}
              className={`nav-luxury-link ${currentPath === '/about' ? 'active' : ''}`}
            >
              <span>ABOUT</span>
            </button>

          </nav>

          {/* Right Action Suite (Clean, Balanced & Organized) */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0 whitespace-nowrap">

            {/* Search Quick Icon Button */}
            <button
              onClick={openSearch}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full text-[#241A16] hover:text-[#9B332C] hover:bg-[#FAF0EB] transition-colors flex items-center justify-center shrink-0 cursor-pointer touch-manipulation"
              title="Search Catalog"
              aria-label="Search Catalog"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            {/* BAG Icon with delicate ruby count badge */}
            <button
              onClick={openInquiryDrawer}
              className="relative w-10 h-10 sm:w-9 sm:h-9 rounded-full text-[#241A16] hover:text-[#9B332C] hover:bg-[#FAF0EB] transition-colors flex items-center justify-center shrink-0 cursor-pointer touch-manipulation"
              title="Open Bag / Inquiry Basket"
              aria-label="Open Inquiry Basket"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
              {inquiryItems.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#9B332C] text-white text-[9px] font-bold flex items-center justify-center shadow-sm">
                  {inquiryItems.length}
                </span>
              )}
            </button>

            {/* Primary Bulk Orders CTA Button */}
            <button
              type="button"
              onClick={() => handleNav('/bulk-enquiry')}
              className="nav-subtle-cta ml-1 hidden sm:inline-flex"
              title="Bulk Orders & Wholesale Enquiries"
            >
              <span>BULK ORDERS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-50 lg:hidden bg-[#1A120E]/55 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-y-0 left-0 w-[86%] max-w-sm bg-[#FAF5EE] shadow-2xl flex flex-col justify-between overflow-y-auto p-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] border-r border-[#D4AF37]/30 animate-fade-in text-[#241A16]"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/25">
                <a
                  href="/"
                  onClick={(e) => { e.preventDefault(); handleNav('/'); }}
                  aria-label="Ramam Textiles - Home"
                  className="flex items-center gap-2.5"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-transparent border border-[#D4AF37]/55 shadow-sm flex items-center justify-center p-1 shrink-0">
                    <picture className="w-full h-full block">
                      <source srcSet="/logo.avif?v=20261119" type="image/avif" />
                      <source srcSet="/logo.webp?v=20261119" type="image/webp" />
                      <img src="/logo.png?v=20261119" alt="Ramam Textiles" width="40" height="40" decoding="async" className="w-full h-full object-contain" />
                    </picture>
                  </div>
                  <div className="whitespace-nowrap flex items-baseline gap-1.5 leading-none">
                    <span className="font-playfair font-bold text-lg text-[#241A16]">
                      Ramam
                    </span>
                    <span className="italic font-editorial font-semibold text-lg text-[#9B332C]">
                      Textiles
                    </span>
                  </div>
                </a>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="min-w-[40px] min-h-[40px] p-2 rounded-full text-[#241A16] hover:bg-[#FAF0EB] border border-[#D4AF37]/35 flex items-center justify-center touch-manipulation"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Quick Search Bar */}
              <div className="pt-4 pb-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openSearch();
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 bg-white/80 border border-[#D4AF37]/35 rounded-xl text-stone-500 hover:text-[#9B332C] hover:border-[#9B332C] transition-colors text-xs font-medium shadow-sm"
                >
                  <Search className="w-4 h-4 text-[#9B332C]" />
                  <span>Search bags, block prints, SKUs...</span>
                </button>
              </div>

              {/* Mobile Navigation Links Grouped */}
              <div className="py-3 space-y-5 font-royal-body">
                <div>
                  <span className="block px-2 mb-1.5 text-[10px] uppercase tracking-[0.18em] text-[#9B332C] font-bold font-royal-title">
                    Catalog &amp; Collections
                  </span>
                  <div className="space-y-0.5">
                    <button
                      onClick={() => handleNav('/shop')}
                      className="w-full text-left px-2.5 py-2.5 rounded-xl font-playfair font-bold text-[15px] hover:bg-[#FAF0EB] text-[#241A16] flex justify-between items-center"
                    >
                      <span>All Creations</span>
                      <ArrowRight className="w-4 h-4 text-[#9B332C]" />
                    </button>
                    {CATEGORIES.map(c => (
                      <button
                        key={c.id}
                        onClick={() => handleNav(`/category/${c.id}`)}
                        className="w-full text-left px-2.5 py-2 rounded-xl text-xs text-stone-700 hover:bg-[#FAF0EB] hover:text-[#9B332C] font-medium flex justify-between items-center"
                      >
                        <span>{c.name}</span>
                        <span className="text-[#D4AF37]">›</span>
                      </button>
                    ))}
                    <button
                      onClick={() => handleNav('/collections')}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-xs text-stone-700 hover:bg-[#FAF0EB] hover:text-[#9B332C] font-medium"
                    >
                      Curated Heritage Editions
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D4AF37]/20">
                  <span className="block px-2 mb-1.5 text-[10px] uppercase tracking-[0.18em] text-[#9B332C] font-bold font-royal-title">
                    Atelier &amp; Wholesale
                  </span>
                  <div className="space-y-0.5">
                    <button
                      onClick={() => handleNav('/wholesale')}
                      className="w-full text-left px-2.5 py-2 rounded-xl font-royal-title font-bold text-xs uppercase tracking-wider hover:bg-[#FAF0EB] text-[#241A16]"
                    >
                      Wholesale Buyer Portal
                    </button>
                    <button
                      onClick={() => handleNav('/custom-manufacturing')}
                      className="w-full text-left px-2.5 py-2 rounded-xl font-royal-title font-bold text-xs uppercase tracking-wider hover:bg-[#FAF0EB] text-[#241A16]"
                    >
                      Custom OEM Manufacturing
                    </button>
                    <button
                      onClick={() => handleNav('/craftsmanship')}
                      className="w-full text-left px-2.5 py-2 rounded-xl font-royal-title font-bold text-xs uppercase tracking-wider hover:bg-[#FAF0EB] text-[#241A16]"
                    >
                      Bagru &amp; Sanganer Craft
                    </button>
                    <button
                      onClick={() => handleNav('/lookbook')}
                      className="w-full text-left px-2.5 py-2 rounded-xl font-royal-title font-bold text-xs uppercase tracking-wider hover:bg-[#FAF0EB] text-[#241A16]"
                    >
                      Editorial Lookbook
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D4AF37]/20">
                  <span className="block px-2 mb-1.5 text-[10px] uppercase tracking-[0.18em] text-[#9B332C] font-bold font-royal-title">
                    Journal &amp; Support
                  </span>
                  <div className="space-y-0.5">
                    <button
                      onClick={() => handleNav('/blog')}
                      className="w-full text-left px-2.5 py-2 rounded-xl font-royal-title font-bold text-xs uppercase tracking-wider bg-[#FAF0EB]/80 text-[#9B332C] border border-[#EACAC0]/80 flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Artisan Sourcing Blog</span>
                      </span>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-[#D4AF37]/30 font-mono">{TOTAL_JOURNAL_COUNT}</span>
                    </button>
                    <button
                      onClick={() => handleNav('/about')}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-xs font-medium hover:bg-[#FAF0EB] text-[#241A16]"
                    >
                      About Jaipur Atelier
                    </button>
                    <button
                      onClick={() => handleNav('/contact')}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-xs font-medium hover:bg-[#FAF0EB] text-[#241A16]"
                    >
                      Contact Jaipur Workshop
                    </button>
                    <button
                      onClick={() => handleNav('/faq')}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-xs font-medium hover:bg-[#FAF0EB] text-[#241A16]"
                    >
                      Buyer FAQ
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Footer CTAs & Direct Contact */}
            <div className="pt-4 border-t border-[#D4AF37]/25 space-y-2.5">
              <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold">
                <a
                  href="https://wa.me/917014305557"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2.5 bg-white/80 border border-[#D4AF37]/30 rounded-xl text-[#165B46] hover:border-[#165B46] transition-colors"
                  title="WhatsApp Jaipur Atelier (+91 70143 05557)"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="mailto:ramamtextiles@gmail.com"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2.5 bg-white/80 border border-[#D4AF37]/30 rounded-xl text-[#241A16] hover:text-[#9B332C] transition-colors"
                  title="Email Ramam Textiles"
                >
                  <Mail className="w-3.5 h-3.5 text-[#9B332C]" />
                  <span>Email</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleNav('/bulk-enquiry');
                }}
                className="w-full py-3 bg-[#9B332C] hover:bg-[#822722] text-[#FAF5EE] text-xs font-bold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 shadow-md font-royal-title transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Request Bulk Quote</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
