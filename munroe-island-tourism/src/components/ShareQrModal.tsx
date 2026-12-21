import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Copy, Check, Share2, Download } from 'lucide-react';
import { brochureConfig } from '../config/brochureConfig';
import { BrandLogo } from './BrandLogo';

interface ShareQrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareQrModal: React.FC<ShareQrModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.origin + window.location.pathname
      : 'https://meadows-of-mundro.example';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: brochureConfig.business.name,
          text: `Explore ${brochureConfig.business.name} – Backwater canoe tours & packages in Munroe Island, Kollam, Kerala.`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopy();
  };

  const handleDownloadQr = () => {
    const svgEl = qrWrapperRef.current?.querySelector('svg');
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgEl);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'meadows-of-mundro-qr.svg';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11241E]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#F8FBF8] border border-[#C9DACD] rounded-2xl max-w-md w-full p-6 shadow-2xl text-[#11241E]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <BrandLogo className="w-14 h-18" />
            <div>
              <p className="text-xs font-semibold text-[#115E59] mb-0.5">Digital Brochure Link</p>
              <h3 id="share-modal-title" className="font-calligraphy text-3xl leading-tight">
                Share &amp; Scan QR Code
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#556961] hover:bg-[#E5EFE7] hover:text-[#11241E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* High-Contrast Scannable QR Code */}
        <div
          ref={qrWrapperRef}
          className="bg-[#EFF5F0] border border-[#C9DACD] rounded-xl p-6 flex flex-col items-center justify-center text-center mb-5"
        >
          <QRCodeSVG
            value={shareUrl}
            size={184}
            bgColor="#EFF5F0"
            fgColor="#11241E"
            level="M"
            includeMargin={false}
          />
          <p className="mt-3 text-xs text-[#556961] break-all max-w-xs">{shareUrl}</p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#B8CCB9] hover:bg-[#E5EFE7] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#0E4D3B]" aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0E4D3B] hover:bg-[#09382B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Share2 className="w-4 h-4 text-[#E6C987]" aria-hidden="true" />
            <span>Share Brochure</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownloadQr}
          className="mt-2.5 w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0E4D3B] hover:bg-[#E5EFE7] inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Download Printable QR (SVG)</span>
        </button>
      </div>
    </div>
  );
};
