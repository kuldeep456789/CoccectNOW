import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "light" | "dark";

export interface AppThemeConfig {
  mode: ThemeMode;
  accent: string;
  font: string;
}

interface ThemeContextType {
  theme: ThemeMode;
  accent: string;
  font: string;
  setTheme: (theme: ThemeMode) => void;
  applyThemeConfig: (config: AppThemeConfig) => void;
}

const DEFAULT_ACCENT = "#005ab4";
const DEFAULT_FONT   = "Inter";

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  accent: DEFAULT_ACCENT,
  font: DEFAULT_FONT,
  setTheme: () => {},
  applyThemeConfig: () => {},
});

/** Load a Google Font <link> tag dynamically. */
function loadGoogleFont(fontName: string) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@300;400;500;600;700;800&display=swap`;
  const id = "gf-app-font";
  let link = document.getElementById(id) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  link.href = url;
}

/**
 * Theme provider that persists mode, accent colour, and font to localStorage.
 * Applies CSS custom properties on the document root for global use.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() =>
    (localStorage.getItem("theme") as ThemeMode) || "dark"
  );
  const [accent, setAccent] = useState(() =>
    localStorage.getItem("accent") || DEFAULT_ACCENT
  );
  const [font, setFont] = useState(() =>
    localStorage.getItem("font") || DEFAULT_FONT
  );

  // Sync dark class + CSS vars whenever any value changes
  useEffect(() => {
    const root = document.documentElement;

    // Dark mode class (Tailwind)
    root.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);

    // Accent colour as CSS custom property
    root.style.setProperty("--accent", accent);
    root.style.setProperty("--accent-glow", accent + "66");
    localStorage.setItem("accent", accent);

    // Font-family
    root.style.setProperty("--font-sans", `'${font}', sans-serif`);
    document.body.style.fontFamily = `'${font}', sans-serif`;
    loadGoogleFont(font);
    localStorage.setItem("font", font);
  }, [mode, accent, font]);

  const applyThemeConfig = ({ mode: m, accent: a, font: f }: AppThemeConfig) => {
    setMode(m);
    setAccent(a);
    setFont(f);
  };

  return (
    <ThemeContext.Provider value={{ theme: mode, accent, font, setTheme: setMode, applyThemeConfig }}>
      {children}
    </ThemeContext.Provider>
  );
}

/** Hook to access the current theme, accent, font and setters. */
export const useTheme = () => useContext(ThemeContext);
