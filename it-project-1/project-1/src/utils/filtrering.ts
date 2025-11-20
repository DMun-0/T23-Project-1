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
  const maxPrice = options.maxPrice ?? Infinity;

  let filtered = data.filter((region) => {
    const price = Number.isFinite(region.pricePerSqm) ? region.pricePerSqm : Infinity;
    return price <= maxPrice;
  });

  if (options.showFavoritesOnly) {
    filtered = filtered.filter((r) => r.isFavorite);
  }

  return filtered;
}
