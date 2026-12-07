import React from 'react';
import { Sparkles, Award, ShieldCheck, Heart, ArrowRight, Building2, MapPin, ExternalLink } from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { resolveProductImage, resolveWebpImage } from '../utils/imageUtils';
import { usePageSEO, DEFAULT_SEO } from '../utils/seo';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  usePageSEO(DEFAULT_SEO.about);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 font-royal-body">
      {/* Hero */}
      <div className="bg-[#FAF0EB] text-[#241A16] rounded-[32px] p-8 sm:p-14 relative overflow-hidden shadow-sm border border-[#D4AF37]/40">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('${resolveWebpImage('/products/vanity-playing-cards.jpg')}')` }}
        />
        <div className="absolute inset-0 bg-[#FAF0EB]/85" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FAF0EB] border border-[#EACAC0] rounded-full text-[#9B332C] text-xs font-royal-title font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#9B332C]" />
            <span>Rooted in the Pink City of Jaipur</span>
          </div>

          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight text-[#241A16] leading-tight">
            Preserving Indian Textile Heritage, Empowering Global Modern Fashion.
          </h1>

          <p className="text-stone-700 font-royal-body text-base sm:text-lg leading-relaxed">
            Ramam Textiles is a premier textile design house and wholesale apparel manufacturer established in Jaipur, Rajasthan. We bridge authentic traditional artisan guilds with modern international quality standards.
          </p>
        </div>
      </div>

      {/* Brand Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#FAF5EE] p-8 rounded-[28px] border-2 border-[#A7F3D0]/60 hover:border-[#059669] shadow-sm space-y-3 relative overflow-hidden transition-all">
          <div className="w-14 h-14 bg-[#ECFDF5] text-[#047857] rounded-2xl flex items-center justify-center mb-4 border border-[#A7F3D0] shadow-sm">
            <Award className="w-7 h-7 text-[#047857]" />
          </div>
          <h3 className="font-playfair text-xl font-bold text-[#065F46]">Uncompromising Craft Integrity</h3>
          <p className="text-xs sm:text-sm font-royal-body text-stone-600 leading-relaxed">
            We preserve pure handmade block printing techniques, resisting synthetic shortcuts. Every rhythm of the wooden block represents centuries of honed human skill.
          </p>
        </div>

        <div className="bg-[#FAF5EE] p-8 rounded-[28px] border-2 border-[#BFDBFE]/60 hover:border-[#2563EB] shadow-sm space-y-3 relative overflow-hidden transition-all">
          <div className="w-14 h-14 bg-[#EFF6FF] text-[#1D4ED8] rounded-2xl flex items-center justify-center mb-4 border border-[#BFDBFE] shadow-sm">
            <ShieldCheck className="w-7 h-7 text-[#1D4ED8]" />
          </div>
          <h3 className="font-playfair text-xl font-bold text-[#1E295B]">Sustainable &amp; Pure Materials</h3>
          <p className="text-xs sm:text-sm font-royal-body text-stone-600 leading-relaxed">
            We use only 100% natural, breathable long-staple Indian cotton, pure Mulberry and Chanderi silks, and certified azo-free herbal and mineral dyes.
          </p>
        </div>

        <div className="bg-[#FAF5EE] p-8 rounded-[28px] border-2 border-[#FBCFE8]/60 hover:border-[#DB2777] shadow-sm space-y-3 relative overflow-hidden transition-all">
          <div className="w-14 h-14 bg-[#FDF2F8] text-[#BE185D] rounded-2xl flex items-center justify-center mb-4 border border-[#FBCFE8] shadow-sm">
            <Heart className="w-7 h-7 text-[#BE185D]" />
          </div>
          <h3 className="font-playfair text-xl font-bold text-[#831843]">Artisan Guild Stewardship</h3>
          <p className="text-xs sm:text-sm font-royal-body text-stone-600 leading-relaxed">
            Our artisan partners in Bagru and Sanganer are co-owners of our craft vision. We provide stable year-round employment, safe printing sheds, and dignity in artisan labor.
          </p>
        </div>
      </div>

      {/* Instagram Studio Showcase Card */}
      <div className="bg-[#FAF0EB] text-[#241A16] p-6 sm:p-12 rounded-[28px] sm:rounded-[32px] border border-[#D4AF37]/40 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 shadow-sm relative overflow-hidden">
        <div className="space-y-3 max-w-xl relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF0EB] border border-[#EACAC0] text-[#9B332C] text-xs font-royal-title font-bold uppercase tracking-wider">
            <InstagramIcon className="w-3.5 h-3.5 text-[#9B332C]" />
            <span>Artisan Studio Stories</span>
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#241A16]">
            Follow Our Craft Journey on Instagram
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed">
            Discover live workshop demonstrations, woodblock carving timelapses, natural botanical dye baths, and client order preparation on <strong>@ramamtextiles</strong>.
          </p>
        </div>

        <a
          href="https://www.instagram.com/ramamtextiles"
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn-rani px-7 py-3.5 text-xs font-bold uppercase tracking-widest w-full md:w-auto justify-center shadow-md flex items-center gap-2 relative z-10"
        >
          <InstagramIcon className="w-4 h-4 text-white" />
          <span>Follow @ramamtextiles</span>
          <ExternalLink className="w-3.5 h-3.5 text-white" />
        </a>
      </div>

      {/* Jaipur Presence */}
      <div className="bg-[#FAF5EE] p-6 sm:p-12 rounded-[28px] sm:rounded-[32px] border border-[#D4AF37]/35 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 shadow-sm">
        <div className="space-y-3 max-w-xl text-center md:text-left">
          <div className="inline-flex md:flex items-center justify-center md:justify-start gap-2 text-xs font-royal-title font-bold uppercase tracking-widest text-[#9B332C]">
            <MapPin className="w-4 h-4 text-[#9B332C]" />
            <span>Jaipur Studio &amp; Manufacturing Units</span>
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#241A16]">
            Visit Our Design Studio &amp; Workshop
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            International buyers, designers, and boutique owners are warmly invited to visit our Jaipur design studio and witness block printing and dyeing on our workshop tables.
          </p>
        </div>

        <button
          onClick={() => { onNavigate('/contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="pill-btn-rani px-8 py-3.5 text-xs font-bold uppercase tracking-widest w-full md:w-auto justify-center flex items-center shadow-md"
        >
          Schedule Studio Visit
        </button>
      </div>
    </div>
  );
};

export default AboutPage;
