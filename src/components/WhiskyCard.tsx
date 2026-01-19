'use client';

import { Whisky } from '@/types/whisky';
import { extractWhiskyBaseId } from '@/lib/sheets';
import { useState } from 'react';

interface WhiskyCardProps {
  whisky: Whisky;
  onSelect?: (whisky: Whisky) => void;
}

export default function WhiskyCard({ whisky, onSelect }: WhiskyCardProps) {
  const [imageError, setImageError] = useState(false);
  const whiskyBaseId = extractWhiskyBaseId(whisky.web);

  const getPeatLevelColor = (peatLevel: string) => {
    switch (peatLevel) {
      case 'Heavily Peated':
        return 'bg-amber-900 text-amber-100';
      case 'Peated':
        return 'bg-amber-700 text-amber-100';
      case 'Lightly Peated':
        return 'bg-amber-500 text-amber-950';
      case 'Non Peated':
        return 'bg-stone-300 text-stone-800';
      default:
        return 'bg-stone-200 text-stone-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Opened':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1"></span>
            Available
          </span>
        );
      case 'New':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
            Sealed
          </span>
        );
      case 'Sold':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-stone-200 text-stone-500">
            Sold
          </span>
        );
      default:
        return null;
    }
  };

  const formatPrice = (price: number | null) => {
    if (price === null || price === 0) return null;
    return `$${price.toLocaleString()}`;
  };

  const getWhiskyBaseImageUrl = () => {
    if (whisky.image) return whisky.image;
    if (whiskyBaseId) {
      return `https://static.whiskybase.com/storage/whiskies/${whiskyBaseId}/default-big.png`;
    }
    return null;
  };

  const imageUrl = getWhiskyBaseImageUrl();

  return (
    <div
      className="group relative bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-stone-200 hover:border-whisky-400 cursor-pointer"
      onClick={() => onSelect?.(whisky)}
    >
      {/* Image Section */}
      <div className="relative h-48 bg-gradient-to-br from-stone-100 to-stone-200 overflow-hidden">
        {imageUrl && !imageError ? (
          <img
            src={imageUrl}
            alt={whisky.productName}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center text-stone-400">
              <svg
                className="w-16 h-16 mx-auto mb-2 opacity-50"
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
              <span className="text-sm">{whisky.maker}</span>
            </div>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-2 right-2">{getStatusBadge(whisky.status)}</div>

        {/* Rating Badge */}
        {whisky.rating && (
          <div className="absolute top-2 left-2 bg-whisky-600 text-white px-2 py-1 rounded-full text-sm font-bold shadow-lg">
            {whisky.rating}/10
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Maker */}
        <p className="text-xs uppercase tracking-wider text-whisky-600 font-semibold mb-1">
          {whisky.maker}
        </p>

        {/* Product Name */}
        <h3 className="font-serif text-lg font-semibold text-stone-900 leading-tight mb-2 line-clamp-2 min-h-[3.5rem]">
          {whisky.productName}
        </h3>

        {/* Location */}
        <p className="text-sm text-stone-500 mb-3 flex items-center">
          <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

        {/* Attributes Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
          {whisky.age && (
            <div className="flex items-center">
              <span className="text-stone-400 mr-1">Age:</span>
              <span className="font-medium text-stone-700">
                {whisky.age === 'NAS' ? 'NAS' : `${whisky.age} yr`}
              </span>
            </div>
          )}
          {whisky.abv && (
            <div className="flex items-center">
              <span className="text-stone-400 mr-1">ABV:</span>
              <span className="font-medium text-stone-700">{whisky.abv}%</span>
            </div>
          )}
        </div>

        {/* Cask Type */}
        {whisky.cask && (
          <p className="text-xs text-stone-500 mb-2 truncate" title={whisky.cask}>
            <span className="text-stone-400">Cask:</span> {whisky.cask}
          </p>
        )}

        {/* Tags Row */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {whisky.peatLevel && (
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPeatLevelColor(
                whisky.peatLevel
              )}`}
            >
              {whisky.peatLevel}
            </span>
          )}
          {whisky.vintage && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-oak-200 text-oak-800">
              {whisky.vintage}
            </span>
          )}
        </div>

        {/* Price Section */}
        <div className="pt-3 border-t border-stone-100 flex justify-between items-end">
          <div>
            {formatPrice(whisky.value) && (
              <p className="text-lg font-bold text-whisky-700">{formatPrice(whisky.value)}</p>
            )}
            {whisky.marketShot && (
              <p className="text-xs text-stone-500">
                ${whisky.marketShot}/pour
              </p>
            )}
          </div>

          {/* WhiskyBase Link */}
          {whisky.web && (
            <a
              href={whisky.web}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs text-whisky-600 hover:text-whisky-800 flex items-center gap-1"
            >
              <span>Details</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
