import React from 'react';
import {
  Package,
  Tag,
  ClipboardList,
  HelpCircle,
  MessageCircle,
  CheckCircle2,
  Globe,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { usePageSEO, DEFAULT_SEO } from '../utils/seo';

interface WholesalePageProps {
  onNavigate: (path: string) => void;
}

export const WholesalePage: React.FC<WholesalePageProps> = ({ onNavigate }) => {
  usePageSEO(DEFAULT_SEO.wholesale);

  const productsWeMake = [
    {
      title: 'Quilted Tote Bags',
      desc: 'Channel-quilted everyday totes and ruffle weekenders in 100% pure cotton with hand block prints.',
    },
    {
      title: 'Sling Bags & Duffles',
      desc: 'Lightweight quilted slings, backpacks, travel duffles, and gym carryalls built for retail display.',
    },
    {
      title: 'Pouches & Vanity Sets',
      desc: 'Cosmetic vanity trios, flat pouches, scalloped organizers, jewellery kits, and hair-styler cases.',
    },
    {
      title: 'Home Textiles',
      desc: 'Hand block-printed cushion covers, quilted table runners, dining placemats, and pure cotton napkins.',
    },
  ];

  const orderSteps = [
    {
      step: '1',
      title: 'Ask for catalogue',
      desc: 'Message us on WhatsApp (+91 70143 05557) to receive the complete wholesale product catalogue.',
    },
    {
      step: '2',
      title: 'Choose product and print',
      desc: 'Select styles from our 27-product catalogue or share your own print and design requirements.',
    },
    {
      step: '3',
      title: 'Price confirmed',
      desc: 'Receive direct manufacturer wholesale pricing per product and confirm your batch details.',
    },
    {
      step: '4',
      title: 'Production',
      desc: 'Your hand block printing, quilting, stitching, and private label finishing are crafted in Jaipur.',
    },
    {
      step: '5',
      title: 'Packing and dispatch',
      desc: 'Quality-checked cartons are securely packed and exported to all countries via express air or freight.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 font-royal-body">
      {/* 1. Hero Header */}
      <section className="bg-[#FAF0EB] text-[#241A16] rounded-[32px] p-7 sm:p-12 border border-[#D4AF37]/40 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF5EE] border border-[#EACAC0] text-[#9B332C] text-xs font-bold uppercase tracking-wider font-royal-title shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#9B332C]" />
            <span>Direct Jaipur Manufacturer</span>
          </div>

          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight text-[#241A16] leading-tight">
            Wholesale Hand Block Print Bags, Direct from Jaipur Manufacturer
          </h1>

          <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
            Ramam Textiles manufactures hand block print quilted bags, pouches and home textiles in Jaipur. Boutiques, resellers and brands can order in bulk at manufacturer pricing — no middleman.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://wa.me/917014305557"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold font-royal-title uppercase tracking-wider shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Get Catalogue on WhatsApp</span>
            </a>
            <button
              onClick={() => {
                onNavigate('/shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="pill-btn-outline inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF5EE] border border-[#D4AF37]/50 text-[#241A16] text-xs font-bold uppercase tracking-wider"
            >
              <span>Browse Catalog ({PRODUCTS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. What We Make */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="text-xs font-royal-title uppercase tracking-widest text-[#9B332C] font-bold">
            Core Manufacturing Lines
          </span>
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#241A16]">
            What We Make
          </h2>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            Our wholesale catalogue has {PRODUCTS.length} products and we make many more quilted bag styles, pouch formats, and home textiles in Jaipur. Your own design is welcome for custom bulk runs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {productsWeMake.map(item => (
            <div
              key={item.title}
              className="bg-[#FAF5EE] p-6 rounded-[24px] border border-[#D4AF37]/35 shadow-sm space-y-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF0EB] border border-[#EACAC0] text-[#9B332C] flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-[#241A16]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MOQ & Private Label */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FAF5EE] p-7 rounded-[28px] border border-[#D4AF37]/35 shadow-sm space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-royal-title font-bold uppercase tracking-wider text-[#9B332C]">
            <ShieldCheck className="w-4 h-4" />
            <span>Minimum Order Quantity</span>
          </div>
          <h2 className="font-playfair text-2xl font-bold text-[#241A16]">MOQ</h2>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            MOQ is different for every product — it is clearly mentioned with each product in our catalogue.
          </p>
          <p className="text-xs text-stone-600 leading-relaxed">
            Request our wholesale catalogue on WhatsApp to review product-wise minimum quantities, dimensions, and print options for boutiques, resellers, and brands.
          </p>
        </div>

        <div className="bg-[#FAF5EE] p-7 rounded-[28px] border border-[#D4AF37]/35 shadow-sm space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-royal-title font-bold uppercase tracking-wider text-[#9B332C]">
            <Tag className="w-4 h-4" />
            <span>OEM &amp; Brand Finishing</span>
          </div>
          <h2 className="font-playfair text-2xl font-bold text-[#241A16]">Private Label</h2>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            Order under your own brand with custom logo labels, woven tags, printed hangtags, and boutique-ready retail packaging.
          </p>
          <ul className="space-y-1.5 text-xs text-stone-600">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Own brand logo woven inside bags and pouches</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Custom hangtags, care labels, and print combinations</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 4. How to Order */}
      <section className="bg-[#FAF5EE] p-7 sm:p-10 rounded-[32px] border border-[#D4AF37]/35 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-royal-title font-bold uppercase tracking-wider text-[#9B332C]">
              <ClipboardList className="w-4 h-4" />
              <span>Simple 5-Step Bulk Process</span>
            </div>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#241A16] mt-1">
              How to Order
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D4AF37]/40 text-xs font-bold text-[#241A16]">
            <Globe className="w-4 h-4 text-[#9B332C]" />
            <span>Export to All Countries</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {orderSteps.map(item => (
            <div key={item.step} className="bg-white p-5 rounded-2xl border border-[#D4AF37]/30 space-y-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#9B332C] text-white font-playfair font-bold text-sm">
                {item.step}
              </span>
              <h3 className="font-royal-title font-bold text-sm text-[#241A16]">{item.title}</h3>
              <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="bg-[#FAF5EE] p-7 sm:p-10 rounded-[32px] border border-[#D4AF37]/35 shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-xs font-royal-title font-bold uppercase tracking-wider text-[#9B332C]">
          <HelpCircle className="w-4 h-4" />
          <span>Wholesale Questions</span>
        </div>
        <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#241A16]">FAQ</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-[#D4AF37]/30 space-y-1.5">
            <h3 className="font-royal-title font-bold text-sm text-[#241A16]">
              Where do I get prices?
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              In the catalogue / on WhatsApp as per product. Message us on WhatsApp at +91 70143 05557 and we will share the full catalogue with manufacturer wholesale pricing.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#D4AF37]/30 space-y-1.5">
            <h3 className="font-royal-title font-bold text-sm text-[#241A16]">
              Can I send my own design?
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Yes. You can share your own bag silhouette, pouch dimensions, custom print artwork, and private label tags or logos for custom production in Jaipur.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Bottom Big WhatsApp CTA */}
      <section className="bg-[#FAF0EB] border border-[#D4AF37]/50 rounded-[32px] p-8 sm:p-12 text-center space-y-5 shadow-md">
        <h2 className="font-playfair text-2xl sm:text-4xl font-bold text-[#241A16]">
          Ready to Order Direct from Jaipur?
        </h2>
        <p className="text-sm sm:text-base text-stone-700 max-w-2xl mx-auto">
          Get our complete wholesale catalogue of 27+ hand block print quilted bags, pouches, and home textiles directly on WhatsApp. Export available to all countries.
        </p>
        <div className="pt-1">
          <a
            href="https://wa.me/917014305557"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-bold font-royal-title uppercase tracking-wider shadow-xl transition-all hover:scale-[1.02]"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Get Catalogue on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default WholesalePage;
