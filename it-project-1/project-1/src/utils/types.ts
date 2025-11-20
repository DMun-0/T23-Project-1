export interface ApiRegion {
  code: string;
  name: string;
  pricePerSqm: number;
}

export interface RegionData extends ApiRegion {
  isFavorite: boolean;
}

