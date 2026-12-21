import React from 'react';
import { brochureConfig } from '../config/brochureConfig';
import { ResilientImage } from './ResilientImage';

export const AboutMunroeSection: React.FC = () => {
  const { about } = brochureConfig;

  return (
    <section className="pt-7 pb-10 sm:pt-14 sm:pb-16 bg-[#EFF5F0] text-[#11241E] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-stretch pb-10 sm:pb-14 border-b border-[#C9DACD]">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#115E59] mb-2">
                {about.eyebrow}
              </p>
              <h1
                className="font-calligraphy text-[2.25rem] sm:text-5xl lg:text-[3.5rem] text-[#11241E] leading-[1.15] mb-4 sm:mb-5"
                style={{ textWrap: 'balance' }}
              >
                {about.title}
              </h1>
              <p className="text-sm sm:text-lg text-[#293E36] leading-relaxed mb-3.5 sm:mb-4">
                {about.leadParagraph}
              </p>
              <p className="text-sm sm:text-base text-[#556961] leading-relaxed">
                {about.secondaryParagraph}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-[#C9DACD]">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E4D3B] tabular-nums">
                  25 km
                </p>
                <p className="text-xs sm:text-sm text-[#556961] mt-1">
                  From Kollam town via rail or road
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#9B7228] tabular-nums">
                  Oct – May
                </p>
                <p className="text-xs sm:text-sm text-[#556961] mt-1">
                  Peak calm backwater season &amp; migratory birds
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[240px] sm:min-h-[320px] aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden border border-[#C2D5C6]">
              <ResilientImage
                src="/assets/aistudio/nandhu-kumar-jZg4bMR2LXQ-unsplash.jpg_7572d7e3.jpeg"
                alt="Golden morning sunlight filtering through mangrove trees as a local boatman poles a wooden canoe in Munroe Island"
                sizes="(max-width: 1024px) 96vw, 50vw"
                className="w-full h-full object-cover object-[50%_62%]"
              />
            </div>
          </div>
        </div>

        {/* Six Defining Island Pillars */}
        <div className="pt-9 sm:pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7 sm:gap-y-10">
          {about.highlights.map((item) => (
            <div key={item.number} className="pt-5 border-t border-[#C2D5C6]">
              <p className="text-xs font-semibold text-[#9B7228] tabular-nums mb-2">
                {item.number}.
              </p>
              <h2 className="font-editorial text-2xl font-semibold text-[#11241E] mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-[#556961] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
