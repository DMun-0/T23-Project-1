import React, { useEffect, useState } from 'react';

interface DatasetAPIResponse { /* define as needed from previous example */ }

interface RegionData {
  code: string;
  name: string;
  pricePerSqm: number; // from KvPris or other selected stat
  isFavorite: boolean;
}

const STORAGE_KEY = "boligpris_favorites";

const BoligprisHeatmap: React.FC = () => {
  const [data, setData] = useState<RegionData[]>([]);
  const [filteredData, setFilteredData] = useState<RegionData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [sortAscending, setSortAscending] = useState(true);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // for mobile hamburger

  useEffect(() => {
    // Fetch data and transform to RegionData
    async function fetchData() {
      try {
        const res = await fetch('https://data.ssb.no/api/v0/dataset/25156.json?lang=no');
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const json = await res.json();

        // Extract Regions, Prices per region for latest year and selected stat "KvPris"
        const ds = json.dataset;
        const regions = Object.entries(ds.dimension.Region.category.label);
        const sizes = ds.dimension.size; // [4,1,3,4]
        const values = ds.value; // flattened array
        const latestYearIndex = ds.dimension.Tid.category.index["2024"];
        const boligtypeIndex = 0; // single boligtype "Eneboliger"
        const kvPrisIndex = ds.dimension.ContentsCode.category.index["KvPris"];

        const regionData: RegionData[] = regions.map(([code, name], rIdx) => {
          // Calculate linear index into values:
          // index = rIdx * sizeBoligtype * sizeContentsCode * sizeTid
          //        + boligtypeIndex * sizeContentsCode * sizeTid
          //        + kvPrisIndex * sizeTid
          //        + latestYearIndex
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

        setData(regionData);
      } catch (e) {
        console.error(e);
      }
    }
    fetchData();
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const favArray: string[] = JSON.parse(stored);
        setFavorites(new Set(favArray));
      } catch {}
    }
  }, []);

  // Keep favorites synced with data
  useEffect(() => {
    setData(prev =>
      prev.map(r => ({ ...r, isFavorite: favorites.has(r.code) }))
    );
  }, [favorites]);

  // Apply sorting / filtering to derive filteredData & maintain currentIndex validity
  useEffect(() => {
    let filtered = data;

    if (filterMaxPrice !== null) {
      filtered = filtered.filter(r => r.pricePerSqm <= filterMaxPrice);
    }
    if (showFavoritesOnly) {
      filtered = filtered.filter(r => r.isFavorite);
    }
    filtered = filtered.sort((a, b) =>
      sortAscending ? a.pricePerSqm - b.pricePerSqm : b.pricePerSqm - a.pricePerSqm
    );

    setFilteredData(filtered);
    if (filtered.length === 0) {
      setCurrentIndex(0);
    } else if (currentIndex >= filtered.length) {
      setCurrentIndex(filtered.length - 1);
    }
  }, [data, filterMaxPrice, showFavoritesOnly, sortAscending, currentIndex]);

  // Toggle favorite, persist to localStorage
  const toggleFavorite = (code: string) => {
    setFavorites(prev => {
      const newFav = new Set(prev);
      if (newFav.has(code)) {
        newFav.delete(code);
      } else {
        newFav.add(code);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(newFav)));
      return newFav;
    });
  };

  // Navigation handlers
  const goPrev = () => { if (currentIndex > 0) setCurrentIndex(currentIndex - 1); };
  const goNext = () => { if (currentIndex < filteredData.length - 1) setCurrentIndex(currentIndex + 1); };
  const jumpTo = (idx: number) => setCurrentIndex(idx);

  // Responsive menu toggle handler
  const toggleMenu = () => setMenuOpen(open => !open);

  if (filteredData.length === 0) {
    return <div>Ingen data å vise etter filter.</div>;
  }

  const region = filteredData[currentIndex];
  const isMobile = window.innerWidth < 768;

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      {/* Header with title and sort/filter menu (responsive) */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Boligpris Heatmap</h1>
        {isMobile ? (
          <button onClick={toggleMenu} aria-label="Toggle meny" style={{ fontSize: 24 }}>☰</button>
        ) : (
          <div>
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
      {/* Mobile menu panel */}
      {menuOpen && isMobile && (
        <nav style={{ marginTop: 10, border: '1px solid gray', padding: 10 }}>
          {/* Same filter/sort controls as desktop but vertical */}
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
      {/* Main content card */}
      <main
        style={{
          marginTop: 20,
          border: '1px solid #ccc',
          padding: 20,
          borderRadius: 8,
          textAlign: 'center',
          background: region.isFavorite ? '#fff9c4' : 'white',
          transition: 'background-color 0.3s',
          width: isMobile ? '90vw' : '400px',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <h2>{region.name}</h2>
        <p>
          Pris per kvadratmeter: <strong>{region.pricePerSqm.toLocaleString('no-NO')}</strong> kr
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
      {/* Navigation controls */}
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
        <button onClick={goNext} disabled={currentIndex === filteredData.length - 1} style={{ fontSize: isMobile ? 24 : 16 }}>
          Neste &gt;
        </button>
      </footer>
    </div>
  );
};

export default BoligprisHeatmap;
