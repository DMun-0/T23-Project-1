// filtering.tsx
// filtering.tsx
import type { RegionData } from './types'; // Importer type
 // Importer type

// Grensesnitt for filtreringsvalg
interface FilterOptions {
  maxPrice?: number | null; // Makspris per kvm
  showFavoritesOnly?: boolean; // Skal bare favoritter vises?
}

// Funksjon som filtrerer data basert på filtreringsvalg
export function applyFilters(
  data: RegionData[],
  options: FilterOptions
): RegionData[] {
  let filtered = [...data]; // Kopier arrayen for å ikke mutere originalen

  // Filtrer på makspris hvis den er satt
  if (options.maxPrice != null) {
    filtered = filtered.filter(r => r.pricePerSqm <= options.maxPrice);
  }

  // Filtrer på favoritter hvis valgt
  if (options.showFavoritesOnly) {
    filtered = filtered.filter(r => r.isFavorite);
  }

  return filtered; // Returner filtrert liste
}
