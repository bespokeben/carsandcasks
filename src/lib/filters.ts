import { Whisky, FilterState, SortOption } from '@/types/whisky';

export function parseAgeToNumber(age: string): number | null {
  if (!age || age === 'NAS' || age === 'N/A') return null;

  // Handle "X Mo." format (months)
  const monthMatch = age.match(/(\d+)\s*Mo\./i);
  if (monthMatch) {
    return parseFloat(monthMatch[1]) / 12;
  }

  // Handle regular numbers
  const num = parseFloat(age);
  return isNaN(num) ? null : num;
}

export function filterWhiskies(whiskies: Whisky[], filters: FilterState): Whisky[] {
  return whiskies.filter((whisky) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const searchableFields = [
        whisky.maker,
        whisky.productName,
        whisky.location,
        whisky.cask,
        whisky.peatLevel,
        whisky.tastingNotes,
        whisky.notes,
      ];
      const matchesSearch = searchableFields.some(
        (field) => field && field.toLowerCase().includes(searchLower)
      );
      if (!matchesSearch) return false;
    }

    // Maker filter
    if (filters.makers.length > 0 && !filters.makers.includes(whisky.maker)) {
      return false;
    }

    // Location filter
    if (filters.locations.length > 0) {
      const matchesLocation = filters.locations.some(
        (loc) => whisky.location.includes(loc)
      );
      if (!matchesLocation) return false;
    }

    // Peat level filter
    if (filters.peatLevels.length > 0 && !filters.peatLevels.includes(whisky.peatLevel)) {
      return false;
    }

    // Cask type filter
    if (filters.caskTypes.length > 0) {
      const matchesCask = filters.caskTypes.some(
        (cask) => whisky.cask.toLowerCase().includes(cask.toLowerCase())
      );
      if (!matchesCask) return false;
    }

    // Status filter
    if (filters.status.length > 0 && !filters.status.includes(whisky.status)) {
      return false;
    }

    // Age range filter
    const ageNum = parseAgeToNumber(whisky.age);
    if (filters.minAge !== null && (ageNum === null || ageNum < filters.minAge)) {
      return false;
    }
    if (filters.maxAge !== null && (ageNum === null || ageNum > filters.maxAge)) {
      return false;
    }

    // ABV range filter
    if (filters.minAbv !== null && (whisky.abv === null || whisky.abv < filters.minAbv)) {
      return false;
    }
    if (filters.maxAbv !== null && (whisky.abv === null || whisky.abv > filters.maxAbv)) {
      return false;
    }

    // Price range filter (using value/market price)
    if (filters.minPrice !== null && (whisky.value === null || whisky.value < filters.minPrice)) {
      return false;
    }
    if (filters.maxPrice !== null && (whisky.value === null || whisky.value > filters.maxPrice)) {
      return false;
    }

    // Rating filter
    if (filters.minRating !== null && (whisky.rating === null || whisky.rating < filters.minRating)) {
      return false;
    }

    return true;
  });
}

export function sortWhiskies(
  whiskies: Whisky[],
  sortBy: SortOption,
  sortOrder: 'asc' | 'desc'
): Whisky[] {
  const sorted = [...whiskies].sort((a, b) => {
    let aVal: string | number | null;
    let bVal: string | number | null;

    switch (sortBy) {
      case 'productName':
        aVal = a.productName.toLowerCase();
        bVal = b.productName.toLowerCase();
        break;
      case 'maker':
        aVal = a.maker.toLowerCase();
        bVal = b.maker.toLowerCase();
        break;
      case 'age':
        aVal = parseAgeToNumber(a.age);
        bVal = parseAgeToNumber(b.age);
        break;
      case 'abv':
        aVal = a.abv;
        bVal = b.abv;
        break;
      case 'value':
        aVal = a.value;
        bVal = b.value;
        break;
      case 'rating':
        aVal = a.rating;
        bVal = b.rating;
        break;
      case 'peatLevel':
        // Sort by peat level intensity
        const peatOrder: Record<string, number> = {
          'Non Peated': 0,
          'Lightly Peated': 1,
          'Peated': 2,
          'Heavily Peated': 3,
        };
        aVal = peatOrder[a.peatLevel] ?? -1;
        bVal = peatOrder[b.peatLevel] ?? -1;
        break;
      case 'location':
        aVal = a.location.toLowerCase();
        bVal = b.location.toLowerCase();
        break;
      default:
        return 0;
    }

    // Handle null values
    if (aVal === null && bVal === null) return 0;
    if (aVal === null) return 1;
    if (bVal === null) return -1;

    // Compare values
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    }

    return 0;
  });

  return sorted;
}

export function getDefaultFilters(): FilterState {
  return {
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
  };
}

// Helper to deduplicate whiskies for menu display
// (since the same bottle can appear multiple times with different status)
export function deduplicateForMenu(whiskies: Whisky[]): Whisky[] {
  const seen = new Map<string, Whisky>();

  for (const whisky of whiskies) {
    // Create a unique key based on maker + product name
    const key = `${whisky.maker}-${whisky.productName}`.toLowerCase();

    if (!seen.has(key)) {
      seen.set(key, whisky);
    } else {
      // Prefer "Opened" status over "New", and either over "Sold"
      const existing = seen.get(key)!;
      const statusPriority: Record<string, number> = {
        'Opened': 0,
        'New': 1,
        'Sold': 2,
        '': 3,
      };
      if ((statusPriority[whisky.status] ?? 3) < (statusPriority[existing.status] ?? 3)) {
        seen.set(key, whisky);
      }
    }
  }

  return Array.from(seen.values());
}

// Get aggregated cask types (simplified categories)
export function getCaskCategories(casks: string[]): string[] {
  const categories = new Set<string>();

  for (const cask of casks) {
    const lower = cask.toLowerCase();

    if (lower.includes('bourbon')) categories.add('Bourbon');
    if (lower.includes('sherry') || lower.includes('oloroso') || lower.includes('px') || lower.includes('amontillado') || lower.includes('fino')) {
      categories.add('Sherry');
    }
    if (lower.includes('wine') || lower.includes('port') || lower.includes('madeira') || lower.includes('sauternes') || lower.includes('rivesaltes')) {
      categories.add('Wine');
    }
    if (lower.includes('mizunara')) categories.add('Mizunara');
    if (lower.includes('rum')) categories.add('Rum');
    if (lower.includes('ipa') || lower.includes('beer')) categories.add('Beer');
    if (lower.includes('virgin') || lower.includes('french oak') || lower.includes('white oak')) {
      categories.add('Virgin Oak');
    }
    if (lower.includes('blended') || lower.includes('n/a')) categories.add('Blended/Mixed');
  }

  return Array.from(categories).sort();
}

// Get country/region groupings
export function getLocationGroups(locations: string[]): Record<string, string[]> {
  const groups: Record<string, string[]> = {
    'Japan': [],
    'Scotland': [],
    'Ireland': [],
    'Taiwan': [],
    'Other': [],
  };

  for (const loc of locations) {
    if (loc.includes('Japan')) {
      if (!groups['Japan'].includes(loc)) groups['Japan'].push(loc);
    } else if (loc.includes('Scotland')) {
      if (!groups['Scotland'].includes(loc)) groups['Scotland'].push(loc);
    } else if (loc.includes('Ireland')) {
      if (!groups['Ireland'].includes(loc)) groups['Ireland'].push(loc);
    } else if (loc.includes('Taiwan')) {
      if (!groups['Taiwan'].includes(loc)) groups['Taiwan'].push(loc);
    } else {
      if (!groups['Other'].includes(loc)) groups['Other'].push(loc);
    }
  }

  return groups;
}
