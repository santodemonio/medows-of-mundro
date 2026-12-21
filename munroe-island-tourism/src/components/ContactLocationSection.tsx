import React, { useState } from 'react';
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  ExternalLink,
  QrCode,
  Compass,
} from 'lucide-react';
import { brochureConfig, MapLandmark } from '../config/brochureConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ContactLocationSectionProps {
  onOpenShareModal: () => void;
}

export const ContactLocationSection: React.FC<ContactLocationSectionProps> = ({
  onOpenShareModal,
}) => {
  const { contact, mapLandmarks, business } = brochureConfig;
  const [mapMode, setMapMode] = useState<'google' | 'island'>('google');
  const [selectedLandmark, setSelectedLandmark] = useState<MapLandmark>(mapLandmarks[0]);

  const googleEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    contact.googleMapsEmbedQuery
  )}&ll=8.9936431,76.615634&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="pt-7 pb-10 sm:pt-14 sm:pb-16 bg-[#EFF5F0] text-[#11241E] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-8 sm:pb-10 border-b border-[#C9DACD]">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#115E59] mb-2">
              Contact &amp; Location
            </p>
            <h1
              className="font-calligraphy text-[2.25rem] sm:text-5xl lg:text-[3.5rem] text-[#11241E] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Plan Your Munroe Island Visit
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#556961] max-w-md leading-relaxed">
            Reach out directly on WhatsApp for sunrise canoe slots, group availability, and directions to Meadows Of Mundro near Munroturuttu Railway Station.
          </p>
        </div>

        {/* Contact Details & Social Card */}
        <div className="mt-7 sm:mt-10 bg-[#F8FBF8] border border-[#C9DACD] rounded-2xl p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left: Brand, Address & Primary WhatsApp Booking */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h2 className="font-calligraphy text-3xl text-[#11241E] mb-2">
                  {business.name}
                </h2>
                <p className="text-sm text-[#4A6158] leading-relaxed">{contact.address}</p>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#0E4D3B] hover:bg-[#09382B] text-white text-sm sm:text-base font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E]"
              >
                <MessageCircle className="w-5 h-5 shrink-0 text-[#E6C987]" aria-hidden="true" />
                <span>Chat on WhatsApp for Availability</span>
              </a>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram (${contact.instagramHandle})`}
                  className="min-h-[44px] px-3.5 rounded-xl bg-[#EFF5F0] hover:bg-[#E2EDE4] border border-[#C2D5C6] text-[#11241E] text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#9B7228]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>

                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Facebook (${contact.facebookPageName})`}
                  className="min-h-[44px] px-3.5 rounded-xl bg-[#EFF5F0] hover:bg-[#E2EDE4] border border-[#C2D5C6] text-[#11241E] text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#9B7228]" aria-hidden="true" />
                  <span>Facebook</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenShareModal}
                  className="min-h-[44px] px-3.5 rounded-xl border border-[#0E4D3B]/35 hover:bg-[#0E4D3B]/5 text-[#0E4D3B] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <QrCode className="w-4 h-4" aria-hidden="true" />
                  <span>QR &amp; Share</span>
                </button>
              </div>
            </div>

            {/* Right: Direct Phone, Email & Location Links */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#D5E3D8] lg:pl-8">
              <a
                href={contact.phoneHref}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EFF5F0] border border-[#CFE0D3] hover:border-[#0E4D3B]/45 text-sm text-[#11241E] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#9B7228] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#556961]">Phone &amp; WhatsApp</p>
                  <p className="font-semibold tabular-nums mt-0.5">{contact.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EFF5F0] border border-[#CFE0D3] hover:border-[#0E4D3B]/45 text-sm text-[#11241E] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#9B7228] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-[#556961]">Email</p>
                  <p className="font-semibold break-all mt-0.5">{contact.email}</p>
                </div>
              </a>

              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 flex items-start justify-between gap-3.5 p-4 rounded-xl bg-[#EFF5F0] border border-[#CFE0D3] hover:border-[#0E4D3B]/45 text-sm text-[#11241E] transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#9B7228] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#556961]">Location Pin</p>
                    <p className="font-semibold mt-0.5">
                      Meadows Of Mundro · Near Kalluvila Temple Road, Munroturuttu
                    </p>
                  </div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#0E4D3B] mt-0.5">
                  <span>Open Map</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Last Section of Contact Page: Google Maps & Backwater Route Map */}
        <div className="mt-6 sm:mt-8 bg-[#F8FBF8] border border-[#C9DACD] rounded-2xl overflow-hidden flex flex-col">
          <div className="px-4 sm:px-6 py-3.5 border-b border-[#D5E3D8] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#E5EFE7] rounded-xl">
              <button
                type="button"
                onClick={() => setMapMode('google')}
                className={`min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  mapMode === 'google'
                    ? 'bg-white text-[#11241E] font-semibold shadow-xs'
                    : 'text-[#556961] hover:text-[#11241E]'
                }`}
              >
                Google Maps
              </button>
              <button
                type="button"
                onClick={() => setMapMode('island')}
                className={`min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  mapMode === 'island'
                    ? 'bg-white text-[#11241E] font-semibold shadow-xs'
                    : 'text-[#556961] hover:text-[#11241E]'
                }`}
              >
                Backwater Route Map
              </button>
            </div>

            <a
              href={contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#0E4D3B] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Get Directions to Meadows Of Mundro</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {mapMode === 'google' ? (
            <div className="flex-1 min-h-[340px] sm:min-h-[420px] bg-[#E5EFE7]">
              <iframe
                title="Meadows Of Mundro Google Maps Location"
                src={googleEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative flex-1 flex flex-col justify-between bg-[#EFF5F0] p-3.5 sm:p-5">
              <div className="relative h-[280px] sm:h-[360px] rounded-xl overflow-hidden border border-[#C9DACD] bg-[#CFE5DC]">
                <svg
                  viewBox="0 0 800 440"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  role="img"
                  aria-label="Backwater canoe route map starting at Meadows Of Mundro near Kalluvila Temple Road and Munroturuttu Railway Station toward the palm canals, mangrove tunnels, and Ashtamudi Lake"
                >
                  {/* Backwater Estuary & Canals Base */}
                  <rect width="800" height="440" fill="#CFE5DC" />

                  {/* Southern Ashtamudi Confluence Water */}
                  <path
                    d="M0 300 Q190 265 370 340 T800 375 L800 440 L0 440 Z"
                    fill="#BBD9CE"
                  />

                  {/* Northern Kallada River Channel */}
                  <path
                    d="M-20 72 C150 98, 270 52, 430 108 C590 156, 700 84, 820 112"
                    stroke="#B3D5C9"
                    strokeWidth="36"
                    fill="none"
                    strokeLinecap="round"
                  />

                  {/* North-West Mangrove Islets */}
                  <path
                    d="M95 118 Q230 92 335 142 Q370 202 275 245 Q135 256 80 192 Z"
                    fill="#E3EFE5"
                    stroke="#96BCA8"
                    strokeWidth="1.5"
                  />

                  {/* Central Palm & Footbridge Island */}
                  <path
                    d="M360 128 Q480 110 560 172 Q585 248 475 278 Q365 268 345 192 Z"
                    fill="#EAF4EB"
                    stroke="#96BCA8"
                    strokeWidth="1.5"
                  />

                  {/* Eastern Kalluvila & Munroturuttu Station Bank (Meadows Of Mundro Start Hub) */}
                  <path
                    d="M545 145 Q675 128 775 178 L790 315 Q665 335 555 292 Q520 225 545 145 Z"
                    fill="#F2F8F3"
                    stroke="#8EB7A1"
                    strokeWidth="1.75"
                  />

                  {/* Munroturuttu Railway Line & Station Cue (East Bank) */}
                  <path
                    d="M688 30 C705 135, 718 245, 738 410"
                    stroke="#6B8379"
                    strokeWidth="2.5"
                    strokeDasharray="8 6"
                    fill="none"
                  />
                  <line
                    x1="576"
                    y1="238"
                    x2="704"
                    y2="220"
                    stroke="#B48A3E"
                    strokeWidth="2.5"
                    strokeOpacity="0.7"
                  />
                  <circle cx="707" cy="218" r="5" fill="#11241E" />
                  <text
                    x="716"
                    y="207"
                    fill="#394D45"
                    fontSize="10"
                    fontFamily="sans-serif"
                    fontWeight="600"
                  >
                    Munroturuttu Stn
                  </text>
                  <text
                    x="604"
                    y="206"
                    fill="#8A6522"
                    fontSize="9.5"
                    fontFamily="sans-serif"
                    fontWeight="600"
                  >
                    Kalluvila Temple Rd
                  </text>

                  {/* Guided Backwater Canoe Route Tracing from Meadows Of Mundro (72%,54% = 576,238) */}
                  {/* Hub -> Palm Canals (50%,44% = 400,194) -> Mangroves (25%,30% = 200,132) */}
                  <path
                    d="M576 238 C515 245, 455 215, 400 194 C330 168, 270 155, 200 132"
                    stroke="#0E4D3B"
                    strokeOpacity="0.58"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray="7 6"
                    strokeLinecap="round"
                  />
                  {/* Palm Canals -> Ashtamudi Sunset Point (31%,76% = 248,334) */}
                  <path
                    d="M400 194 C360 250, 315 305, 248 334 C345 348, 495 310, 576 238"
                    stroke="#0E4D3B"
                    strokeOpacity="0.42"
                    strokeWidth="5"
                    fill="none"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />

                  {/* Compass Rose */}
                  <g transform="translate(62, 54)" opacity="0.88">
                    <circle r="21" fill="#F2F8F3" fillOpacity="0.85" stroke="#64887B" strokeWidth="1" />
                    <path d="M0 -15 L3.5 0 L0 15 L-3.5 0 Z" fill="#0E4D3B" />
                    <text
                      x="0"
                      y="-25"
                      textAnchor="middle"
                      fill="#0E4D3B"
                      fontSize="10"
                      fontFamily="sans-serif"
                      fontWeight="700"
                    >
                      N
                    </text>
                  </g>

                  <text
                    x="465"
                    y="404"
                    fill="#115E59"
                    fontSize="13"
                    fontFamily="sans-serif"
                    letterSpacing="2"
                    fontWeight="600"
                  >
                    ASHTAMUDI LAKE
                  </text>
                  <text
                    x="125"
                    y="62"
                    fill="#115E59"
                    fontSize="12"
                    fontFamily="sans-serif"
                    letterSpacing="1.5"
                    fontWeight="600"
                  >
                    KALLADA RIVER
                  </text>
                </svg>

                {mapLandmarks.map((landmark, idx) => {
                  const isSelected = selectedLandmark.id === landmark.id;
                  const isHub = idx === 0;
                  return (
                    <button
                      key={landmark.id}
                      type="button"
                      onClick={() => setSelectedLandmark(landmark)}
                      style={{
                        left: `${landmark.xPercent}%`,
                        top: `${landmark.yPercent}%`,
                      }}
                      aria-label={`Select ${landmark.name}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-0 px-2.5 py-1 rounded-full sm:rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-[#B48A3E] ${
                        isSelected
                          ? 'bg-[#0E4D3B] text-white scale-105 shadow-md z-10'
                          : isHub
                          ? 'bg-[#B48A3E] text-white border border-white/60 shadow-sm hover:scale-105'
                          : 'bg-white/95 text-[#11241E] border border-[#96BCA8] hover:border-[#0E4D3B]'
                      }`}
                    >
                      <MapPin className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline whitespace-nowrap">
                        {landmark.name.split(' (')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 sm:mt-4 p-3.5 sm:p-4 rounded-xl bg-[#F8FBF8] border border-[#C9DACD] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#115E59]">
                    {selectedLandmark.subtitle}
                  </p>
                  <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#11241E]">
                    {selectedLandmark.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#556961] mt-0.5">
                    {selectedLandmark.description}
                  </p>
                </div>
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-center shrink-0 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#0E4D3B] hover:bg-[#09382B] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-[#E6C987]" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
