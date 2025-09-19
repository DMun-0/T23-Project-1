// types.ts

// Felles datastruktur for en region
export interface RegionData {
  code: string;         // Unik regionkode
  name: string;         // Navn på regionen
  pricePerSqm: number;  // Pris per kvadratmeter
  isFavorite: boolean;  // Er den lagt til som favoritt?
}

