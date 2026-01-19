'use client';

import { useState, useMemo } from 'react';
import { Whisky, FilterState } from '@/types/whisky';
import { filterWhiskies, sortWhiskies, getDefaultFilters, deduplicateForMenu } from '@/lib/filters';
import { getUniqueValues } from '@/lib/sheets';
import WhiskyCard from './WhiskyCard';
import WhiskyModal from './WhiskyModal';
import FilterSidebar from './FilterSidebar';
import SearchHeader from './SearchHeader';

interface WhiskyMenuProps {
  whiskies: Whisky[];
}

export default function WhiskyMenu({ whiskies }: WhiskyMenuProps) {
  const [filters, setFilters] = useState<FilterState>(getDefaultFilters());
  const [selectedWhisky, setSelectedWhisky] = useState<Whisky | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDuplicates, setShowDuplicates] = useState(false);

  // Compute available filter options from data
  const availableFilters = useMemo(
    () => ({
      makers: getUniqueValues(whiskies, 'maker'),
      locations: getUniqueValues(whiskies, 'location'),
      peatLevels: getUniqueValues(whiskies, 'peatLevel'),
      caskTypes: getUniqueValues(whiskies, 'cask'),
    }),
    [whiskies]
  );

  // Apply filters and sorting
  const filteredWhiskies = useMemo(() => {
    let result = filterWhiskies(whiskies, filters);
    result = sortWhiskies(result, filters.sortBy, filters.sortOrder);

    // Optionally deduplicate for menu display
    if (!showDuplicates) {
      result = deduplicateForMenu(result);
    }

    return result;
  }, [whiskies, filters, showDuplicates]);

  const handleSearchChange = (search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  };

  // Group whiskies by maker for elegant menu display
  const groupedByMaker = useMemo(() => {
    const groups: Record<string, Whisky[]> = {};
    for (const whisky of filteredWhiskies) {
      if (!groups[whisky.maker]) {
        groups[whisky.maker] = [];
      }
      groups[whisky.maker].push(whisky);
    }
    return groups;
  }, [filteredWhiskies]);

  const totalUniqueWhiskies = useMemo(
    () => deduplicateForMenu(whiskies).length,
    [whiskies]
  );

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Search Header */}
      <SearchHeader
        search={filters.search}
        onSearchChange={handleSearchChange}
        totalCount={totalUniqueWhiskies}
        filteredCount={filteredWhiskies.length}
        onToggleFilters={() => setSidebarOpen(true)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar
                filters={filters}
                onFilterChange={setFilters}
                availableFilters={availableFilters}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
              />
            </div>
          </div>

          {/* Mobile Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
            availableFilters={availableFilters}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* View Toggle */}
            <div className="flex items-center justify-end mb-4">
              <label className="flex items-center cursor-pointer text-sm text-stone-600">
                <input
                  type="checkbox"
                  checked={showDuplicates}
                  onChange={(e) => setShowDuplicates(e.target.checked)}
                  className="w-4 h-4 rounded border-stone-300 text-whisky-600 focus:ring-whisky-500 mr-2"
                />
                Show all bottles
              </label>
            </div>

            {/* Results */}
            {filteredWhiskies.length === 0 ? (
              <div className="text-center py-16">
                <svg
                  className="w-16 h-16 mx-auto text-stone-300 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-lg font-medium text-stone-900 mb-2">
                  No whiskies found
                </h3>
                <p className="text-stone-600">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            ) : (
              <div className="space-y-12">
                {Object.entries(groupedByMaker).map(([maker, makerWhiskies]) => (
                  <section key={maker}>
                    {/* Maker Header */}
                    <div className="mb-6 pb-2 border-b-2 border-whisky-200">
                      <h2 className="font-serif text-2xl font-bold text-stone-900">
                        {maker}
                      </h2>
                      <p className="text-sm text-stone-500">
                        {makerWhiskies[0]?.location} &middot; {makerWhiskies.length}{' '}
                        {makerWhiskies.length === 1 ? 'expression' : 'expressions'}
                      </p>
                    </div>

                    {/* Whisky Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {makerWhiskies.map((whisky) => (
                        <WhiskyCard
                          key={whisky.id}
                          whisky={whisky}
                          onSelect={setSelectedWhisky}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Whisky Detail Modal */}
      <WhiskyModal whisky={selectedWhisky} onClose={() => setSelectedWhisky(null)} />
    </div>
  );
}
