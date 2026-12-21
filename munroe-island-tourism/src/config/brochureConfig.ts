/**
 * ============================================================================
 * MUNROE ISLAND TOURISM — OWNER CONFIGURATION FILE
 * ============================================================================
 * Update this single file to customize all business details, tour packages,
 * INR pricing, photographs, WhatsApp number, contact info, and social links.
 * No component files need to be modified when updating your brochure content.
 * ============================================================================
 */

export type GalleryCategory =
  | 'Backwater Canoe Tours'
  | 'Mangrove Forests'
  | 'Village Life'
  | 'Sunset Views'
  | 'Traditional Kerala Culture'
  | 'Local Experiences';

export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  departureWindow: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  caption: string;
  image: string;
  imagePosition?: string;
  featured?: boolean;
}

export interface MapLandmark {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  xPercent: number;
  yPercent: number;
}

export interface BrochureConfig {
  business: {
    /** Your official tourism business name displayed in header & footer */
    name: string;
    /** Optional path or URL to your logo image. Leave empty ("") to use the built-in canoe emblem */
    logoUrl: string;
    /** Short descriptor displayed in Hero, About, and Footer */
    locationLabel: string;
    establishedNote: string;
  };
  hero: {
    heading: string;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    image: string;
    imageAlt: string;
  };
  contact: {
    /**
     * WhatsApp number in international format WITHOUT "+" or spaces
     * Example for India (+91 98765 43210): "919876543210"
     */
    whatsappNumber: string;
    /** Display phone number shown on the website */
    phoneDisplay: string;
    /** Tel link value (e.g. "+919876543210") */
    phoneHref: string;
    /** Business inquiry email address */
    email: string;
    /** Full street/jetty address on Munroe Island */
    address: string;
    /** Direct Google Maps share URL for your boat jetty / meeting point */
    googleMapsUrl: string;
    /** Public Google Maps embed query (no API key required) */
    googleMapsEmbedQuery: string;
    /** Social media profile URLs (set to "#" or replace with your real links) */
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
    facebookPageName: string;
    /** Default pre-filled WhatsApp message when clicking general booking buttons */
    defaultWhatsappMessage: string;
  };
  about: {
    eyebrow: string;
    title: string;
    leadParagraph: string;
    secondaryParagraph: string;
    highlights: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  packages: TourPackage[];
  galleryCategories: GalleryCategory[];
  gallery: GalleryPhoto[];
  mapLandmarks: MapLandmark[];
}

export const brochureConfig: BrochureConfig = {
  business: {
    name: 'Meadows of Mundro',
    logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_10.01.53_PM_b792c589.jpeg',
    locationLabel: 'Munroe Island · Kollam, Kerala',
    establishedNote: 'Curated Country Canoe & Eco-Village Tours',
  },

  hero: {
    heading: 'Discover the Hidden Paradise of Munroe Island',
    subtitle:
      "Experience the beauty of Kerala's backwaters, village life and unforgettable adventures.",
    primaryCtaLabel: 'Explore Tour Packages',
    secondaryCtaLabel: 'Book Your Experience',
    image: '/assets/aistudio/cymatics-in-IgPRUfFP6sU-unsplash.jpg_59247ed5.jpeg',
    imageAlt:
      'Aerial view of a traditional wooden country canoe gliding through parallel green mangrove and coconut canals on Munroe Island',
  },

  contact: {
    whatsappNumber: '918137823953',
    phoneDisplay: '+91 81378 23953',
    phoneHref: 'tel:+918137823953',
    email: 'Meadowsofmundro@gmail.com',
    address:
      'Near Kalluvila Temple Road, Munroturuttu Railway Station, Munroe Island, Kollam, Kerala 691601, India',
    googleMapsUrl: 'https://maps.app.goo.gl/ewNR6wQBqcFkyTEV6',
    googleMapsEmbedQuery: 'Meadows Of Mundro, Munroe Island, Kollam, Kerala',
    instagramUrl: 'https://www.instagram.com/the_boatman_stories?knvt=eGRwdDBmOHZzMG1j',
    instagramHandle: '@the_boatman_stories',
    facebookUrl: 'https://www.facebook.com/share/1CdQb8pKEN/?mibextid=wwXIfr',
    facebookPageName: 'Meadows of Mundro',
    defaultWhatsappMessage:
      'Hello Meadows of Mundro! I explored your digital brochure and would like to check tour availability, departure timings, and package details.',
  },

  about: {
    eyebrow: 'About Munroe Island',
    title: 'Eight tranquil islets shaped by Ashtamudi Lake and the Kallada River',
    leadParagraph:
      'Tucked quietly in Kollam district, Munroe Island (Mundrothuruthu) is a living mosaic of narrow shaded canals, tidal mangrove archways, and timeless Kerala riverside homesteads.',
    secondaryParagraph:
      'Unlike crowded motorboat corridors, our silent hand-paddled country canoes let you glide at the unhurried pace of island life—listening to kingfishers, meeting local coir artisans, and witnessing golden light across Ashtamudi Lake.',
    highlights: [
      {
        number: '01',
        title: 'Backwater Canals',
        description:
          'Intimate narrow waterways arched over by coconut fronds where only traditional wooden country canoes can pass.',
      },
      {
        number: '02',
        title: 'Mangrove Ecosystems',
        description:
          'Dense coastal mangrove forests sheltering estuarine crabs, mudskippers, and vibrant migratory kingfishers.',
      },
      {
        number: '03',
        title: 'Traditional Fishing',
        description:
          'Observe cast-net fishers, prawn farming enclosures, and dawn country boat harvests along tidal channels.',
      },
      {
        number: '04',
        title: 'Village Culture',
        description:
          'Walk shaded island lanes to see hand-spun coconut coir rope making, spice gardens, and heritage homesteads.',
      },
      {
        number: '05',
        title: 'Coconut Plantations',
        description:
          'Emerald groves of tall Kerala palms framing every turn, offering fresh tender coconut refreshments along the banks.',
      },
      {
        number: '06',
        title: 'Scenic Boat Journeys',
        description:
          'Guided sunrise and sunset voyages linking quiet inner creeks with the expansive confluence of Ashtamudi Lake.',
      },
    ],
  },

  packages: [
    {
      id: 'short-canoe-ride',
      name: 'Short Backwater Canoe Ride',
      duration: '2 Hours',
      departureWindow: '6:30 AM or 4:00 PM',
      description:
        'An intimate morning or late-afternoon glide through Munroe Island’s narrowest palm-fringed canals and tranquil residential waterways.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG__3.jpg_a011b756.jpeg',
      imageAlt: 'Wooden country canoe prow entering a narrow palm-shaded Munroe Island canal toward a village footbridge',
      imagePosition: 'object-[50%_64%]',
    },
    {
      id: 'extended-backwater-experience',
      name: 'Extended Backwater Experience',
      duration: '3.5 Hours',
      departureWindow: '6:15 AM or 3:30 PM',
      description:
        'Venture deeper from quiet village creeks out to the wide confluence of the Kallada River and Ashtamudi Lake during golden light.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG_.jpg_49d7a078.jpeg',
      imageAlt: 'Wooden canoe prow gliding over calm backwaters toward lush mangrove islands under blue skies',
      imagePosition: 'object-[50%_62%]',
    },
    {
      id: 'mangrove-exploration',
      name: 'Mangrove Exploration',
      duration: '2.5 Hours',
      departureWindow: '7:00 AM or 3:45 PM',
      description:
        'Paddle beneath natural green mangrove tunnels where tangled prop roots mirror in calm emerald water and coastal birdlife thrives.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG__2.jpg_54eea4d1.jpeg',
      imageAlt: 'Backlit local oarsman poling travelers in a wooden canoe beneath a vaulted mangrove canopy tunnel',
      imagePosition: 'object-[50%_58%]',
    },
    {
      id: 'village-life-experience',
      name: 'Village Life Experience',
      duration: '3 Hours',
      departureWindow: '8:30 AM or 2:30 PM',
      description:
        'Combine a scenic canal ride with guided shore visits to meet coir rope weavers, traditional toddy tappers, and spice-garden families.',
      image: '/assets/aistudio/jishnu-narayan-5onAMRHTfE4-unsplash.jpg_0dbf1bac.jpeg',
      imageAlt: 'Iconic low arched stone bridge of Munroe Island mirrored in tranquil backwater channels',
      imagePosition: 'object-center',
    },
    {
      id: 'full-day-munroe-experience',
      name: 'Full-Day Munroe Island Experience',
      duration: '6–7 Hours',
      departureWindow: '6:30 AM – 1:30 PM (or till Sunset)',
      description:
        'The complete Munroe Island immersion—sunrise canals, mangrove arches, village craft visits, authentic Kerala lunch, and sunset lake views.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG__4.jpg_edb2622d.jpeg',
      imageAlt: 'Golden sunset sun glowing between wooden country canoes over calm Ashtamudi Lake waters',
      imagePosition: 'object-[50%_56%]',
    },
  ],

  galleryCategories: [
    'Backwater Canoe Tours',
    'Mangrove Forests',
    'Village Life',
    'Sunset Views',
    'Traditional Kerala Culture',
    'Local Experiences',
  ],

  gallery: [
    {
      id: 'gal-aerial-canals',
      title: 'Emerald Arteries of Munroe Island',
      category: 'Backwater Canoe Tours',
      location: 'Inner Backwater Canals',
      caption: 'Seen from above, a lone wooden country canoe threads through parallel mangrove-lined waterways and coconut groves.',
      image: '/assets/aistudio/cymatics-in-IgPRUfFP6sU-unsplash.jpg_59247ed5.jpeg',
      imagePosition: 'object-center',
      featured: true,
    },
    {
      id: 'gal-golden-mangrove-cruise',
      title: 'Morning Sun Through the Canopy',
      category: 'Backwater Canoe Tours',
      location: 'Kallada Tidal Creek',
      caption: 'Golden daylight breaks through towering mangrove branches while a local oarsman guides guests along calm shallows.',
      image: '/assets/aistudio/nandhu-kumar-jZg4bMR2LXQ-unsplash.jpg_7572d7e3.jpeg',
      imagePosition: 'object-[50%_62%]',
    },
    {
      id: 'gal-mangrove-tunnel-sail',
      title: 'Silence Under the Mangrove Arch',
      category: 'Mangrove Forests',
      location: 'North-West Mangrove Tunnel',
      caption: 'Gliding silently beneath natural arches of tangled mangrove roots where kingfishers and estuarine life thrive.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG__2.jpg_54eea4d1.jpeg',
      imagePosition: 'object-[50%_58%]',
    },
    {
      id: 'gal-kayak-mangrove-roots',
      title: 'Kayaking Past Coastal Root Arches',
      category: 'Local Experiences',
      location: 'Mangrove Lagoon Outlet',
      caption: 'Framed by hanging prop roots, calm open backwaters invite relaxed solo paddling and close-up nature views.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG__1.jpg_aacf4dc5.jpeg',
      imagePosition: 'object-[50%_48%]',
    },
    {
      id: 'gal-narrow-palm-canal',
      title: 'Into Shaded Village Waterways',
      category: 'Backwater Canoe Tours',
      location: 'Pattamthuruthu Canal',
      caption: 'Traditional wooden canoes slip beneath leaning coconut palms toward low island footbridges untouched by motor traffic.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG__3.jpg_a011b756.jpeg',
      imagePosition: 'object-[50%_64%]',
    },
    {
      id: 'gal-monochrome-stone-bridge',
      title: 'Reflections at the Island Stone Bridge',
      category: 'Village Life',
      location: 'Munroe Canal Footbridge',
      caption: 'Still water mirrors one of Munroe Island’s low stone-and-concrete canal bridges linking neighboring homesteads.',
      image: '/assets/aistudio/jishnu-narayan-5onAMRHTfE4-unsplash.jpg_0dbf1bac.jpeg',
      imagePosition: 'object-center',
    },
    {
      id: 'gal-karimeen-masala-fry',
      title: 'Masala Pearl Spot on Banana Leaf',
      category: 'Traditional Kerala Culture',
      location: 'Island Homestay Kitchen',
      caption: 'Freshly caught backwater Karimeen marinated in Kerala spices, pan-seared with curry leaves, shallots, and crisp onion rings.',
      image: '/assets/aistudio/Screenshot_20260922_211259.jpg_6ef96935.jpeg',
      imagePosition: 'object-center',
    },
    {
      id: 'gal-kerala-fish-platter',
      title: 'Backwater Catch, Banana-Leaf Style',
      category: 'Traditional Kerala Culture',
      location: 'Traditional Lunch Stop',
      caption: 'Crispy spiced coastal fish served straight onto vibrant green plantain leaves with fresh lime wedges after morning canoe trails.',
      image: '/assets/aistudio/Screenshot_20260922_211319.jpg_6f7fd5a3.jpeg',
      imagePosition: 'object-center',
    },
    {
      id: 'gal-open-estuary-prow',
      title: 'Gliding Toward Mangrove Islets',
      category: 'Village Life',
      location: 'Kallada River Confluence',
      caption: 'Looking across the bow of a handcrafted vallam as calm blue-green waters open toward clustered mangrove islets.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG_.jpg_49d7a078.jpeg',
      imagePosition: 'object-[50%_62%]',
    },
    {
      id: 'gal-ashtamudi-sunset-canoes',
      title: 'Golden Dusk Over Ashtamudi Lake',
      category: 'Sunset Views',
      location: 'Ashtamudi Sunset Point',
      caption: 'Two resting wooden canoes frame the warm evening sun dipping gently behind tree-lined shores across the estuary.',
      image: '/assets/aistudio/Just_me___the_backwaters___JPG__4.jpg_edb2622d.jpeg',
      imagePosition: 'object-[50%_56%]',
    },
  ],

  mapLandmarks: [
    {
      id: 'meadows-hub',
      name: 'Meadows Of Mundro (Start Hub)',
      subtitle: 'Kalluvila Temple Rd · 8.9936°N, 76.6156°E',
      description:
        'Your arrival & canoe boarding point near Kalluvila Temple Road, minutes from Munroturuttu Railway Station.',
      xPercent: 72,
      yPercent: 54,
    },
    {
      id: 'canals',
      name: 'Palm-Shaded Canals & Stone Bridge',
      subtitle: 'Inner Munroe Waterways',
      description:
        'Narrow coconut-arched canals and low island footbridges accessible exclusively by traditional country canoe.',
      xPercent: 50,
      yPercent: 44,
    },
    {
      id: 'mangroves',
      name: 'Mangrove Forest Tunnels',
      subtitle: 'North-West Tidal Creeks',
      description:
        'Dense coastal mangrove arches sheltering kingfishers, mudskippers, and calm estuarine waters.',
      xPercent: 25,
      yPercent: 30,
    },
    {
      id: 'ashtamudi',
      name: 'Ashtamudi Lake Sunset Point',
      subtitle: 'Southern Estuary Confluence',
      description:
        'Expansive meeting point of the Kallada River and Ashtamudi Lake framed by golden dusk skies.',
      xPercent: 31,
      yPercent: 76,
    },
  ],
};
