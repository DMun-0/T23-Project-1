// fetch.tsx
import type { RegionData } from '../utils/types';

export async function fetchRegionData(): Promise<RegionData[]> {
  const res = await fetch('https://data.ssb.no/api/v0/dataset/25156.json?lang=no');
  if (!res.ok) throw new Error(`HTTP error ${res.status}`);
  const json = await res.json();

  const ds = json.dataset;
  const regions = Object.entries(ds.dimension.Region.category.label);
  const sizes = ds.dimension.size;
  const values = ds.value;
  const latestYearIndex = ds.dimension.Tid.category.index["2024"];
  const boligtypeIndex = 0;
  const kvPrisIndex = ds.dimension.ContentsCode.category.index["KvPris"];

  return regions.map(([code, name], rIdx) => {
    const index = rIdx * sizes[1] * sizes[2] * sizes[3]
      + boligtypeIndex * sizes[2] * sizes[3]
      + kvPrisIndex * sizes[3]
      + latestYearIndex;

    return {
      code,
      name: name as string,
      pricePerSqm: values[index],
      isFavorite: false,
    };
  });
}
