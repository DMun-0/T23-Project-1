import React, { useEffect, useState } from "react";

// Importing the RegionData type for TypeScript type safety
import type { RegionData } from "../utils/types";

// Importing our data fetching function
import { fetchRegionData } from "../api/fetch";

// Importing functions to handle favorites logic
import { loadFavorites, toggleFavorite } from "../utils/favorites";

// Importing sorting function
import { sortData } from "../utils/sort";

// Importing our Header component
import Header from "./Header";

// Importing filtering utility
import { applyFilters } from "../utils/filtrering";

// Importing TanStack Query (React Query)
import { useQuery } from "@tanstack/react-query";

// Main component
const BoligPrisHeatmap: React.FC = () => {
  // State to keep track of favorite regions
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // UI state: track selected region index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sorting: true = ascending
  const [sortAscending, setSortAscending] = useState(true);

  // Filtering: max price filter
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null);

  // Filtering: show only favorites toggle
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // ✅ TanStack Query: fetch data using useQuery
  const {
    data: rawData = [], // default to empty array if undefined
    isLoading,
    isError,
    error,
  } = useQuery<RegionData[]>({
    queryKey: ["regions"], // Unique key for caching/querying
    queryFn: fetchRegionData, // Our async fetch function
  });

  // 🌟 Enrich data with 'isFavorite' field
  const data = rawData.map((r) => ({
    ...r,
    isFavorite: favorites.has(r.code), // Add isFavorite from Set
  }));

  // 🔍 Apply filtering and sorting
  const filteredData = sortData(
    applyFilters(data, {
      maxPrice: filterMaxPrice,
      showFavoritesOnly,
    }),
    sortAscending
  );

  // 🧭 Adjust index if it's out of range after filtering
  useEffect(() => {
    if (currentIndex >= filteredData.length) {
      setCurrentIndex(Math.max(filteredData.length - 1, 0));
    }
  }, [filteredData, currentIndex]);

  // 💾 Load favorites from localStorage on mount
  useEffect(() => {
    const fav = loadFavorites();
    setFavorites(fav);
  }, []);

  // ⭐ Toggle favorite status for a region
  const toggleFavoriteRegion = (code: string) => {
    const { updated } = toggleFavorite(code, favorites);
    setFavorites(updated);
  };

  // 👈 Navigate to previous region
  const goPrev = () => currentIndex > 0 && setCurrentIndex(currentIndex - 1);

  // 👉 Navigate to next region
  const goNext = () =>
    currentIndex < filteredData.length - 1 &&
    setCurrentIndex(currentIndex + 1);

  // 🧭 Jump directly to a region
  const jumpTo = (idx: number) => setCurrentIndex(idx);

  // 📍 Get the current region based on index
  const region = filteredData[currentIndex] ?? null;

  return (
    <div className="app-container">
      {/* Header with sorting/filtering controls */}
      <Header
        sortAscending={sortAscending}
        setSortAscending={setSortAscending}
        filterMaxPrice={filterMaxPrice}
        setFilterMaxPrice={setFilterMaxPrice}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
      />

      {/* Show loading or error state */}
      {isLoading ? (
        <main style={{ textAlign: "center", padding: "2rem" }}>
          Laster data...
        </main>
      ) : isError ? (
        <main style={{ textAlign: "center", padding: "2rem", color: "red" }}>
          Feil ved henting av data: {String(error)}
        </main>
      ) : (
        <main className={`region-card ${region?.isFavorite ? "favorite" : ""}`}>
          {region ? (
            <>
              <h2>{region.name}</h2>
              <p>
                Pris per kvadratmeter:{" "}
                <strong>{region.pricePerSqm.toLocaleString("no-NO")}</strong> kr
              </p>
              <button
                onClick={() => toggleFavoriteRegion(region.code)}
                className="favorite-button"
              >
                {region.isFavorite ? "★" : "☆"}
              </button>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              Ingen data å vise etter filter.
            </div>
          )}
        </main>
      )}

      {/* Navigation footer */}
      <footer className="navigation">
        <button
          className="nav-button"
          onClick={goPrev}
          disabled={currentIndex === 0}
        >
          ← Forrige
        </button>
        <select
          className="nav-select"
          value={currentIndex}
          onChange={(e) => jumpTo(Number(e.target.value))}
          disabled={filteredData.length === 0}
        >
          {filteredData.map((r, idx) => (
            <option key={r.code} value={idx}>
              {r.name}
            </option>
          ))}
        </select>
        <button
          className="nav-button"
          onClick={goNext}
          disabled={
            currentIndex === filteredData.length - 1 ||
            filteredData.length === 0
          }
        >
          Neste →
        </button>
      </footer>
    </div>
  );
};

export default BoligPrisHeatmap;
