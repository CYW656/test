const THEME_KEY = "finance_theme";
export type ThemeName = "sky" | "cream";

export function getTheme(): ThemeName {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "cream") return "cream";
  return "sky";
}

export function applyTheme(theme: ThemeName) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
}
