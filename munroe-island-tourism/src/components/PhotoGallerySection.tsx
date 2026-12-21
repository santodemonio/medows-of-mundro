import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { brochureConfig, GalleryCategory, GalleryPhoto } from '../config/brochureConfig';
import { ResilientImage } from './ResilientImage';

type FilterValue = 'All' | GalleryCategory;

export const PhotoGallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const touchStartXRef = useRef<number | null>(null);

  const categories: FilterValue[] = ['All', ...brochureConfig.galleryCategories];

  const visiblePhotos: GalleryPhoto[] =
    activeCategory === 'All'
      ? brochureConfig.gallery
      : brochureConfig.gallery.filter((photo) => photo.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setZoomLevel(1);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setZoomLevel(1);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
    setZoomLevel(1);
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visiblePhotos.length;
    });
    setZoomLevel(1);
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  const toggleZoom = () => {
    setZoomLevel((z) => (z === 1 ? 1.75 : z === 1.75 ? 2.5 : 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomLevel > 1) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomLevel > 1 || touchStartXRef.current === null || visiblePhotos.length <= 1) {
      touchStartXRef.current = null;
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) showNext();
      else showPrev();
    }
  };

  return (
    <section className="pt-7 pb-10 sm:pt-14 sm:pb-16 bg-[#F2F7F3] text-[#11241E] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-[#C9DACD]">
          <p className="text-xs sm:text-sm font-semibold text-[#115E59] mb-2">
            Photo Gallery
          </p>
          <h1
            className="font-calligraphy text-[2.25rem] sm:text-5xl lg:text-[3.5rem] text-[#11241E] leading-[1.15] mb-2.5 sm:mb-3"
            style={{ textWrap: 'balance' }}
          >
            Moments Along the Backwaters
          </h1>
          <p className="text-sm sm:text-base text-[#556961] leading-relaxed">
            Explore real moments across Munroe Island&apos;s canals, mangrove tunnels, stone bridges, and local flavors. Tap any photograph for full-screen zoom and swipe navigation.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex items-center gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 mb-6 sm:mb-8"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B48A3E] ${
                  isActive
                    ? 'bg-[#0E4D3B] text-white font-semibold'
                    : 'bg-[#F8FBF8] text-[#445950] border border-[#C9DACD] hover:border-[#0E4D3B]/40 hover:text-[#11241E]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Gallery Grid */}
        {visiblePhotos.length === 0 ? (
          <div className="bg-[#EFF5F0] border border-[#C9DACD] rounded-2xl p-10 text-center text-[#556961]">
            No photographs configured in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {visiblePhotos.map((photo, index) => {
              const isSpotlight = activeCategory === 'All' && index === 0;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openLightbox(index)}
                  className={`group relative text-left rounded-2xl overflow-hidden border border-[#C9DACD] bg-[#E5EFE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] ${
                    isSpotlight ? 'md:col-span-2 aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={photo.image}
                    alt={photo.title}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    sizes={
                      isSpotlight
                        ? '(max-width: 768px) 96vw, 66vw'
                        : '(max-width: 768px) 96vw, (max-width: 1024px) 48vw, 32vw'
                    }
                    className={`w-full h-full object-cover ${
                      photo.imagePosition ?? 'object-center'
                    } transition-transform duration-300 group-hover:scale-[1.03]`}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081A13]/85 via-[#081A13]/15 to-transparent opacity-90"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/90 text-[#11241E] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150 shadow-sm"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                    <div className="flex items-center gap-2 text-xs text-[#F1D99B] mb-1">
                      <span>{photo.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-white/85">{photo.location}</span>
                    </div>
                    <h2 className="font-editorial text-lg sm:text-2xl font-semibold leading-snug">
                      {photo.title}
                    </h2>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Darkroom Zoom Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#081410]/96 text-white flex flex-col"
        >
          <div className="flex items-center justify-between gap-3 px-4 sm:px-8 py-3.5 sm:py-4 border-b border-white/10">
            <div className="min-w-0">
              <p className="text-xs text-[#F1D99B] truncate">
                {activePhoto.category} · {activePhoto.location}
              </p>
              <h3 className="font-editorial text-lg sm:text-2xl font-semibold truncate">
                {activePhoto.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleZoom}
                aria-label={zoomLevel > 1 ? 'Cycle or reset zoom' : 'Zoom in photo'}
                className="min-h-[44px] px-3 sm:px-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                {zoomLevel > 1 ? (
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                )}
                <span className="tabular-nums">{zoomLevel}×</span>
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close full-screen viewer"
                className="min-h-[44px] min-w-[44px] rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 overflow-auto flex items-center justify-center p-3 sm:p-8"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            {visiblePhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="hidden sm:inline-flex fixed left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-lg bg-black/55 hover:bg-black/80 text-white items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="hidden sm:inline-flex fixed right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-lg bg-black/55 hover:bg-black/80 text-white items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <div
              onClick={toggleZoom}
              className="cursor-zoom-in transition-transform duration-200 max-w-5xl max-h-[68vh] sm:max-h-[72vh] flex items-center justify-center"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'center center',
              }}
            >
              <ResilientImage
                src={activePhoto.image}
                alt={activePhoto.title}
                loading="eager"
                sizes="100vw"
                pictureClassName="inline-flex items-center justify-center max-w-full max-h-full"
                className="max-w-full max-h-[68vh] sm:max-h-[72vh] object-contain rounded-lg select-none"
              />
            </div>
          </div>

          <div className="px-4 sm:px-8 py-3.5 sm:py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#D6E4DD]">
            <p className="text-xs sm:text-sm leading-relaxed">{activePhoto.caption}</p>
            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              {visiblePhotos.length > 1 && (
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="min-h-[44px] min-w-[44px] rounded-lg bg-white/10 active:bg-white/20 text-white inline-flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="min-h-[44px] min-w-[44px] rounded-lg bg-white/10 active:bg-white/20 text-white inline-flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
              <span className="text-xs text-[#F1D99B] tabular-nums shrink-0">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
