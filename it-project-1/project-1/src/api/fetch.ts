import type { ApiRegion } from '../utils/types';

type PxResponse = {
  dataset?: {
    value?: Array<number | null>;
    dimension?: {
      size?: number[];
      Region?: { category?: Category };
      Boligtype?: { category?: Category };
      ContentsCode?: { category?: Category };
      Tid?: { category?: Category };
    };
  };
};

type Category = {
  label?: Record<string, string>;
  index?: Record<string, number>;
};

type PxSelection = {
  code: string;
  selection: { filter: 'all' | 'item'; values: string[] };
};

type PxRequest = {
  query: PxSelection[];
  response: { format: 'json-stat2' };
};

const API_URL = 'https://data.ssb.no/api/v0/dataset/25156.json?lang=no';
const SNAPSHOT_URL = API_URL; // GET endpoint used as CORS-safe fallback

const DEFAULT_QUERY = {
  year: '2024',
  housingType: '01',
  variable: 'KvPris',
};

/**
 * Fetches and validates region data from SSB/PxWeb.
 * Avoids relying on array order and guards against missing/null values.
 */
export async function fetchRegionData(
  options: Partial<typeof DEFAULT_QUERY> = {}
): Promise<ApiRegion[]> {
  const query = { ...DEFAULT_QUERY, ...options };
  const response = await fetchWithCorsFallback(query);
  const dataset = response.dataset;
  const values = dataset?.value;

  if (!dataset || !Array.isArray(values) || values.length === 0) {
    throw new Error('Tomt svar: mangler verdier fra API-et');
  }

  const dimension = dataset.dimension;
  if (
    !dimension?.Region?.category ||
    !dimension.Boligtype?.category ||
    !dimension.ContentsCode?.category ||
    !dimension.Tid?.category
  ) {
    throw new Error('Ugyldig svar: mangler dimension metadata');
  }

  const sizes = dimension.size;
  if (!sizes || sizes.length < 4) {
    throw new Error('Ugyldig svar: dimension size mangler');
  }

  const yearIndex = resolveIndex(dimension.Tid.category, query.year);
  const housingIndex = resolveIndex(dimension.Boligtype.category, query.housingType);
  const variableIndex = resolveIndex(dimension.ContentsCode.category, query.variable);

  const regionEntries = Object.entries(dimension.Region.category.label ?? {});
  if (regionEntries.length === 0) {
    throw new Error('Tomt svar: ingen regioner returnert fra API-et');
  }

  const regionIndexMap = dimension.Region.category.index ?? {};
  const sizeBoligtype = sizes[1] ?? 0;
  const sizeContents = sizes[2] ?? 0;
  const sizeYear = sizes[3] ?? 0;
  const missingValues: string[] = [];

  const mapped = regionEntries
    .map(([code, name]) => {
      const regionIndex = regionIndexMap[code];
      if (typeof regionIndex !== 'number') {
        missingValues.push(code);
        return null;
      }

      const flatIndex =
        regionIndex * sizeBoligtype * sizeContents * sizeYear +
        housingIndex * sizeContents * sizeYear +
        variableIndex * sizeYear +
        yearIndex;

      const rawValue = values[flatIndex];
      if (!isValidNumber(rawValue)) {
        missingValues.push(code);
        return null;
      }

      return {
        code,
        name: name ?? code,
        pricePerSqm: rawValue,
      };
    })
    .filter((entry): entry is ApiRegion => entry !== null);

  if (mapped.length === 0) {
    throw new Error('Fant ingen gyldige regioner med prisdata');
  }

  if (missingValues.length > 0) {
    console.warn('Regioner uten pris/indeks hoppes over:', missingValues.join(', '));
  }

  return mapped;
}

function buildRequestBody(query: typeof DEFAULT_QUERY): PxRequest {
  return {
    query: [
      { code: 'Region', selection: { filter: 'all', values: ['*'] } },
      { code: 'Boligtype', selection: { filter: 'item', values: [query.housingType] } },
      { code: 'ContentsCode', selection: { filter: 'item', values: [query.variable] } },
      { code: 'Tid', selection: { filter: 'item', values: [query.year] } },
    ],
    response: { format: 'json-stat2' },
  };
}

async function fetchWithCorsFallback(query: typeof DEFAULT_QUERY): Promise<PxResponse> {
  const requestBody = buildRequestBody(query);
  try {
    return await fetchFromPx(requestBody);
  } catch (err) {
    // CORS-preflight can fail in browser; fall back to GET snapshot which is served with permissive CORS
    console.warn('POST mot SSB feilet, prover GET-fallback:', err);
    return await fetchSnapshot();
  }
}

async function fetchFromPx(body: PxRequest): Promise<PxResponse> {
  let res: Response;
  try {
    res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'ukjent feil';
    throw new Error(`Nettverksfeil mot SSB: ${message}`);
  }

  if (!res.ok) {
    throw new Error(`HTTP-feil ${res.status}`);
  }

  return (await res.json()) as PxResponse;
}

async function fetchSnapshot(): Promise<PxResponse> {
  let res: Response;
  try {
    res = await fetch(SNAPSHOT_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'ukjent feil';
    throw new Error(`Nettverksfeil (fallback) mot SSB: ${message}`);
  }

  if (!res.ok) {
    throw new Error(`HTTP-feil (fallback) ${res.status}`);
  }

  return (await res.json()) as PxResponse;
}

function resolveIndex(category: Category, key: string | undefined): number {
  const indexMap = category.index ?? {};
  if (key && key in indexMap) return indexMap[key]!;
  const first = Object.values(indexMap)[0];
  if (typeof first === 'number') return first;
  throw new Error('Ugyldig dimension-indeks');
}

function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}
