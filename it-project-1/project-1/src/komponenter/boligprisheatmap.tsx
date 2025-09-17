// BoligprisHeatmap.tsx

import React, { useEffect, useState } from 'react'; // React + hooks
import type { RegionData } from './types'; // Importér kun type når det brukes kun til typing
import { fetchRegionData } from './Fetch'; // Henter data fra API
import { loadFavorites, toggleFavorite as toggleFavStorage } from './favourites'; // Favoritt-API
import { applyFilters } from './filtrering'; // Filtreringslogikk
import { sortData } from './sort'; // Sorteringslogikk

const BoligprisHeatmap: React.FC = () => {
  // States
  const [data, setData] = useState<RegionData[]>([]); // Hele datasettet
  const [filteredData, setFilteredData] = useState<RegionData[]>([]); // Data etter filter + sort
  const [currentIndex, setCurrentIndex] = useState(0); // Hvilken region som vises nå
  const [favorites, setFavorites] = useState<Set<string>>(new Set()); // Sett med favoritt-regionkoder
  const [sortAscending, setSortAscending] = useState<boolean | null>(null); // Sorteringsrekkefølge
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null); // Makspris filter
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false); // Vise bare favoritter?
  const [menuOpen, setMenuOpen] = useState(false); // For mobil meny/hamburger

  // EFFECT: Hent data én gang ved mount
  useEffect(() => {
    async function load() {
      try {
        const regions = await fetchRegionData(); // Kall til fetch.tsx
        setData(regions); // Sett data
      } catch (err) {
        console.error('Feil ved lasting av regiondata:', err);
      }
    }
    load();
  }, []); // Tom avhengighetsliste → kjør kun én gang

  // EFFECT: Last favoritter fra localStorage ved mount
  useEffect(() => {
    const fav = loadFavorites(); // fra favourites.tsx
    setFavorites(fav);
  }, []);

  // EFFECT: Når favoritter endres → oppdater isFavorite i data
  useEffect(() => {
    setData(prev =>
      prev.map(r => ({
        ...r,
        isFavorite: favorites.has(r.code),
      }))
    );
  }, [favorites]);

  // EFFECT: Anvend filtrering + sortering når noe endrer seg
  useEffect(() => {
  let result = data;

  if (showFavoritesOnly) {
    result = result.filter(r => r.isFavorite);
  }

  if (filterMaxPrice != null) {
    result = result.filter(r => r.pricePerSqm <= filterMaxPrice);
  }

  result = sortData(result, sortAscending);
  setFilteredData(result);

  setCurrentIndex(0); // alltid vis første element etter filter
}, [data, filterMaxPrice, showFavoritesOnly, sortAscending]);

  // Funksjon for å toggle favorittstatus
  const toggleFavorite = (code: string) => {
    const { updated, isEmpty} = toggleFavStorage(code, favorites); // oppdater fav i storage
    setFavorites(updated); // sett ny fav state
    if (showFavoritesOnly && isEmpty) {
    setShowFavoritesOnly(false);
  }
    if (isEmpty) {
      setCurrentIndex(0); // Gå tilbake til første region
  }
  };

  // Navigasjonsfunksjoner
  const goPrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };
  const goNext = () => {
    if (currentIndex < filteredData.length - 1) setCurrentIndex(currentIndex + 1);
  };
  const jumpTo = (idx: number) => {
    setCurrentIndex(idx);
  };

  // Mobil sjekk
  const isMobile = window.innerWidth < 768;

  // Hvis ingen data å vise
  if (filteredData.length === 0) {
    return <div>Ingen data å vise etter filter.</div>;
  }

  // Region som vises nå
  const region = filteredData[currentIndex];

  // JSX
  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      {/* Header med tittel og sort / filter */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Boligpris Heatmap</h1>
        {isMobile ? (
          // For mobil: hamburger-meny
          <button onClick={() => setMenuOpen(o => !o)} aria-label="Toggle meny" style={{ fontSize: 24 }}>
            ☰
          </button>
        ) : (
          // For desktop: vis sort/filter inline
          <div>
            <label>
            Sortering pris:
            <select
              value={sortAscending === null ? '' : sortAscending ? 'asc' : 'desc'}
 
              onChange={e => {
                if (e.target.value === '') {
                  setSortAscending(null); // ingen sortering
                } else {
                  setSortAscending(e.target.value === 'asc');
                }
              }}
            >
              <option value="">Ingen sortering</option>
              <option value="asc">Pris lav-høy</option>
              <option value="desc">Pris høy-lav</option>
            </select>
            </label>
            <label style={{ marginLeft: 15 }}>

              Maks pris per kvm:
              <input
                type="number"
                value={filterMaxPrice ?? ''}
                placeholder="Uten filter"
                onChange={e => setFilterMaxPrice(e.target.value ? Number(e.target.value) : null)}
              />
            </label>
            <label style={{ marginLeft: 15 }}>
              <input
                type="checkbox"
                checked={showFavoritesOnly}
                onChange={e => setShowFavoritesOnly(e.target.checked)}
              /> Vis favoritter
            </label>
          </div>
        )}
      </header>

      {/* Mobil meny panel når åpen */}
      {menuOpen && isMobile && (
        <nav style={{ marginTop: 10, border: '1px solid gray', padding: 10 }}>
          <label>
            Sortering pris:
            <select
              value={sortAscending ? 'asc' : 'desc'}
              onChange={e => setSortAscending(e.target.value === 'asc')}
            >
              <option value="asc">Lavest først</option>
              <option value="desc">Høyest først</option>
            </select>
          </label>
          <br />
          <label>
            Maks pris per kvm:
            <input
              type="number"
              value={filterMaxPrice ?? ''}
              placeholder="Uten filter"
              onChange={e => setFilterMaxPrice(e.target.value ? Number(e.target.value) : null)}
            />
          </label>
          <br />
          <label>
            <input
              type="checkbox"
              checked={showFavoritesOnly}
              onChange={e => setShowFavoritesOnly(e.target.checked)}
            /> Vis favoritter
          </label>
        </nav>
      )}

      {/* Hoved-innholdskort (regioninfo) */}
      <main
        style={{
          marginTop: 20,
          border: '1px solid #ccc',
          padding: 20,
          borderRadius: 8,
          textAlign: 'center',
          background: region.isFavorite ? '#fff9c4' : 'white', // markering for favoritt
          transition: 'background-color 0.3s',
          width: isMobile ? '90vw' : '400px',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <h2>{region.name}</h2>
        <p>
          Pris per kvadratmeter:{' '}
          <strong>{region.pricePerSqm.toLocaleString('no-NO')}</strong> kr
        </p>
        <button
          onClick={() => toggleFavorite(region.code)}
          aria-label={region.isFavorite ? 'Fjern fra favoritter' : 'Legg til favoritter'}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: 24,
            color: region.isFavorite ? 'gold' : 'gray',
          }}
        >
          {region.isFavorite ? '★' : '☆'}
        </button>
      </main>

      {/* Navigasjonskontroller */}
      <footer
        style={{
          marginTop: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: isMobile ? '90vw' : 400,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <button onClick={goPrev} disabled={currentIndex === 0} style={{ fontSize: isMobile ? 24 : 16 }}>
          &lt; Forrige
        </button>
        <select
          value={currentIndex}
          onChange={e => jumpTo(Number(e.target.value))}
          style={{ fontSize: 16, flexGrow: 1, marginLeft: 10, marginRight: 10 }}
        >
          {filteredData.map((r, idx) => (
            <option key={r.code} value={idx}>
              {r.name}
            </option>
          ))}
        </select>
        <button
          onClick={goNext}
          disabled={currentIndex === filteredData.length - 1}
          style={{ fontSize: isMobile ? 24 : 16 }}
        >
          Neste &gt;
        </button>
      </footer>
    </div>
  );
};

export default BoligprisHeatmap;
