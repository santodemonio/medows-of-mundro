import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { BrochurePage, BROCHURE_PAGES } from '../types/pages';

interface PageConnectorProps {
  currentPage: BrochurePage;
  onNavigate: (page: BrochurePage, direction?: 1 | -1) => void;
}

const BOOK_ORDER: BrochurePage[] = ['home', 'about', 'packages', 'gallery', 'contact'];

const PAGE_PROMPTS: Record<
  BrochurePage,
  { nextPrompt: string; nextLabel: string; shortLabel: string }
> = {
  home: {
    nextPrompt: 'Ready to begin the story?',
    nextLabel: 'Discover The Island Story',
    shortLabel: 'Open Story',
  },
  about: {
    nextPrompt: 'Want to see our canoe rides & rates?',
    nextLabel: 'Explore Tour Packages',
    shortLabel: 'Tour Packages',
  },
  packages: {
    nextPrompt: 'Want to see photos of Munroe Island?',
    nextLabel: 'Browse Photo Gallery',
    shortLabel: 'Photo Gallery',
  },
  gallery: {
    nextPrompt: 'Want to contact us or check directions?',
    nextLabel: 'Visit Contact & Map',
    shortLabel: 'Contact & Map',
  },
  contact: {
    nextPrompt: 'Finished reading the brochure?',
    nextLabel: 'Return to Cover',
    shortLabel: 'Cover',
  },
};

export const PageConnector: React.FC<PageConnectorProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [isMinimized, setIsMinimized] = useState(false);

  const currentIndex = BOOK_ORDER.indexOf(currentPage);
  const prevPageId = currentIndex > 0 ? BOOK_ORDER[currentIndex - 1] : null;
  const nextPageId =
    currentIndex < BOOK_ORDER.length - 1 ? BOOK_ORDER[currentIndex + 1] : 'home';
  const prompt = PAGE_PROMPTS[currentPage];
  const isLastPage = currentIndex === BOOK_ORDER.length - 1;

  const handleGoNext = () => {
    onNavigate(nextPageId, isLastPage ? -1 : 1);
  };

  return (
    <>
      {/* Floating Right-Center Next-Page Prompt (Large, Simple & Non-Intrusive) */}
      <aside
        aria-label="Next section navigation"
        className="fixed right-0 md:right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 pointer-events-auto"
      >
        {isMinimized ? (
          <div className="flex items-center rounded-l-2xl md:rounded-2xl bg-[#EFF5F0]/92 hover:bg-[#F7FAF7] backdrop-blur-md border border-r-0 md:border-r border-[#C2D5C6] shadow-[0_12px_28px_rgba(17,36,30,0.12)] overflow-hidden transition-colors">
            <button
              type="button"
              onClick={() => setIsMinimized(false)}
              aria-label="Expand next page prompt"
              title={prompt.nextPrompt}
              className="min-h-[48px] px-2.5 py-3 text-[#5A6E66] hover:text-[#11241E] inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#B48A3E]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleGoNext}
              aria-label={`${prompt.nextPrompt} ${prompt.nextLabel}`}
              className="min-h-[48px] pr-3.5 pl-1 py-3 text-[#0E4D3B] hover:text-[#09382B] text-sm font-semibold inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#B48A3E]"
            >
              <span>{prompt.shortLabel}</span>
              {isLastPage ? (
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>
        ) : (
          <div className="relative w-[178px] sm:w-[216px] lg:w-[232px] rounded-l-2xl md:rounded-2xl bg-[#EFF5F0]/92 hover:bg-[#F7FAF7] backdrop-blur-md border border-r-0 md:border-r border-[#C2D5C6] shadow-[0_16px_38px_rgba(17,36,30,0.14)] transition-all duration-200">
            {/* Subtle 1-tap tuck button so readers can hide it anytime */}
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              aria-label="Minimize floating prompt"
              title="Tuck to edge"
              className="absolute top-2 right-2 w-7 h-7 rounded-lg text-[#647870] hover:text-[#11241E] hover:bg-[#DCE7DE]/80 inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#B48A3E]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleGoNext}
              className="group w-full text-left p-3.5 sm:p-5 pr-8 sm:pr-9 rounded-l-2xl md:rounded-2xl focus-visible:outline-2 focus-visible:outline-[#B48A3E]"
            >
              <p className="text-xs sm:text-sm font-medium text-[#9B7228] leading-snug">
                {prompt.nextPrompt}
              </p>

              <p className="text-sm sm:text-base lg:text-lg font-bold text-[#11241E] group-hover:text-[#0E4D3B] leading-snug mt-1.5 transition-colors">
                {prompt.nextLabel}
              </p>

              <div className="mt-3 sm:mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0E4D3B] group-hover:bg-[#09382B] text-white text-xs sm:text-sm font-semibold transition-colors">
                <span>{isLastPage ? 'Back to Cover' : 'Next Page'}</span>
                {isLastPage ? (
                  <RotateCcw
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-rotate-45"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </div>
            </button>
          </div>
        )}
      </aside>

      {/* Bottom Book Bar: Previous link + mobile bottom option */}
      {(prevPageId !== null || currentPage === 'home') && (
        <div
          className={`bg-[#E5EFE7] border-t border-[#C9DACD] px-4 sm:px-8 lg:px-12 py-4 sm:py-5 ${
            prevPageId === null ? 'sm:hidden' : ''
          }`}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center">
              {prevPageId ? (
                <button
                  type="button"
                  onClick={() => onNavigate(prevPageId, -1)}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl border border-[#B8CCB9] bg-[#F7FAF7] hover:border-[#0E4D3B] text-[#11241E] inline-flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B48A3E]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#0E4D3B] shrink-0" aria-hidden="true" />
                  <span>Previous · {BROCHURE_PAGES[prevPageId].label}</span>
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleGoNext}
              className="sm:hidden group min-h-[52px] px-5 py-3 rounded-xl bg-[#0E4D3B] hover:bg-[#09382B] text-white flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E]"
            >
              <div className="text-left">
                <p className="text-xs font-medium text-[#E6C987] leading-tight">
                  {prompt.nextPrompt}
                </p>
                <p className="text-sm font-semibold leading-tight mt-0.5">{prompt.nextLabel}</p>
              </div>
              {isLastPage ? (
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
