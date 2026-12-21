import React from 'react';
import { RotateCcw, MessageCircle } from 'lucide-react';
import { brochureConfig } from '../config/brochureConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrochurePage, BROCHURE_PAGES } from '../types/pages';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: BrochurePage;
  onNavigate: (page: BrochurePage, direction?: 1 | -1) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const pageMeta = BROCHURE_PAGES[currentPage];
  const whatsappHref = buildWhatsAppUrl();

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#EFF5F0]/92 backdrop-blur-md border-b border-[#C9DACD] text-[#11241E]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-2.5 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home', -1)}
          className="flex items-center gap-2.5 min-w-0 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E4D3B] rounded-sm"
        >
          <BrandLogo className="w-10 h-13 sm:w-11 sm:h-14" />
          <span className="font-calligraphy text-[1.45rem] sm:text-3xl text-[#11241E] whitespace-nowrap shrink-0 leading-none pt-0.5">
            {brochureConfig.business.name}
          </span>
        </button>

        {/* Zone 2: Quiet Section Indicator (no page numbers) */}
        <div className="hidden sm:flex items-center gap-3 text-xs font-medium text-[#5A6E66] whitespace-nowrap shrink-0">
          {currentPage !== 'home' ? (
            <>
              <span className="text-[#11241E] font-semibold">{pageMeta.label}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('home', -1)}
                aria-label="Return to cover page"
                className="inline-flex items-center gap-1 text-[#0E4D3B] hover:text-[#11241E] transition-colors"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Cover</span>
              </button>
            </>
          ) : null}
        </div>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#0E4D3B] hover:bg-[#09382B] text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E]"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#E6C987]" aria-hidden="true" />
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Experience</span>
          </a>
        </div>
      </div>
    </header>
  );
};
