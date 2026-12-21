import React from 'react';
import { QrCode } from 'lucide-react';
import { brochureConfig } from '../config/brochureConfig';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenShareModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenShareModal }) => {
  const { business } = brochureConfig;

  return (
    <footer className="bg-[#DCE7DE] text-[#556961] border-t border-[#C2D5C6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[#C2D5C6]">
          <div className="flex items-center gap-4">
            <BrandLogo className="w-16 h-22 sm:w-20 sm:h-28" loading="lazy" />
            <div>
              <p className="font-calligraphy text-3xl text-[#11241E] leading-none">
                {business.name}
              </p>
              <p className="text-sm text-[#556961] mt-1.5">
                {business.locationLabel} · {business.establishedNote}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenShareModal}
            className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl border border-[#B8CCB9] bg-[#F7FAF7] hover:border-[#0E4D3B] text-sm font-medium text-[#11241E] inline-flex items-center gap-2 transition-colors"
          >
            <QrCode className="w-4 h-4 text-[#0E4D3B]" aria-hidden="true" />
            <span>Share Brochure &amp; QR</span>
          </button>
        </div>

        <div className="pt-5 text-center text-xs sm:text-sm font-medium text-[#556961]">
          <p>
            © {new Date().getFullYear()} {business.name}
          </p>
        </div>
      </div>
    </footer>
  );
};
