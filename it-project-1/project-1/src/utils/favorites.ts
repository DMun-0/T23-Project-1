const STORAGE_KEY = 'boligpris_favorites';

/**
 * Laster favoritter fra localStorage
 */
export function loadFavorites(): Set<string> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
}

/**
 * Lagrer favoritter til localStorage
 */
export function saveFavorites(favorites: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favorites)));
}

/**
 * Veksler favorittstatus for en region
 * @param code Regionens kode
 * @param current Gjeldende sett med favoritter
 * @returns Oppdatert sett og om listen er tom
 */
export function toggleFavorite(
  code: string,
  current: Set<string>
): { updated: Set<string>; isEmpty: boolean } {
  const updated = new Set(current);
  if (updated.has(code)) {
    updated.delete(code);
  } else {
    updated.add(code);
  }
  saveFavorites(updated);
  return { updated, isEmpty: updated.size === 0 };
}
