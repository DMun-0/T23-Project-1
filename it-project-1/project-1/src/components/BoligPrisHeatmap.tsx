import React, { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from './Header';
import { fetchRegionData } from '../api/fetch';
import { applyFilters } from '../utils/filtrering';
import { sortData } from '../utils/sort';
import { loadFavorites, toggleFavorite } from '../utils/favorites';
import type { ApiRegion, RegionData } from '../utils/types';
import oslo from '../images/oslo.jpg';
import stavanger from '../images/stavanger.avif';
import trondheim from '../images/trondheim.jpg';
import bergen from '../images/bergen.jpg';

type FilterState = {
  maxPrice: number | null;
  showFavoritesOnly: boolean;
};

const defaultImage = { img: oslo, description: '' };

const regionContent: Record<string, { img: string; description: string }> = {
  Oslo: { img: oslo, description: 'Hovedstaden med Norges største boligmarked.' },
  Stavanger: { img: stavanger, description: 'Oljehovedstad med høy aktivitet og vekst.' },
  Trondheim: { img: trondheim, description: 'Teknologiby og studentmiljø med jevn prisvekst.' },
  Bergen: { img: bergen, description: 'Vestlandets metropol med utsikt til fjell og fjord.' },
};

const getRegionContent = (regionName: string) => {
  const match = Object.keys(regionContent).find((key) =>
    regionName.toLowerCase().includes(key.toLowerCase())
  );
  return (match && regionContent[match]) || defaultImage;
};

const loadFilterState = (): FilterState => {
  try {
    const max = localStorage.getItem('filterMaxPrice');
    const favoritesOnly = localStorage.getItem('showFavoritesOnly');
    return {
      maxPrice: max && Number.isFinite(Number(max)) ? Number(max) : null,
      showFavoritesOnly: favoritesOnly === 'true',
    };
  } catch {
    return { maxPrice: null, showFavoritesOnly: false };
  }
};

const BoligPrisHeatmap: React.FC = () => {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [sortAscending, setSortAscending] = useState(true);
  const [{ maxPrice, showFavoritesOnly }, setFilters] = useState<FilterState>(loadFilterState);

  const {
    data: apiRegions = [],
    isLoading,
    isError,
    error,
  } = useQuery<ApiRegion[]>({
    queryKey: ['regions'],
    queryFn: () => fetchRegionData(),
  });

  useEffect(() => {
    setFavorites(loadFavorites());
  }, []);

  const regions: RegionData[] = useMemo(
    () =>
      apiRegions.map((region) => ({
        ...region,
        isFavorite: favorites.has(region.code),
      })),
    [apiRegions, favorites]
  );

  const minPrice = useMemo(() => {
    if (!apiRegions.length) return null;
    return Math.min(...apiRegions.map((r) => r.pricePerSqm));
  }, [apiRegions]);

  const filteredData = useMemo(() => {
    const filtered = applyFilters(regions, { maxPrice, showFavoritesOnly });
    return sortData(filtered, sortAscending);
  }, [regions, maxPrice, showFavoritesOnly, sortAscending]);

  useEffect(() => {
    if (!selectedCode && filteredData.length > 0) {
      setSelectedCode(filteredData[0].code);
    } else if (
      selectedCode &&
      filteredData.every((r) => r.code !== selectedCode) &&
      filteredData.length > 0
    ) {
      setSelectedCode(filteredData[0].code);
    }
  }, [filteredData, selectedCode]);

  const currentIndex = filteredData.findIndex((r) => r.code === selectedCode);
  const region = currentIndex >= 0 ? filteredData[currentIndex] : null;
  const content = region ? getRegionContent(region.name) : defaultImage;

  const setMaxPrice = (value: number | null) => {
    setFilters((prev) => ({ ...prev, maxPrice: value }));
  };

  const setShowFavoritesOnly = (value: boolean) => {
    setFilters((prev) => ({ ...prev, showFavoritesOnly: value }));
  };

  const resetFilters = () => {
    setFilters({ maxPrice: null, showFavoritesOnly: false });
  };

  useEffect(() => {
    try {
      if (maxPrice !== null) {
        localStorage.setItem('filterMaxPrice', String(maxPrice));
      } else {
        localStorage.removeItem('filterMaxPrice');
      }
      localStorage.setItem('showFavoritesOnly', String(showFavoritesOnly));
    } catch {
      // ignore storage errors
    }
  }, [maxPrice, showFavoritesOnly]);

  const toggleFavoriteRegion = (code: string) => {
    const { updated } = toggleFavorite(code, favorites);
    setFavorites(updated);
  };
// Laster lagrede filtervalg fra localStorage ved første rendering
useEffect(() => {
  const savedMaxPrice = localStorage.getItem("filterMaxPrice");
  if (savedMaxPrice) {
    const num = Number(savedMaxPrice);
    if (!isNaN(num)) setFilterMaxPrice(num);
  }

  const savedShowFavoritesOnly = localStorage.getItem("showFavoritesOnly");
  if (savedShowFavoritesOnly) {
    setShowFavoritesOnly(savedShowFavoritesOnly === "true");
  }
}, []);

// Oppdaterer localStorage når filter eller visning av favoritter endres
useEffect(() => {
  if (filterMaxPrice !== null) {
    localStorage.setItem("filterMaxPrice", String(filterMaxPrice));
  } else {
    localStorage.removeItem("filterMaxPrice");
  }

  localStorage.setItem("showFavoritesOnly", String(showFavoritesOnly));
}, [filterMaxPrice, showFavoritesOnly]);

  const goPrev = () => {
    if (currentIndex > 0) {
      setSelectedCode(filteredData[currentIndex - 1].code);
    }
  };

  const goNext = () => {
    if (currentIndex < filteredData.length - 1) {
      setSelectedCode(filteredData[currentIndex + 1].code);
    }
  };

  const jumpTo = (code: string) => {
    if (!code) return;
    setSelectedCode(code);
  };

  return (
    <div className="app-shell">
      <Header
        sortAscending={sortAscending}
        setSortAscending={setSortAscending}
        filterMaxPrice={maxPrice}
        setFilterMaxPrice={setMaxPrice}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
        onResetFilters={resetFilters}
        minPrice={minPrice}
      />

      <main className="content" aria-live="polite">
        {isLoading && <section className="status status--info">Laster data...</section>}

        {isError && (
          <section className="status status--error">
            Feil ved henting av data: {error instanceof Error ? error.message : 'Ukjent feil'}
          </section>
        )}

        {!isLoading && !isError && region && (
          <article className={`region-card ${region.isFavorite ? 'favorite' : ''}`}>
            <div className="region-card__header">
              <div>
                <p className="eyebrow">Region</p>
                <h2>{region.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => toggleFavoriteRegion(region.code)}
                className="favorite-button"
                aria-pressed={region.isFavorite}
                aria-label={region.isFavorite ? 'Fjern fra favoritter' : 'Legg til i favoritter'}
              >
                {region.isFavorite ? '★' : '☆'}
              </button>
            </div>

            <div className="region-card__body">
              <div className="region-card__copy">
                <p className="price">
                  Pris per kvm: <strong>{region.pricePerSqm.toLocaleString('nb-NO')}</strong> kr
                </p>

                {content.description && <p className="description">{content.description}</p>}
              </div>

              <div className="image-container">
                <img src={content.img} alt={region.name} />
              </div>
            </div>
          </article>
        )}

        {!isLoading && !isError && !region && (
          <section className="status status--empty">
            <p>Ingen data å vise med gjeldende filter.</p>
            <button type="button" className="nav-button" onClick={resetFilters}>
              Nullstill filtre
            </button>
          </section>
        )}
      </main>

      <footer className="navigation" aria-label="Navigasjon mellom regioner">
        <button className="nav-button" onClick={goPrev} disabled={currentIndex <= 0}>
          Forrige
        </button>

        <select
          className="nav-select"
          value={selectedCode ?? ''}
          onChange={(e) => jumpTo(e.target.value)}
          disabled={filteredData.length === 0}
          aria-label="Velg region"
        >
          {filteredData.map((r) => (
            <option key={r.code} value={r.code}>
              {r.name}
            </option>
          ))}
        </select>

        <button
          className="nav-button"
          onClick={goNext}
          disabled={currentIndex === filteredData.length - 1 || filteredData.length === 0}
        >
          Neste
        </button>
      </footer>
    </div>
  );
};

export default BoligPrisHeatmap;
