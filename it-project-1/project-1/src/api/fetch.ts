// fetch.tsx
import type { RegionData } from '../utils/types';

export async function fetchRegionData(): Promise<RegionData[]> {
  // Henter JSON-data fra SSB sitt API
  const res = await fetch('https://data.ssb.no/api/v0/dataset/25156.json?lang=no');
  if (!res.ok) throw new Error(`HTTP-feil ${res.status}`);
  const json = await res.json();

  const ds = json.dataset;

  // Henter navneliste for alle regioner
  const regionLabels = ds.dimension.Region.category.label;
  const regionEntries = Object.entries(regionLabels); // [kode, navn] for hver region

  // Henter størrelser (antall verdier) for hver dimensjon: Region, Boligtype, Innhold, År
  const sizes = ds.dimension.size;
  const values = ds.value; // Verdiene i flatt array

  // Henter indeksen for ønsket år (2024)
  const yearIndex = ds.dimension.Tid.category.index["2024"];

  // Henter indeksen for ønsket boligtype (eneboliger = "01")
  const boligtypeIndex = ds.dimension.Boligtype.category.index["01"];

  // Henter indeksen for ønsket statistikkvariabel (KvPris = gjennomsnittlig kvadratmeterpris inkl. tomt)
  const kvPrisIndex = ds.dimension.ContentsCode.category.index["KvPris"];

  // Henter dimensjonsstørrelser for lettere indeksregning
  const sizeRegion = sizes[0];      // Antall regioner
  const sizeBoligtype = sizes[1];   // Antall boligtyper
  const sizeContents = sizes[2];    // Antall statistikkvariabler
  const sizeYear = sizes[3];        // Antall år

  // Går gjennom alle regioner og regner ut korrekt verdi fra flat array
  return regionEntries.map(([code, name]) => {
    // Finner riktig indeks for region basert på regionkode
    const regionIndex = ds.dimension.Region.category.index[code];

    // Regner ut indeksen i flat `values`-array basert på multidimensjonale posisjoner
    const index =
      regionIndex * sizeBoligtype * sizeContents * sizeYear + // Flytt til riktig regionblokk
      boligtypeIndex * sizeContents * sizeYear +              // Flytt til riktig boligtype
      kvPrisIndex * sizeYear +                                // Flytt til riktig variabel (KvPris)
      yearIndex;                                              // Flytt til riktig år (2024)

    // Returnerer et objekt for hver region med nødvendig informasjon
    return {
      code,                     // Regionkode (f.eks. "0301")
      name: name as string,                     // Regionsnavn (f.eks. "Oslo")
      pricePerSqm: values[index], // Gjennomsnittlig kvadratmeterpris
      isFavorite: false,        // Favorittstatus (default = false)
    };
  });
}
