import React, { useEffect, useState } from "react";
import type { RegionData } from "../utils/types";
import { fetchRegionData } from "../api/fetch";
import { loadFavorites, toggleFavorite } from "../utils/favorites";
import { sortData } from "../utils/sort";
import Header from "./Header";
import { applyFilters } from "../utils/filtrering";

const BoligPrisHeatmap: React.FC = () => {
  const [data, setData] = useState<RegionData[]>([]);
  const [filteredData, setFilteredData] = useState<RegionData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [sortAscending, setSortAscending] = useState(true);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const regions = await fetchRegionData();
        setData(regions);
      } catch (err) {
        console.error("Feil ved lasting av regiondata:", err);
      }
    }
    load();
  }, []);

  useEffect(() => {
    const fav = loadFavorites();
    setFavorites(fav);
  }, []);

  useEffect(() => {
    setData((prev) =>
      prev.map((r) => ({
        ...r,
        isFavorite: favorites.has(r.code),
      }))
    );
  }, [favorites]);

  useEffect(() => {
    const filtered = applyFilters(data, { maxPrice: filterMaxPrice, showFavoritesOnly });
    setFilteredData(sortData(filtered, sortAscending));
    if (currentIndex >= filtered.length) {
      setCurrentIndex(Math.max(filtered.length - 1, 0));
    }
  }, [data, filterMaxPrice, showFavoritesOnly, sortAscending]);

  const toggleFavoriteRegion = (code: string) => {
    const { updated } = toggleFavorite(code, favorites);
    setFavorites(updated);
  };

  useEffect(() => {
  if (showFavoritesOnly && filteredData.length === 0) {
    setShowFavoritesOnly(false);
  }
}, [filteredData, showFavoritesOnly]);

  const goPrev = () => currentIndex > 0 && setCurrentIndex(currentIndex - 1);
  const goNext = () => currentIndex < filteredData.length - 1 && setCurrentIndex(currentIndex + 1);
  const jumpTo = (idx: number) => setCurrentIndex(idx);

  if (filteredData.length === 0) return <div>Ingen data å vise etter filter.</div>;

  const region = filteredData[currentIndex];

  return (
    <div className="app-container">
      {/* Header med hamburgermeny */}
      <Header
        sortAscending={sortAscending}
        setSortAscending={setSortAscending}
        filterMaxPrice={filterMaxPrice}
        setFilterMaxPrice={setFilterMaxPrice}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
      />

      {/* Kort */}
      <main className={`region-card ${region.isFavorite ? "favorite" : ""}`}>
        <h2>{region.name}</h2>
        <p>
          Pris per kvadratmeter: <strong>{region.pricePerSqm.toLocaleString("no-NO")}</strong> kr
        </p>
        <button
          onClick={() => toggleFavoriteRegion(region.code)}
          className="favorite-button"
        >
          {region.isFavorite ? "★" : "☆"}
        </button>
      </main>

      {/* Navigasjon */}
      <footer className="navigation">
        <button className="nav-button" onClick={goPrev} disabled={currentIndex === 0}>
          ← Forrige
        </button>

        <select className="nav-select" value={currentIndex} onChange={(e) => jumpTo(Number(e.target.value))}>
          {filteredData.map((r, idx) => (
            <option key={r.code} value={idx}>
              {r.name}
            </option>
          ))}
        </select>

        <button className="nav-button" onClick={goNext} disabled={currentIndex === filteredData.length - 1}>
          Neste →
        </button>
      </footer>
    </div>
  );
};

export default BoligPrisHeatmap;
