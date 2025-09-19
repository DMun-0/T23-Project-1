//filtrering.ts
import type { RegionData } from "./types";

/**
 * Grensesnitt for filtervalg
 */
interface FilterOptions {
  maxPrice?: number | null;          // Maks pris per kvm
  showFavoritesOnly?: boolean;       // Vis kun favoritter?
}

/**
 * Filtrerer regiondata basert på filtervalg
 * @param data Array med regiondata
 * @param options Filtervalg
 * @returns Filtrert array
 */
export function applyFilters(data: RegionData[], options: FilterOptions): RegionData[] {
  let filtered = [...data];

  if (options.maxPrice != null) {
    filtered = filtered.filter(r => (r.pricePerSqm ?? 0) <= options.maxPrice);
  }

  if (options.showFavoritesOnly) {
    filtered = filtered.filter(r => r.isFavorite);
  }

  return filtered;
}
