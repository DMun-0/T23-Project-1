// storage.ts
export const Storage = {
  set: <T>(key: string, value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  get: <T>(key: string): T | null => {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : null;
  },
  remove: (key: string) => {
    localStorage.removeItem(key);
  },
  clear: () => {
    localStorage.clear();
  },
};

const SHOW_FAVORITES_KEY = 'showFavoritesOnly';

export function loadShowFavoritesOnly(): boolean {
  const value = localStorage.getItem(SHOW_FAVORITES_KEY);
  return value === 'true'; // lagres som string
}

export function saveShowFavoritesOnly(value: boolean) {
  localStorage.setItem(SHOW_FAVORITES_KEY, value.toString());
}
