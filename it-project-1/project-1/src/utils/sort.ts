import type { RegionData } from './types';

export function sortData(data: RegionData[], ascending: boolean | null): RegionData[] {
  if (ascending === null) return data; // Ingen sortering, beholder original rekkefølge

  return [...data].sort((a, b) => {
    const aPrice = Number.isFinite(a.pricePerSqm) ? a.pricePerSqm : 0;
    const bPrice = Number.isFinite(b.pricePerSqm) ? b.pricePerSqm : 0;
    return ascending ? aPrice - bPrice : bPrice - aPrice;
  });
}

