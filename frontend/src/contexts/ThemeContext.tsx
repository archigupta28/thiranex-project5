import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemeId =
  | "default"
  | "clean-light"
  | "eye-comfort"
  | "macos"
  | "coffee"
  | "soft-dark"
  | "warm-night"
  | "vscode"
  | "terminal"
  | "turbo-c";

export type ThemeDefinition = {
  id: ThemeId;
  name: string;
  mode: "light" | "dark";
  description: string;
  colors: {
    bg: string;
    surface: string;
    surface2: string;
    sidebar: string;
    header: string;
    border: string;
    text: string;
    muted: string;
    primary: string;
    primaryHover: string;
    primarySoft: string;
  };
};

export const POSNIC_THEMES: ThemeDefinition[] = [
  {
    id: "default",
    name: "Default",
    mode: "light",
    description: "Official Posnic #506fe4 & #f2f3f7 workspace",
    colors: {
      bg: "#f2f3f7",
      surface: "#ffffff",
      surface2: "#f9faff",
      sidebar: "#ffffff",
      header: "#ffffff",
      border: "#D7DCE5",
      text: "#141d46",
      muted: "#8A98AC",
      primary: "#506fe4",
      primaryHover: "#3a5de1",
      primarySoft: "rgba(80, 111, 228, 0.1)",
    },
  },
  {
    id: "clean-light",
    name: "Clean Light",
    mode: "light",
    description: "Crisp pure white & bright sky blue",
    colors: {
      bg: "#f8fafc",
      surface: "#ffffff",
      surface2: "#f1f5f9",
      sidebar: "#ffffff",
      header: "#ffffff",
      border: "#e2e8f0",
      text: "#0f172a",
      muted: "#64748b",
      primary: "#0284c7",
      primaryHover: "#0369a1",
      primarySoft: "#e0f2fe",
    },
  },
  {
    id: "eye-comfort",
    name: "Eye Comfort",
    mode: "light",
    description: "Warm paper tones for long counter shifts",
    colors: {
      bg: "#f5f0e6",
      surface: "#fdfbf7",
      surface2: "#f0e9dc",
      sidebar: "#fbf8f1",
      header: "#fbf8f1",
      border: "#e2d9c8",
      text: "#292524",
      muted: "#78716c",
      primary: "#b45309",
      primaryHover: "#92400e",
      primarySoft: "#fef3c7",
    },
  },
  {
    id: "macos",
    name: "macOS",
    mode: "light",
    description: "Frosted silver sidebar with Apple blue",
    colors: {
      bg: "#eceef2",
      surface: "#ffffff",
      surface2: "#f5f6f8",
      sidebar: "#f3f4f6",
      header: "#f8f9fa",
      border: "#d8dce3",
      text: "#1d1d1f",
      muted: "#6e6e73",
      primary: "#007aff",
      primaryHover: "#0062cc",
      primarySoft: "#e5f1ff",
    },
  },
  {
    id: "coffee",
    name: "Coffee",
    mode: "light",
    description: "Rich espresso & cream boutique palette",
    colors: {
      bg: "#f4efe9",
      surface: "#fffdf9",
      surface2: "#ede5dc",
      sidebar: "#faf6f0",
      header: "#faf6f0",
      border: "#dfd3c5",
      text: "#2c1e16",
      muted: "#7c6556",
      primary: "#8b4513",
      primaryHover: "#6f360e",
      primarySoft: "#f5e6d8",
    },
  },
  {
    id: "soft-dark",
    name: "Soft Dark",
    mode: "dark",
    description: "Easy-on-eyes slate dark mode",
    colors: {
      bg: "#0f172a",
      surface: "#1e293b",
      surface2: "#162032",
      sidebar: "#111827",
      header: "#1e293b",
      border: "#334155",
      text: "#f1f5f9",
      muted: "#94a3b8",
      primary: "#6366f1",
      primaryHover: "#818cf8",
      primarySoft: "rgba(99, 102, 241, 0.16)",
    },
  },
  {
    id: "warm-night",
    name: "Warm Night",
    mode: "dark",
    description: "Deep charcoal with warm amber accents",
    colors: {
      bg: "#181615",
      surface: "#24211f",
      surface2: "#1d1a18",
      sidebar: "#1a1715",
      header: "#24211f",
      border: "#3a3430",
      text: "#f5f0eb",
      muted: "#a89f96",
      primary: "#f59e0b",
      primaryHover: "#fbbf24",
      primarySoft: "rgba(245, 158, 11, 0.16)",
    },
  },
  {
    id: "vscode",
    name: "VS Code",
    mode: "dark",
    description: "Classic Dark+ editor contrast",
    colors: {
      bg: "#1e1e1e",
      surface: "#252526",
      surface2: "#2d2d30",
      sidebar: "#181818",
      header: "#252526",
      border: "#3e3e42",
      text: "#d4d4d4",
      muted: "#858585",
      primary: "#007acc",
      primaryHover: "#1f8ad2",
      primarySoft: "rgba(0, 122, 204, 0.2)",
    },
  },
  {
    id: "terminal",
    name: "Terminal",
    mode: "dark",
    description: "High-contrast matrix black & emerald",
    colors: {
      bg: "#090d0b",
      surface: "#111815",
      surface2: "#16201c",
      sidebar: "#0c120f",
      header: "#111815",
      border: "#1f3329",
      text: "#e2f5ea",
      muted: "#6ee7b7",
      primary: "#10b981",
      primaryHover: "#34d399",
      primarySoft: "rgba(16, 185, 129, 0.16)",
    },
  },
  {
    id: "turbo-c",
    name: "Turbo C",
    mode: "dark",
    description: "Retro navy blue & bright cyan/yellow",
    colors: {
      bg: "#000055",
      surface: "#000080",
      surface2: "#00006b",
      sidebar: "#000044",
      header: "#000080",
      border: "#1a3a9c",
      text: "#ffffff",
      muted: "#93c5fd",
      primary: "#06b6d4",
      primaryHover: "#22d3ee",
      primarySoft: "rgba(6, 182, 212, 0.2)",
    },
  },
];

type ThemeContextValue = {
  theme: ThemeDefinition;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  themes: ThemeDefinition[];
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = "kapdaghar-theme-id";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    return POSNIC_THEMES.some((t) => t.id === saved) ? saved! : "default";
  });

  const theme =
    POSNIC_THEMES.find((t) => t.id === themeId) ?? POSNIC_THEMES[0];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme.id);
    const root = document.documentElement;
    root.setAttribute("data-theme", theme.id);
    root.setAttribute("data-theme-mode", theme.mode);

    root.style.setProperty("--pos-bg", theme.colors.bg);
    root.style.setProperty("--pos-surface", theme.colors.surface);
    root.style.setProperty("--pos-surface-2", theme.colors.surface2);
    root.style.setProperty("--pos-sidebar", theme.colors.sidebar);
    root.style.setProperty("--pos-header", theme.colors.header);
    root.style.setProperty("--pos-border", theme.colors.border);
    root.style.setProperty("--pos-text", theme.colors.text);
    root.style.setProperty("--pos-muted", theme.colors.muted);
    root.style.setProperty("--pos-primary", theme.colors.primary);
    root.style.setProperty("--pos-primary-hover", theme.colors.primaryHover);
    root.style.setProperty("--pos-primary-soft", theme.colors.primarySoft);

    // Official Posnic CSS variables from design.md
    root.style.setProperty("--theme-primary-color", theme.colors.primary);
    root.style.setProperty("--theme-primary-hover", theme.colors.primaryHover);
    root.style.setProperty("--theme-card-bg", theme.colors.surface);
    root.style.setProperty("--theme-text-primary", theme.colors.text);
    root.style.setProperty("--theme-text-secondary", theme.colors.muted);
    root.style.setProperty("--theme-text-muted", theme.colors.muted);
    root.style.setProperty("--theme-border-color", theme.colors.border);
    root.style.setProperty("--posnic-header-height", "98px");
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{ theme, themeId, setThemeId, themes: POSNIC_THEMES }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
