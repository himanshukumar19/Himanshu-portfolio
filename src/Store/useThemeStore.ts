import { create } from "zustand";
import type { Theme, ThemeStore } from "../Types";

let transitionTimer: number | undefined;

const getPreferredTheme = (): Theme => {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "dark";
  }
};

export const useThemeStore = create<ThemeStore>((set, get) => ({
  theme: getPreferredTheme(),

  initializeTheme: () => {
    const theme = getPreferredTheme();
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    set({ theme });
  },

  toggleTheme: () => {
    const newTheme: Theme = get().theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    if (transitionTimer !== undefined) {
      window.clearTimeout(transitionTimer);
    }
    root.classList.add("theme-transition");
    transitionTimer = window.setTimeout(() => {
      root.classList.remove("theme-transition");
      transitionTimer = undefined;
    }, 260);

    root.classList.toggle("dark", newTheme === "dark");
    root.style.colorScheme = newTheme;

    try {
      localStorage.setItem("theme", newTheme);
    } catch {
      // Ignore storage quota / privacy mode errors.
    }

    set({ theme: newTheme });
  },
}));
