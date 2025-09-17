const STORAGE_KEY = "boligpris_favorites";

// Laster favoritter fra localStorage
export function loadFavorites(): Set<string> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return new Set();
    return new Set(JSON.parse(stored));
  } catch {
    return new Set();
  }
}

// Lagrer favoritter til localStorage
export function saveFavorites(favorites: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favorites)));
}

// Veksler favorittstatus
export function toggleFavorite(code: string, current: Set<string>): Set<string> {
  const updated = new Set(current);
  if (updated.has(code)) {
    updated.delete(code);
  } else {
    updated.add(code);
  }
  saveFavorites(updated);
  return updated;
}
