// Importer React og nødvendige hooks
import React, { useEffect, useState } from "react";

// Importer TypeScript type for regiondata
import type { RegionData } from "../utils/types";

// Importer funksjon for å hente data fra API
import { fetchRegionData } from "../api/fetch";

// Importer funksjoner for favoritter
import { loadFavorites, toggleFavorite } from "../utils/favorites";

// Importer sorteringsfunksjon
import { sortData } from "../utils/sort";

// Importer Header-komponent med filter og sorteringskontroller
import Header from "./Header";

// Importer funksjon for filtrering
import { applyFilters } from "../utils/filtrering";

// Importer React Query hook
import { useQuery } from "@tanstack/react-query";

// Import bilder for regioner
import oslo from "../images/oslo.jpg";
import stavanger from "../images/stavanger.avif";
import trondheim from "../images/trondheim.jpg";
import bergen from "../images/bergen.jpg";

/**
 * Objekt med bilde og ekstra beskrivelse for hver region
 */
const regionContent: Record<string, { img: string; description: string }> = {
  Oslo: { img: oslo, description: "Hovedstaden i Norge" },
  Stavanger: { img: stavanger, description: "Oljehovedstad på Vestlandet" },
  "Trondheim - Tråante": { img: trondheim, description: "Trondheim!!" },
  Bergen: { img: bergen, description: "Vestlandets perle" },
};

/**
 * Funksjon som returnerer bilde og beskrivelse for en region
 * - Forsøker eksakt match først
 * - Forsøker delvis match hvis eksakt match ikke finnes
 * - Returnerer fallback (Oslo) hvis ingen match
 */
const getRegionContent = (regionName: string) => {
  // Eksakt match
  if (regionContent[regionName]) return regionContent[regionName];

  // Delvis match (for eksempel "Trondheim" matcher "Trondheim - Tråante")
  const matchedKey = Object.keys(regionContent).find((key) =>
    regionName.toLowerCase().includes(key.toLowerCase())
  );
  if (matchedKey) return regionContent[matchedKey];

  // Fallback
  return { img: oslo, description: "" };
};

// Hovedkomponent
const BoligPrisHeatmap: React.FC = () => {
  // State for favoritter (Set for rask lookup)
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // State for hvilken region som vises (indeks i filtrert liste)
  const [currentIndex, setCurrentIndex] = useState(0);

  // State for sorteringsrekkefølge (true = stigende)
  const [sortAscending, setSortAscending] = useState(true);

  // State for makspris filter
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null);

  // State for å vise kun favoritter
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Hent data fra API med React Query
  const {
    data: rawData = [], // Default til tom array hvis data undefined
    isLoading, // true mens data hentes
    isError, // true hvis det oppstår feil
    error, // feilobjekt
  } = useQuery<RegionData[]>({
    queryKey: ["regions"], // Unik nøkkel for caching
    queryFn: fetchRegionData, // Funksjon som henter data
  });

  // Legg til isFavorite property basert på favoritter
  const data = rawData.map((r) => ({
    ...r,
    isFavorite: favorites.has(r.code),
  }));

  // Filtrer og sorter data
  const filteredData = sortData(
    applyFilters(data, { maxPrice: filterMaxPrice, showFavoritesOnly }),
    sortAscending
  );

  // Hvis filtrert liste har færre elementer enn currentIndex, juster index
  useEffect(() => {
    if (currentIndex >= filteredData.length) {
      setCurrentIndex(Math.max(filteredData.length - 1, 0));
    }
  }, [filteredData, currentIndex]);

  // Last inn favoritter fra localStorage ved mount
  useEffect(() => {
    const fav = loadFavorites();
    setFavorites(fav);
  }, []);

  // Toggle favorittstatus for en region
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

  // Navigasjon til forrige region
  const goPrev = () => currentIndex > 0 && setCurrentIndex(currentIndex - 1);

  // Navigasjon til neste region
  const goNext = () =>
    currentIndex < filteredData.length - 1 &&
    setCurrentIndex(currentIndex + 1);

  // Hopp til spesifikk region via select
  const jumpTo = (idx: number) => setCurrentIndex(idx);

  // Hent region som skal vises basert på currentIndex
  const region = filteredData[currentIndex] ?? null;

  // Hent bilde og beskrivelse for regionen
  const content = region ? getRegionContent(region.name) : { img: oslo, description: "" };

  // JSX return
  return (
    <div className="app-container">
      {/* Header med sortering og filter */}
      <Header
        sortAscending={sortAscending}
        setSortAscending={setSortAscending}
        filterMaxPrice={filterMaxPrice}
        setFilterMaxPrice={setFilterMaxPrice}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
      />

      {/* Håndtering av loading, error eller visning av region */}
      {isLoading ? (
        <main style={{ textAlign: "center", padding: "2rem" }}>Laster data...</main>
      ) : isError ? (
        <main style={{ textAlign: "center", padding: "2rem", color: "red" }}>
          Feil ved henting av data: {String(error)}
        </main>
      ) : region ? (
        <main className={`region-card ${region.isFavorite ? "favorite" : ""}`}>
          {/* Regionens navn */}
          <h2>{region.name}</h2>

          {/* Pris per kvadratmeter */}
          <p>
            Pris per kvadratmeter:{" "}
            <strong>{region.pricePerSqm.toLocaleString("no-NO")}</strong> kr
          </p>

          {/* Favorittknapp */}
          <button
            onClick={() => toggleFavoriteRegion(region.code)}
            className="favorite-button"
          >
            {region.isFavorite ? "★" : "☆"}
          </button>

          {/* Regionens bilde */}
          <div className="image-container">
            <img src={content.img} alt={region.name} />
          </div>

          {/* Beskrivelse */}
          {content.description && <p>{content.description}</p>}
        </main>
      ) : (
        // Vis melding hvis ingen data etter filter
        <main style={{ textAlign: "center", padding: "2rem" }}>
          Ingen data å vise etter filter.
        </main>
      )}

      {/* Navigasjon nederst */}
      <footer className="navigation">
        {/* Forrige knapp */}
        <button
          className="nav-button"
          onClick={goPrev}
          disabled={currentIndex === 0}
        >
          ← Forrige
        </button>

        {/* Velg region via dropdown */}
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

        {/* Neste knapp */}
        <button
          className="nav-button"
          onClick={goNext}
          disabled={currentIndex === filteredData.length - 1 || filteredData.length === 0}
        >
          Neste →
        </button>
      </footer>
    </div>
  );
};

// Eksporter komponent
export default BoligPrisHeatmap;
