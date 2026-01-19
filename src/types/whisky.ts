export interface Whisky {
  id: string;
  maker: string;
  location: string;
  productName: string;
  age: string;
  cask: string;
  abv: number | null;
  peatLevel: string;
  vintage: string;
  release: string;
  outrun: string;
  size: number | null;
  status: 'New' | 'Opened' | 'Sold' | '';
  cost: number | null;
  value: number | null;
  gain: number | null;
  realizedGain: number | null;
  costHalfShot: number | null;
  costShot: number | null;
  replacementShot: number | null;
  marketHalfShot: number | null;
  marketShot: number | null;
  updated: string;
  acquired: string;
  sold: string;
  soldPrice: number | null;
  rating: number | null;
  tastingNotes: string;
  web: string;
  notes: string;
  image: string;
  image2: string;
  image3: string;
  image4: string;
  shelf: string;
}

export interface FilterState {
  search: string;
  makers: string[];
  locations: string[];
  peatLevels: string[];
  caskTypes: string[];
  status: string[];
  minAge: number | null;
  maxAge: number | null;
  minAbv: number | null;
  maxAbv: number | null;
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
  sortBy: SortOption;
  sortOrder: 'asc' | 'desc';
}

export type SortOption =
  | 'productName'
  | 'maker'
  | 'age'
  | 'abv'
  | 'value'
  | 'rating'
  | 'peatLevel'
  | 'location';

export interface WhiskyBaseInfo {
  score: number | null;
  votes: number | null;
  imageUrl: string | null;
  tastingNotes: string | null;
}
