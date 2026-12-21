import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Meadows of Mundro on WhatsApp"
      className="fixed bottom-4 right-3.5 sm:bottom-6 sm:right-6 z-40 h-11 sm:h-12 px-3.5 sm:px-5 rounded-full bg-[#0E4D3B] hover:bg-[#09382B] text-white shadow-lg border border-white/25 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E]"
    >
      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#E6C987] shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
};
