// sort.tsx
import type { RegionData } from './types'; // Importer type

// Sorterer data basert på pris
export function sortData(data: RegionData[], ascending: boolean): RegionData[] {
  return [...data].sort((a, b) =>
    ascending ? a.pricePerSqm - b.pricePerSqm : b.pricePerSqm - a.pricePerSqm
  ); // Returnerer ny sortert array
}
