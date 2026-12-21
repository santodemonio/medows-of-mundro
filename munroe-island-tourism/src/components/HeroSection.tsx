import React from 'react';
import { Compass } from 'lucide-react';
import { brochureConfig } from '../config/brochureConfig';
import { ResilientImage } from './ResilientImage';
import { BrandLogo } from './BrandLogo';

const HERO_HIGHLIGHTS = [
  {
    label: 'Archipelago',
    value: '8 Interconnected Islets',
  },
  {
    label: 'Craft & Pace',
    value: 'Silent Wooden Canoes',
  },
  {
    label: 'Ecosystem',
    value: 'Mangroves & Birdlife',
  },
  {
    label: 'Departures',
    value: 'Sunrise & Golden Sunset',
  },
];

export const HeroSection: React.FC = () => {
  const { hero, business } = brochureConfig;

  return (
    <section className="relative bg-[#EFF5F0] text-[#11241E]">
      {/* Editorial Book Cover Spread */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-5 pb-7 sm:pt-10 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          {/* Cover Photography (Top on Smartphone, Right Focal Frame on Desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative h-full min-h-[240px] sm:min-h-[380px] lg:min-h-[480px] aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden border border-[#C2D5C6] bg-[#D8E5DB]">
              <ResilientImage
                src={hero.image}
                alt={hero.imageAlt}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                sizes="(max-width: 1024px) 96vw, 58vw"
                className="w-full h-full object-cover object-center"
              />

              {/* Subtle bottom-edge photographic caption scrim only */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#091C15]/65 via-[#091C15]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4 text-xs text-white/95">
                <span className="font-medium tracking-wide truncate">
                  Munroe Island Backwater Canals
                </span>
              </div>
            </div>
          </div>

          {/* Left Masthead & Cover Typography */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between py-1 sm:py-4">
            <div className="my-auto">
              {/* 3D Sculpted Brand Crest & Editorial Location Header */}
              <div className="flex items-center gap-4 sm:gap-5 mb-5 sm:mb-6">
                <BrandLogo
                  interactive3D
                  className="w-30 h-42 sm:w-36 sm:h-50"
                />
                <div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#115E59] mb-2.5">
                    <Compass className="w-4 h-4 text-[#9B7228] shrink-0" aria-hidden="true" />
                    <span>{business.locationLabel}</span>
                  </div>
                  <div aria-hidden="true" className="w-14 h-[1.5px] bg-[#B48A3E]" />
                </div>
              </div>

              <h1
                className="font-calligraphy text-[#11241E] leading-[1.12] mb-4 sm:mb-5"
                style={{
                  fontSize: 'clamp(2.4rem, 4vw, 3.95rem)',
                  textWrap: 'balance',
                }}
              >
                {hero.heading}
              </h1>

              <p className="text-sm sm:text-base lg:text-[1.0625rem] text-[#4B5F57] leading-relaxed max-w-lg">
                {hero.subtitle}
              </p>
            </div>

            {/* Quiet Curatorial Signature at Bottom of Left Column */}
            <div className="pt-6 mt-6 sm:pt-8 sm:mt-8 border-t border-[#C9DACD] text-xs text-[#556961]">
              <span>{business.establishedNote}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Soft-Sage Fact Index Strip */}
      <div className="bg-[#F7FAF7] border-t border-[#C9DACD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 lg:gap-0 lg:divide-x lg:divide-[#CFE0D3]">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`space-y-0.5 ${
                idx > 0 ? 'lg:pl-7' : ''
              } ${idx < HERO_HIGHLIGHTS.length - 1 ? 'lg:pr-7' : ''}`}
            >
              <p className="text-xs font-medium text-[#647870]">{item.label}</p>
              <p className="text-sm sm:text-base font-semibold text-[#11241E]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
