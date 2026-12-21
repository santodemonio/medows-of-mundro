export type BrochurePage = 'home' | 'about' | 'packages' | 'gallery' | 'contact';

export interface PageMeta {
  id: BrochurePage;
  number: string;
  label: string;
  promptQuestion: string;
  ctaTitle: string;
  description: string;
}

export const BROCHURE_PAGES: Record<BrochurePage, PageMeta> = {
  home: {
    id: 'home',
    number: '01',
    label: 'Cover',
    promptQuestion: 'Want to start from the beginning?',
    ctaTitle: 'Return to Cover',
    description: 'Back to the Meadows of Mundro welcome screen.',
  },
  about: {
    id: 'about',
    number: '02',
    label: 'The Island',
    promptQuestion: 'Want to see more about Munroe Island?',
    ctaTitle: 'Discover the Island Story',
    description: 'Eight islets, narrow canals, mangrove ecosystems, and coir village life.',
  },
  packages: {
    id: 'packages',
    number: '03',
    label: 'Tour Packages',
    promptQuestion: 'Want to explore canoe rides & packages?',
    ctaTitle: 'View Tour Packages',
    description: 'Compare 5 curated backwater experiences and message on WhatsApp.',
  },
  gallery: {
    id: 'gallery',
    number: '04',
    label: 'Photo Gallery',
    promptQuestion: 'Want to see photos of the backwaters?',
    ctaTitle: 'Open Photo Gallery',
    description: 'Browse six visual chapters with full-screen interactive zoom.',
  },
  contact: {
    id: 'contact',
    number: '05',
    label: 'Contact & Map',
    promptQuestion: 'Want to contact us or check directions?',
    ctaTitle: 'Contact Us & Location',
    description: 'WhatsApp booking, phone, Google Maps jetty route, and QR sharing.',
  },
};
