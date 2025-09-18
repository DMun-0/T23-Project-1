// storage.ts
export const Storage = {
    set: (key: string, value: any) => {
      localStorage.setItem(key, JSON.stringify(value));
    },
    get: (key: string) => {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    },
    remove: (key: string) => {
      localStorage.removeItem(key);
    },
    clear: () => {
      localStorage.clear();
    },
  }

  
const SHOW_FAVORITES_KEY = "showFavoritesOnly";

export function loadShowFavoritesOnly(): boolean {
  const value = localStorage.getItem(SHOW_FAVORITES_KEY);
  return value === "true"; // lagres som string
}

export function saveShowFavoritesOnly(value: boolean) {
  localStorage.setItem(SHOW_FAVORITES_KEY, value.toString());
} 