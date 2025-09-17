// favourites.tsx
const STORAGE_KEY = "boligpris_favorites"; // Nøkkel brukt i localStorage

// Laster favoritter fra localStorage
export function loadFavorites(): Set<string> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY); // Hent lagrede data
    if (!stored) return new Set(); // Returner tom liste hvis ingenting finnes
    const favArray: string[] = JSON.parse(stored); // Parse JSON til array
    return new Set(favArray); // Konverter til Set
  } catch {
    return new Set(); // Returner tom ved feil
  }
}

// Lagrer favoritter tilbake til localStorage
export function saveFavorites(favorites: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favorites))); // Konverter Set til array og lagre
}

// Veksler favorittstatus for en region
export function toggleFavorite(code: string, currentFavorites: Set<string>): { updated: Set<string>; isEmpty: boolean }{
  const updated = new Set(currentFavorites); // Lag kopi av gjeldende favoritter
  if (updated.has(code)) {
    updated.delete(code); // Fjern hvis den finnes
  } else {
    updated.add(code); // Legg til hvis ikke finnes
  }
  saveFavorites(updated); // Lagre oppdatert liste
  return { updated, isEmpty: updated.size === 0 }; // Returner ny liste
}// Toggle favorittstatus, returner oppdatert set og om listen er tom


