// fetch.ts
import type { RegionData } from "../utils/types";

// Async function that fetches and transforms region data from SSB API
export async function fetchRegionData(): Promise<RegionData[]> {
  // 🔄 Fetches JSON data from SSB API
  const res = await fetch("https://data.ssb.no/api/v0/dataset/25156.json?lang=no");

  // ❌ Throw error if response is not OK (used by React Query's error handling)
  if (!res.ok) throw new Error(`HTTP-feil ${res.status}`);

  // ✅ Parse response JSON
  const json = await res.json();

  const ds = json.dataset;

  // 🏷️ Get region labels (code → name)
  const regionLabels = ds.dimension.Region.category.label;
  const regionEntries = Object.entries(regionLabels); // [code, name] entries

  // 🧮 Get dimensions and value array
  const sizes = ds.dimension.size;
  const values = ds.value;

  // 🔎 Extract indices for filtering
  const yearIndex = ds.dimension.Tid.category.index["2024"]; // Year: 2024
  const boligtypeIndex = ds.dimension.Boligtype.category.index["01"]; // Type: eneboliger
  const kvPrisIndex = ds.dimension.ContentsCode.category.index["KvPris"]; // Variable: Kvadratmeterpris

  // 📏 Dimensions sizes for index calculation
  const sizeRegion = sizes[0];
  const sizeBoligtype = sizes[1];
  const sizeContents = sizes[2];
  const sizeYear = sizes[3];

  // 🧠 Map through all regions and calculate price index
  return regionEntries.map(([code, name]) => {
    const regionIndex = ds.dimension.Region.category.index[code];

    // 🔢 Calculate the flat index in the `values` array
    const index =
      regionIndex * sizeBoligtype * sizeContents * sizeYear +
      boligtypeIndex * sizeContents * sizeYear +
      kvPrisIndex * sizeYear +
      yearIndex;

    // Return data in your RegionData format
    return {
      code,                         // e.g. "0301"
      name: name as string,         // e.g. "Oslo"
      pricePerSqm: values[index],   // e.g. 84500
      isFavorite: false,            // Default, overridden in UI
    };
  });
}
