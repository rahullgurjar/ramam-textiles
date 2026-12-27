import React from 'react';
import { Home, Compass, Sparkles, ClipboardList, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface MobileBottomBarProps {
    currentPath: string;
    onNavigate: (path: string) => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ currentPath, onNavigate }) => {
    const { inquiryItems, openInquiryDrawer, openQuickQuote } = useApp();
    const totalBasketCount = inquiryItems.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      isActive: currentPath === '/',
      onClick: () => {
        onNavigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      ariaLabel: 'Navigate to Home',
    },
    {
      id: 'catalog',
      label: 'Catalog',
      icon: Compass,
      isActive: currentPath.startsWith('/shop') || currentPath.startsWith('/category') || currentPath.startsWith('/collections'),
      onClick: () => {
        onNavigate('/shop');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      ariaLabel: 'Browse Catalog',
    },
    {
      id: 'lookbook',
      label: 'Lookbook',
      icon: Sparkles,
      isActive: currentPath === '/lookbook',
      onClick: () => {
        onNavigate('/lookbook');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      ariaLabel: 'View Editorial Lookbook',
    },
    {
      id: 'rfq',
      label: 'Enquire',
      icon: MessageCircle,
      isActive: currentPath === '/bulk-enquiry' || currentPath === '/contact',
      onClick: () => openQuickQuote(),
      ariaLabel: 'Request Quick Quote',
    },
  ];

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF5EE]/92 backdrop-blur-xl border-t border-[#D4AF37]/25 px-2 pt-1 pb-[max(0.45rem,env(safe-area-inset-bottom))] flex items-center justify-around shadow-[0_-8px_30px_rgba(36,26,22,0.08)]"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            aria-label={item.ariaLabel}
            className={`relative flex flex-col items-center justify-center pt-2 pb-1 px-2 min-h-[46px] min-w-[58px] transition-colors touch-manipulation ${
              item.isActive ? 'text-[#9B332C]' : 'text-[#5A4E47] hover:text-[#241A16]'
            }`}
          >
            {item.isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full bg-[#9B332C]" />
            )}
            <Icon className="w-[19px] h-[19px] mb-1" strokeWidth={item.isActive ? 2.2 : 1.65} />
            <span className={`font-royal-title text-[9.5px] uppercase tracking-[0.12em] leading-none ${item.isActive ? 'font-bold' : 'font-semibold'}`}>
              {item.label}
            </span>
          </button>
        );
      })}

      <button
        type="button"
        onClick={openInquiryDrawer}
        aria-label={`View Inquiry Basket (${totalBasketCount} items)`}
        className="relative flex flex-col items-center justify-center pt-2 pb-1 px-2 min-h-[46px] min-w-[58px] text-[#5A4E47] hover:text-[#9B332C] transition-colors touch-manipulation"
      >
        <div className="relative">
          <ClipboardList className="w-[19px] h-[19px] mb-1" strokeWidth={1.65} />
          {totalBasketCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-[#9B332C] text-white text-[9px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center shadow-sm">
              {totalBasketCount}
            </span>
          )}
        </div>
        <span className="font-royal-title text-[9.5px] uppercase tracking-[0.12em] leading-none font-semibold">
          Basket
        </span>
      </button>
    </nav>
  );
};
