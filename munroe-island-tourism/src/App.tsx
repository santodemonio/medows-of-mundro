/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PageConnector } from './components/PageConnector';
import { PaperBoatTransition } from './components/PaperBoatTransition';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { BrochurePage } from './types/pages';

const loadAboutSection = () =>
  import('./components/AboutMunroeSection').then((m) => ({ default: m.AboutMunroeSection }));
const loadPackagesSection = () =>
  import('./components/TourPackagesSection').then((m) => ({ default: m.TourPackagesSection }));
const loadGallerySection = () =>
  import('./components/PhotoGallerySection').then((m) => ({ default: m.PhotoGallerySection }));
const loadContactSection = () =>
  import('./components/ContactLocationSection').then((m) => ({ default: m.ContactLocationSection }));
const loadShareQrModal = () =>
  import('./components/ShareQrModal').then((m) => ({ default: m.ShareQrModal }));

const AboutMunroeSection = lazy(loadAboutSection);
const TourPackagesSection = lazy(loadPackagesSection);
const PhotoGallerySection = lazy(loadGallerySection);
const ContactLocationSection = lazy(loadContactSection);
const ShareQrModal = lazy(loadShareQrModal);

const VALID_PAGES: BrochurePage[] = ['home', 'about', 'packages', 'gallery', 'contact'];

function getPageFromHash(): BrochurePage {
  if (typeof window === 'undefined') return 'home';
  const cleaned = window.location.hash.replace(/^#\/?/, '') as BrochurePage;
  return VALID_PAGES.includes(cleaned) ? cleaned : 'home';
}

const NEXT_PAGE_PREFETCH_IMAGES: Partial<Record<BrochurePage, string[]>> = {
  home: ['/assets/aistudio/nandhu-kumar-jZg4bMR2LXQ-unsplash.jpg_7572d7e3.jpeg'],
  about: [
    '/assets/aistudio/Just_me___the_backwaters___JPG__3.jpg_a011b756.jpeg',
    '/assets/aistudio/Just_me___the_backwaters___JPG_.jpg_49d7a078.jpeg',
    '/assets/aistudio/Just_me___the_backwaters___JPG__2.jpg_54eea4d1.jpeg',
  ],
  packages: [
    '/assets/aistudio/cymatics-in-IgPRUfFP6sU-unsplash.jpg_59247ed5.jpeg',
    '/assets/aistudio/Just_me___the_backwaters___JPG__1.jpg_aacf4dc5.jpeg',
    '/assets/aistudio/Screenshot_20260922_211259.jpg_6ef96935.jpeg',
  ],
};

const NEXT_PAGE_CHUNK_PREFETCH: Partial<Record<BrochurePage, () => Promise<unknown>>> = {
  home: loadAboutSection,
  about: loadPackagesSection,
  packages: loadGallerySection,
  gallery: loadContactSection,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<BrochurePage>(getPageFromHash);
  const [exitingPage, setExitingPage] = useState<BrochurePage | null>(null);
  const [turnDirection, setTurnDirection] = useState<1 | -1>(1);
  const [transitionId, setTransitionId] = useState<number>(0);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const targets = NEXT_PAGE_PREFETCH_IMAGES[currentPage];
    const chunkLoader = NEXT_PAGE_CHUNK_PREFETCH[currentPage];
    if (typeof window === 'undefined') return;

    const timer = window.setTimeout(() => {
      if (chunkLoader) {
        chunkLoader().catch(() => {});
      }
      if (targets) {
        const isMobile = window.innerWidth < 640;
        targets.forEach((imgPath) => {
          const dotIdx = imgPath.lastIndexOf('.');
          const base = dotIdx !== -1 ? imgPath.slice(0, dotIdx) : imgPath;
          const img = new Image();
          img.decoding = 'async';
          img.src = isMobile ? `${base}-sm.webp` : `${base}.webp`;
        });
      }
    }, 900);

    return () => window.clearTimeout(timer);
  }, [currentPage]);

  const triggerPageTurn = useCallback(
    (fromPage: BrochurePage, nextPage: BrochurePage, explicitDirection?: 1 | -1) => {
      if (fromPage === nextPage) return;

      const currentIdx = VALID_PAGES.indexOf(fromPage);
      const nextIdx = VALID_PAGES.indexOf(nextPage);
      const computedDir: 1 | -1 =
        explicitDirection ?? (nextIdx >= currentIdx ? 1 : -1);

      setTurnDirection(computedDir);
      if (!prefersReducedMotion) {
        setExitingPage(fromPage);
        setTransitionId((id) => id + 1);
      } else {
        setExitingPage(null);
      }
      setCurrentPage(nextPage);

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [prefersReducedMotion]
  );

  const navigateToPage = useCallback(
    (nextPage: BrochurePage, explicitDirection?: 1 | -1) => {
      if (nextPage === currentPage) return;

      if (typeof window !== 'undefined') {
        const targetHash = nextPage === 'home' ? '#/' : `#/${nextPage}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      }
      triggerPageTurn(currentPage, nextPage, explicitDirection);
    },
    [currentPage, triggerPageTurn]
  );

  useEffect(() => {
    if (!exitingPage) return;
    const timer = window.setTimeout(() => {
      setExitingPage(null);
    }, 4050);
    return () => window.clearTimeout(timer);
  }, [exitingPage, transitionId]);

  useEffect(() => {
    const onHashOrPop = () => {
      const target = getPageFromHash();
      if (target !== currentPage) {
        triggerPageTurn(currentPage, target);
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, [currentPage, triggerPageTurn]);

  const pageFallback = (
    <div className="min-h-[65vh] bg-[#EFF5F0] px-4 sm:px-12 py-12 animate-pulse">
      <div className="h-4 w-32 bg-[#C9DACD] rounded mb-4" />
      <div className="h-10 w-3/4 max-w-md bg-[#C9DACD] rounded mb-6" />
      <div className="h-56 w-full rounded-2xl bg-[#D8E5DB]" />
    </div>
  );

  const renderPageBody = (page: BrochurePage) => (
    <Suspense fallback={pageFallback}>
      {page === 'home' && <HeroSection />}
      {page === 'about' && <AboutMunroeSection />}
      {page === 'packages' && <TourPackagesSection />}
      {page === 'gallery' && <PhotoGallerySection />}
      {page === 'contact' && (
        <ContactLocationSection
          onOpenShareModal={() => setIsShareModalOpen(true)}
        />
      )}
    </Suspense>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#DCE7DE] text-[#11241E]">
      <Navbar currentPage={currentPage} onNavigate={navigateToPage} />

      {/* Book Stage */}
      <main className="flex-1 pt-16 sm:pt-20 pb-20 sm:pb-10 px-2 sm:px-6 md:pr-60 lg:pr-64 xl:pr-64 xl:pl-10">
        <div className="max-w-[1100px] mx-auto relative">
          {/* Layer 1 (Underneath): Next Page Unveiled Smoothly Behind the Folding Boat */}
          <motion.div
            key={`active-${currentPage}-${transitionId}`}
            initial={
              prefersReducedMotion
                ? { opacity: 0.4 }
                : exitingPage
                ? { opacity: 0.25, scale: 0.985 }
                : false
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.18 : 1.35,
              delay: exitingPage && !prefersReducedMotion ? 2.2 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative rounded-2xl overflow-hidden border border-[#C2D5C6] shadow-[0_24px_60px_rgba(17,36,30,0.12)] bg-[#EFF5F0]"
          >
            {/* Tactile Book Binding Shadow Along Left Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-7 z-20 bg-gradient-to-r from-[#11241E]/10 via-[#11241E]/[0.03] to-transparent border-r border-black/[0.04]"
            />

            {/* Subtle Stacked Paper Pages Along Right Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1.5 right-0 w-1.5 z-20 bg-gradient-to-l from-[#11241E]/10 via-[#11241E]/[0.03] to-transparent"
            />

            {renderPageBody(currentPage)}
            <PageConnector currentPage={currentPage} onNavigate={navigateToPage} />
          </motion.div>

          {/* Layer 2 (On Top): Actual Outgoing Page Folding Into a Paper Boat */}
          {exitingPage && !prefersReducedMotion && (
            <PaperBoatTransition
              key={`fold-${transitionId}`}
              direction={turnDirection}
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#C2D5C6] bg-[#EFF5F0]">
                {renderPageBody(exitingPage)}
              </div>
            </PaperBoatTransition>
          )}
        </div>
      </main>

      <Footer onOpenShareModal={() => setIsShareModalOpen(true)} />
      <FloatingWhatsAppButton />

      {isShareModalOpen && (
        <Suspense fallback={null}>
          <ShareQrModal
            isOpen={isShareModalOpen}
            onClose={() => setIsShareModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
