'use client';

import { FilterState, SortOption } from '@/types/whisky';
import { getLocationGroups, getCaskCategories } from '@/lib/filters';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  availableFilters: {
    makers: string[];
    locations: string[];
    peatLevels: string[];
    caskTypes: string[];
  };
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  availableFilters,
  isOpen,
  onClose,
}: FilterSidebarProps) {
  const locationGroups = getLocationGroups(availableFilters.locations);
  const caskCategories = getCaskCategories(availableFilters.caskTypes);

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const toggleArrayFilter = (
    key: 'makers' | 'locations' | 'peatLevels' | 'caskTypes' | 'status',
    value: string
  ) => {
    const current = filters[key];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateFilter(key, updated);
  };

  const clearAllFilters = () => {
    onFilterChange({
      search: '',
      makers: [],
      locations: [],
      peatLevels: [],
      caskTypes: [],
      status: [],
      minAge: null,
      maxAge: null,
      minAbv: null,
      maxAbv: null,
      minPrice: null,
      maxPrice: null,
      minRating: null,
      sortBy: 'maker',
      sortOrder: 'asc',
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.makers.length > 0 ||
    filters.locations.length > 0 ||
    filters.peatLevels.length > 0 ||
    filters.caskTypes.length > 0 ||
    filters.status.length > 0 ||
    filters.minAge !== null ||
    filters.maxAge !== null ||
    filters.minAbv !== null ||
    filters.maxAbv !== null ||
    filters.minPrice !== null ||
    filters.maxPrice !== null ||
    filters.minRating !== null;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-50 lg:z-auto
          w-80 h-screen lg:h-auto
          bg-white lg:bg-transparent
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
          border-r lg:border-r-0 border-stone-200
        `}
      >
        <div className="p-6 lg:p-0">
          {/* Mobile Close Button */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="text-lg font-semibold text-stone-900">Filters</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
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
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="w-full mb-4 px-4 py-2 text-sm text-whisky-600 hover:text-whisky-800 hover:bg-whisky-50 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Clear All Filters
            </button>
          )}

          {/* Sort Options */}
          <div className="mb-6 p-4 bg-stone-50 rounded-lg">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Sort By</h3>
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value as SortOption)}
              className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-whisky-500 focus:border-transparent"
            >
              <option value="maker">Distillery</option>
              <option value="productName">Name</option>
              <option value="age">Age</option>
              <option value="abv">ABV</option>
              <option value="value">Price</option>
              <option value="rating">Rating</option>
              <option value="peatLevel">Peat Level</option>
              <option value="location">Region</option>
            </select>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => updateFilter('sortOrder', 'asc')}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  filters.sortOrder === 'asc'
                    ? 'bg-whisky-600 text-white'
                    : 'bg-white border border-stone-300 text-stone-600 hover:bg-stone-50'
                }`}
              >
                Ascending
              </button>
              <button
                onClick={() => updateFilter('sortOrder', 'desc')}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  filters.sortOrder === 'desc'
                    ? 'bg-whisky-600 text-white'
                    : 'bg-white border border-stone-300 text-stone-600 hover:bg-stone-50'
                }`}
              >
                Descending
              </button>
            </div>
          </div>

          {/* Status Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Availability</h3>
            <div className="space-y-2">
              {['Opened', 'New', 'Sold'].map((status) => (
                <label key={status} className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.status.includes(status)}
                    onChange={() => toggleArrayFilter('status', status)}
                    className="w-4 h-4 rounded border-stone-300 text-whisky-600 focus:ring-whisky-500"
                  />
                  <span className="ml-3 text-sm text-stone-700 group-hover:text-stone-900">
                    {status === 'Opened' ? 'Available (Opened)' : status === 'New' ? 'Sealed' : 'Sold'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Peat Level Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Peat Level</h3>
            <div className="space-y-2">
              {['Non Peated', 'Lightly Peated', 'Peated', 'Heavily Peated'].map((level) => (
                <label key={level} className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.peatLevels.includes(level)}
                    onChange={() => toggleArrayFilter('peatLevels', level)}
                    className="w-4 h-4 rounded border-stone-300 text-whisky-600 focus:ring-whisky-500"
                  />
                  <span className="ml-3 text-sm text-stone-700 group-hover:text-stone-900">
                    {level}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Region Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Region</h3>
            <div className="space-y-3">
              {Object.entries(locationGroups).map(([country, regions]) => (
                regions.length > 0 && (
                  <div key={country}>
                    <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">
                      {country}
                    </p>
                    <div className="space-y-1 ml-2">
                      {regions.map((region) => (
                        <label key={region} className="flex items-center cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={filters.locations.includes(region)}
                            onChange={() => toggleArrayFilter('locations', region)}
                            className="w-4 h-4 rounded border-stone-300 text-whisky-600 focus:ring-whisky-500"
                          />
                          <span className="ml-2 text-sm text-stone-700 group-hover:text-stone-900 truncate">
                            {region.replace(`${country} - `, '').replace(country, country)}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>

          {/* Cask Type Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Cask Type</h3>
            <div className="flex flex-wrap gap-2">
              {caskCategories.map((cask) => (
                <button
                  key={cask}
                  onClick={() => toggleArrayFilter('caskTypes', cask)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    filters.caskTypes.includes(cask)
                      ? 'bg-whisky-600 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cask}
                </button>
              ))}
            </div>
          </div>

          {/* Age Range */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Age (Years)</h3>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                placeholder="Min"
                value={filters.minAge ?? ''}
                onChange={(e) =>
                  updateFilter('minAge', e.target.value ? parseInt(e.target.value) : null)
                }
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-whisky-500 focus:border-transparent"
              />
              <span className="text-stone-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxAge ?? ''}
                onChange={(e) =>
                  updateFilter('maxAge', e.target.value ? parseInt(e.target.value) : null)
                }
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-whisky-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* ABV Range */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">ABV (%)</h3>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                placeholder="Min"
                value={filters.minAbv ?? ''}
                onChange={(e) =>
                  updateFilter('minAbv', e.target.value ? parseFloat(e.target.value) : null)
                }
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-whisky-500 focus:border-transparent"
              />
              <span className="text-stone-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxAbv ?? ''}
                onChange={(e) =>
                  updateFilter('maxAbv', e.target.value ? parseFloat(e.target.value) : null)
                }
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-whisky-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Value ($)</h3>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice ?? ''}
                onChange={(e) =>
                  updateFilter('minPrice', e.target.value ? parseInt(e.target.value) : null)
                }
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-whisky-500 focus:border-transparent"
              />
              <span className="text-stone-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice ?? ''}
                onChange={(e) =>
                  updateFilter('maxPrice', e.target.value ? parseInt(e.target.value) : null)
                }
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-whisky-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">Minimum Rating</h3>
            <div className="flex gap-1">
              {[6, 7, 8, 9].map((rating) => (
                <button
                  key={rating}
                  onClick={() =>
                    updateFilter('minRating', filters.minRating === rating ? null : rating)
                  }
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    filters.minRating === rating
                      ? 'bg-whisky-600 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {rating}+
                </button>
              ))}
            </div>
          </div>

          {/* Maker Filter (Collapsible) */}
          <details className="mb-6">
            <summary className="text-sm font-semibold text-stone-900 mb-3 cursor-pointer hover:text-whisky-600">
              Distillery ({availableFilters.makers.length})
            </summary>
            <div className="mt-3 max-h-60 overflow-y-auto space-y-2 pl-1">
              {availableFilters.makers.map((maker) => (
                <label key={maker} className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.makers.includes(maker)}
                    onChange={() => toggleArrayFilter('makers', maker)}
                    className="w-4 h-4 rounded border-stone-300 text-whisky-600 focus:ring-whisky-500"
                  />
                  <span className="ml-3 text-sm text-stone-700 group-hover:text-stone-900">
                    {maker}
                  </span>
                </label>
              ))}
            </div>
          </details>
        </div>
      </aside>
    </>
  );
}
