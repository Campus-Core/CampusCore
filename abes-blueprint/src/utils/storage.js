const bookmarkKey = "abes-blueprint-bookmarks";
const themeKey = "abes-blueprint-theme";

export const getBookmarks = () => {
  try {
    return JSON.parse(localStorage.getItem(bookmarkKey)) || [];
  } catch {
    return [];
  }
};

export const setBookmarks = (bookmarks) => {
  localStorage.setItem(bookmarkKey, JSON.stringify(bookmarks));
  window.dispatchEvent(new CustomEvent("bookmarks:changed", { detail: bookmarks }));
};

export const toggleBookmark = (resourceId) => {
  const current = getBookmarks();
  const next = current.includes(resourceId)
    ? current.filter((id) => id !== resourceId)
    : [...current, resourceId];
  setBookmarks(next);
  return next;
};

export const getTheme = () => localStorage.getItem(themeKey) || "dark";

export const setTheme = (theme) => {
  localStorage.setItem(themeKey, theme);
  document.documentElement.dataset.theme = theme;
};
