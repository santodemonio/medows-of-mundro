import React, { useState } from 'react';
import { MessageCircle, SlidersHorizontal, X } from 'lucide-react';
import { brochureConfig, TourPackage } from '../config/brochureConfig';
import { ResilientImage } from './ResilientImage';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export const TourPackagesSection: React.FC = () => {
  const [selectedPkg, setSelectedPkg] = useState<TourPackage | null>(null);
  const [guestCount, setGuestCount] = useState<number>(2);
  const [preferredDate, setPreferredDate] = useState<string>('');

  const handleCloseModal = () => {
    setSelectedPkg(null);
  };

  const customMessage = selectedPkg
    ? buildPackageWhatsAppMessage(selectedPkg.name, selectedPkg.duration, guestCount, preferredDate)
    : '';

  return (
    <section className="pt-7 pb-10 sm:pt-14 sm:pb-16 bg-[#EFF5F0] text-[#11241E] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        {/* Page Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-[#C9DACD]">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#115E59] mb-2">
              Curated Experiences
            </p>
            <h1
              className="font-calligraphy text-[2.25rem] sm:text-5xl lg:text-[3.5rem] text-[#11241E] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Handcrafted Backwater Tour Packages
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#556961] max-w-md leading-relaxed">
            Every journey departs by quiet wooden country canoe with local Munroe Island guides. Message directly on WhatsApp for group rates and sunrise slots.
          </p>
        </div>

        {/* Prominent Starting Rate Callout */}
        <div className="mt-6 sm:mt-8 rounded-2xl bg-gradient-to-r from-[#0E4D3B] via-[#0B4232] to-[#082E23] border border-[#C89B3C]/65 px-5 py-5 sm:px-8 sm:py-6 text-white shadow-[0_16px_38px_rgba(14,77,59,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
            <span className="text-sm sm:text-lg font-medium tracking-wide text-[#EFE8D6]">
              Packages start from
            </span>
            <span className="inline-flex items-baseline font-editorial tabular-nums leading-none drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)]">
              <span className="text-2xl sm:text-3xl font-semibold text-[#F4D37E] mr-0.5">
                ₹
              </span>
              <span className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#FFE39A]">
                999
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-[#F4D37E] ml-0.5">
                /-
              </span>
            </span>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0E4D3B] hover:bg-[#F5F1E6] text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D98D]"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#0E4D3B]" aria-hidden="true" />
            <span>Check Rates on WhatsApp</span>
          </a>
        </div>

        {/* Package Cards Grid */}
        <div className="mt-7 sm:mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {brochureConfig.packages.map((pkg, idx) => {
            const directMessage = buildPackageWhatsAppMessage(pkg.name, pkg.duration);
            const directHref = buildWhatsAppUrl(directMessage);
            const isMarquee = idx === brochureConfig.packages.length - 1;

            return (
              <article
                key={pkg.id}
                className={`bg-[#F8FBF8] border border-[#C9DACD] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 ${
                  isMarquee ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#D8E5DB]">
                  <ResilientImage
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    sizes="(max-width: 768px) 96vw, (max-width: 1024px) 48vw, 32vw"
                    className={`w-full h-full object-cover ${
                      pkg.imagePosition ?? 'object-center'
                    } transition-transform duration-300 hover:scale-[1.03]`}
                  />
                </div>

                <div className="p-4 sm:p-6 flex-1 flex flex-col">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#556961] mb-2">
                    <span className="tabular-nums font-semibold text-[#115E59]">
                      {pkg.duration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.departureWindow}</span>
                  </div>

                  <h2 className="font-editorial text-2xl font-semibold text-[#11241E] leading-snug mb-2.5">
                    {pkg.name}
                  </h2>

                  <p className="text-sm text-[#556961] leading-relaxed mb-6 flex-1">
                    {pkg.description}
                  </p>

                  {/* Actions */}
                  <div className="pt-4 border-t border-[#DCE7DE] flex items-center gap-2.5 mt-auto">
                    <a
                      href={directHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E4D3B] hover:bg-[#09382B] text-white text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0 text-[#E6C987]" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedPkg(pkg)}
                      aria-label={`Customize WhatsApp inquiry for ${pkg.name}`}
                      title="Add dates & guest count before messaging"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-3 rounded-xl border border-[#B8CCB9] text-[#11241E] hover:bg-[#E5EFE7] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B48A3E]"
                    >
                      <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Quick Pre-fill WhatsApp Inquiry Modal */}
      {selectedPkg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11241E]/60 backdrop-blur-xs"
          onClick={handleCloseModal}
        >
          <div
            className="bg-[#F8FBF8] border border-[#C9DACD] rounded-2xl max-w-md w-full p-6 shadow-2xl text-[#11241E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold text-[#115E59] mb-1">
                  Prepare WhatsApp Inquiry
                </p>
                <h3
                  id="inquiry-modal-title"
                  className="font-editorial text-2xl font-semibold text-[#11241E]"
                >
                  {selectedPkg.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close inquiry dialog"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#556961] hover:bg-[#E5EFE7] hover:text-[#11241E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="guest-count"
                  className="block text-sm font-medium text-[#11241E] mb-1.5"
                >
                  Number of guests
                </label>
                <input
                  id="guest-count"
                  type="number"
                  min={1}
                  max={30}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#EFF5F0] border border-[#B8CCB9] text-[#11241E] tabular-nums focus:outline-2 focus:outline-[#0E4D3B]"
                />
              </div>

              <div>
                <label
                  htmlFor="preferred-date"
                  className="block text-sm font-medium text-[#11241E] mb-1.5"
                >
                  Preferred visit date (optional)
                </label>
                <input
                  id="preferred-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#EFF5F0] border border-[#B8CCB9] text-[#11241E] focus:outline-2 focus:outline-[#0E4D3B]"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#E5EFE7] border border-[#C9DACD] text-xs text-[#394D45] whitespace-pre-line leading-relaxed">
                {customMessage}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(customMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCloseModal}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E4D3B] hover:bg-[#09382B] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E6C987]" aria-hidden="true" />
                  <span>Open in WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#B8CCB9] text-sm font-medium text-[#11241E] hover:bg-[#E5EFE7] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
