import { Whisky } from '@/types/whisky';
import { sampleWhiskies } from './sample-data';

const SHEET_ID = '1IKkzdoK07iB9k6aJvhlARS2NxfwtFt0tBvdw41xNpC4';
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=0`;

// Set to true to use sample data (for development without Google Sheets access)
const USE_SAMPLE_DATA = process.env.NODE_ENV === 'development' && process.env.USE_SAMPLE_DATA === 'true';

function parseNumber(value: string): number | null {
  if (!value || value.trim() === '' || value === 'N/A' || value === 'NAS') {
    return null;
  }
  // Remove currency symbols, commas, and spaces
  const cleaned = value.replace(/[$,\s]/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? null : num;
}

function parseAge(value: string): string {
  if (!value || value.trim() === '') return '';
  // Handle special cases like "8 Mo.", "NAS", "N/A"
  return value.trim();
}

function generateId(maker: string, productName: string, index: number): string {
  const base = `${maker}-${productName}`.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return `${base}-${index}`;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());

  return result;
}

export async function fetchWhiskyData(): Promise<Whisky[]> {
  // Use sample data if configured or as a fallback
  if (USE_SAMPLE_DATA) {
    console.log('Using sample whisky data');
    return sampleWhiskies;
  }

  try {
    const response = await fetch(SHEET_URL, {
      next: { revalidate: 300 }, // Cache for 5 minutes
      cache: 'no-store', // Always fetch fresh during development
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch sheet data: ${response.status}`);
    }

    const csvText = await response.text();
    const lines = csvText.split('\n');

    // Skip header rows (first two rows based on the data structure)
    const dataLines = lines.slice(2);

    const whiskies: Whisky[] = [];
    let index = 0;

    for (const line of dataLines) {
      if (!line.trim()) continue;

      const columns = parseCSVLine(line);

      // Skip rows without a maker (empty rows or summary rows)
      if (!columns[0] || columns[0].trim() === '' || columns[0].startsWith('$')) {
        continue;
      }

      const maker = columns[0]?.trim() || '';
      const productName = columns[2]?.trim() || '';

      // Skip if no product name
      if (!productName) continue;

      const whisky: Whisky = {
        id: generateId(maker, productName, index++),
        maker,
        location: columns[1]?.trim() || '',
        productName,
        age: parseAge(columns[3]),
        cask: columns[4]?.trim() || '',
        abv: parseNumber(columns[5]),
        peatLevel: columns[6]?.trim() || '',
        vintage: columns[7]?.trim() || '',
        release: columns[8]?.trim() || '',
        outrun: columns[9]?.trim() || '',
        size: parseNumber(columns[10]),
        status: (columns[11]?.trim() as Whisky['status']) || '',
        cost: parseNumber(columns[12]),
        value: parseNumber(columns[13]),
        gain: parseNumber(columns[14]),
        realizedGain: parseNumber(columns[15]),
        costHalfShot: parseNumber(columns[16]),
        costShot: parseNumber(columns[17]),
        replacementShot: parseNumber(columns[18]),
        marketHalfShot: parseNumber(columns[19]),
        marketShot: parseNumber(columns[20]),
        updated: columns[21]?.trim() || '',
        acquired: columns[22]?.trim() || '',
        sold: columns[23]?.trim() || '',
        soldPrice: parseNumber(columns[24]),
        rating: parseNumber(columns[25]),
        tastingNotes: columns[26]?.trim() || '',
        web: columns[27]?.trim() || '',
        notes: columns[28]?.trim() || '',
        image: columns[29]?.trim() || '',
        image2: columns[30]?.trim() || '',
        image3: columns[31]?.trim() || '',
        image4: columns[32]?.trim() || '',
        shelf: columns[33]?.trim() || '',
      };

      whiskies.push(whisky);
    }

    // Return sample data if no whiskies were parsed
    if (whiskies.length === 0) {
      console.log('No whiskies found in sheet, using sample data');
      return sampleWhiskies;
    }

    return whiskies;
  } catch (error) {
    console.error('Error fetching whisky data:', error);
    // Return sample data as fallback
    console.log('Using sample data as fallback');
    return sampleWhiskies;
  }
}

export function getUniqueValues(whiskies: Whisky[], field: keyof Whisky): string[] {
  const values = new Set<string>();
  for (const whisky of whiskies) {
    const value = whisky[field];
    if (value && typeof value === 'string' && value.trim()) {
      values.add(value.trim());
    }
  }
  return Array.from(values).sort();
}

export function getNumericRange(whiskies: Whisky[], field: keyof Whisky): { min: number; max: number } {
  let min = Infinity;
  let max = -Infinity;

  for (const whisky of whiskies) {
    const value = whisky[field];
    if (typeof value === 'number' && !isNaN(value)) {
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  }

  return {
    min: min === Infinity ? 0 : min,
    max: max === -Infinity ? 100 : max,
  };
}

export function extractWhiskyBaseId(url: string): string | null {
  if (!url) return null;

  // Match patterns like:
  // https://www.whiskybase.com/whiskies/whisky/122582/big-peat-1992...
  const match = url.match(/whiskybase\.com\/whiskies\/whisky\/(\d+)/);
  return match ? match[1] : null;
}
