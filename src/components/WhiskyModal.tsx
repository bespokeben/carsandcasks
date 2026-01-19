'use client';

import { Whisky } from '@/types/whisky';
import { extractWhiskyBaseId } from '@/lib/sheets';
import { useEffect, useState } from 'react';

interface WhiskyModalProps {
  whisky: Whisky | null;
  onClose: () => void;
}

export default function WhiskyModal({ whisky, onClose }: WhiskyModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (whisky) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [whisky]);

  if (!whisky) return null;

  const whiskyBaseId = extractWhiskyBaseId(whisky.web);

  const getWhiskyBaseImageUrl = () => {
    if (whisky.image) return whisky.image;
    if (whiskyBaseId) {
      return `https://static.whiskybase.com/storage/whiskies/${whiskyBaseId}/default-big.png`;
    }
    return null;
  };

  const imageUrl = getWhiskyBaseImageUrl();

  const formatPrice = (price: number | null) => {
    if (price === null || price === 0) return '-';
    return `$${price.toLocaleString()}`;
  };

  const getPeatLevelDescription = (level: string) => {
    switch (level) {
      case 'Heavily Peated':
        return 'Bold, smoky, and intensely peated with pronounced campfire and medicinal notes.';
      case 'Peated':
        return 'Noticeable smoke and peat character balanced with other flavors.';
      case 'Lightly Peated':
        return 'Subtle smoke that complements rather than dominates the palate.';
      case 'Non Peated':
        return 'Clean and unpeated, allowing malt and cask character to shine.';
      default:
        return '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-stone-600 hover:text-stone-900 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="grid md:grid-cols-2">
            {/* Image Section */}
            <div className="relative bg-gradient-to-br from-stone-100 to-stone-200 p-8 flex items-center justify-center min-h-[300px] md:min-h-[500px]">
              {imageUrl && !imageError ? (
                <img
                  src={imageUrl}
                  alt={whisky.productName}
                  className="max-w-full max-h-[400px] object-contain drop-shadow-lg"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="text-center text-stone-400">
                  <svg
                    className="w-32 h-32 mx-auto mb-4 opacity-30"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                  <span className="text-lg">{whisky.maker}</span>
                </div>
              )}

              {/* Rating Badge */}
              {whisky.rating && (
                <div className="absolute top-4 left-4 bg-whisky-600 text-white px-4 py-2 rounded-full text-xl font-bold shadow-lg">
                  {whisky.rating}<span className="text-sm font-normal">/10</span>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="p-8 overflow-y-auto max-h-[80vh]">
              {/* Header */}
              <div className="mb-6">
                <p className="text-sm uppercase tracking-widest text-whisky-600 font-semibold mb-2">
                  {whisky.maker}
                </p>
                <h2
                  id="modal-title"
                  className="font-serif text-2xl md:text-3xl font-bold text-stone-900 leading-tight mb-2"
                >
                  {whisky.productName}
                </h2>
                <p className="text-stone-500 flex items-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {whisky.location}
                </p>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-stone-50 rounded-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold text-stone-900">
                    {whisky.age || 'NAS'}
                  </p>
                  <p className="text-xs text-stone-500 uppercase tracking-wider">Years</p>
                </div>
                <div className="text-center border-x border-stone-200">
                  <p className="text-2xl font-bold text-stone-900">
                    {whisky.abv ? `${whisky.abv}%` : '-'}
                  </p>
                  <p className="text-xs text-stone-500 uppercase tracking-wider">ABV</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-whisky-600">
                    {formatPrice(whisky.value)}
                  </p>
                  <p className="text-xs text-stone-500 uppercase tracking-wider">Value</p>
                </div>
              </div>

              {/* Details Grid */}
              <div className="space-y-4 mb-6">
                {whisky.cask && (
                  <div>
                    <h4 className="text-sm font-semibold text-stone-900 mb-1">Cask Type</h4>
                    <p className="text-stone-600">{whisky.cask}</p>
                  </div>
                )}

                {whisky.peatLevel && (
                  <div>
                    <h4 className="text-sm font-semibold text-stone-900 mb-1">Peat Level</h4>
                    <p className="text-stone-600">{whisky.peatLevel}</p>
                    <p className="text-sm text-stone-500 mt-1">
                      {getPeatLevelDescription(whisky.peatLevel)}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {whisky.vintage && (
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900 mb-1">Vintage</h4>
                      <p className="text-stone-600">{whisky.vintage}</p>
                    </div>
                  )}
                  {whisky.release && (
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900 mb-1">Release</h4>
                      <p className="text-stone-600">{whisky.release}</p>
                    </div>
                  )}
                  {whisky.outrun && (
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900 mb-1">Bottles</h4>
                      <p className="text-stone-600">{whisky.outrun}</p>
                    </div>
                  )}
                  {whisky.size && (
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900 mb-1">Size</h4>
                      <p className="text-stone-600">{whisky.size}ml</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Tasting Notes */}
              {whisky.tastingNotes && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-stone-900 mb-2">Tasting Notes</h4>
                  <div className="p-4 bg-whisky-50 border-l-4 border-whisky-400 rounded-r-lg">
                    <p className="text-stone-700 text-sm leading-relaxed whitespace-pre-line">
                      {whisky.tastingNotes}
                    </p>
                  </div>
                </div>
              )}

              {/* Notes */}
              {whisky.notes && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-stone-900 mb-2">Notes</h4>
                  <p className="text-stone-600 text-sm">{whisky.notes}</p>
                </div>
              )}

              {/* Pricing */}
              <div className="border-t border-stone-200 pt-6">
                <h4 className="text-sm font-semibold text-stone-900 mb-3">Pricing</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-stone-50 rounded-lg text-center">
                    <p className="text-lg font-bold text-whisky-600">
                      {formatPrice(whisky.marketHalfShot)}
                    </p>
                    <p className="text-xs text-stone-500">Half Pour (15ml)</p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-lg text-center">
                    <p className="text-lg font-bold text-whisky-600">
                      {formatPrice(whisky.marketShot)}
                    </p>
                    <p className="text-xs text-stone-500">Full Pour (30ml)</p>
                  </div>
                </div>
              </div>

              {/* External Link */}
              {whisky.web && (
                <div className="mt-6">
                  <a
                    href={whisky.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-whisky-600 hover:bg-whisky-700 text-white rounded-lg transition-colors"
                  >
                    <span>View on WhiskyBase</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
