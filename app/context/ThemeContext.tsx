"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type Theme = "dark" | "light" | "night" | "sepia";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  colors: {
    bg: string;
    cardBg: string;
    text: string;
    subText: string;
    border: string;
    navBg: string;
    inputBg: string;
  };
}

const themeColors: Record<Theme, ThemeContextType["colors"]> = {
  dark: {
    bg: "#0a0f1e",
    cardBg: "linear-gradient(145deg, #1a2744, #0f172a)",
    text: "#ffffff",
    subText: "#cbd5e1",
    border: "rgba(255,255,255,0.1)",
    navBg: "rgba(10,15,30,0.9)",
    inputBg: "rgba(255,255,255,0.08)",
  },
 light: {
    bg: "#f0f4f8",
    cardBg: "#ffffff",
    text: "#000000",
    subText: "#0f172a",
    border: "rgba(0,0,0,0.12)",
    navBg: "rgba(240,244,248,0.97)",
    inputBg: "rgba(0,0,0,0.05)",
  },
  night: {
    bg: "#050810",
    cardBg: "linear-gradient(145deg, #0d1117, #050810)",
    text: "#e2e8f0",
    subText: "#94a3b8",
    border: "rgba(255,255,255,0.06)",
    navBg: "rgba(5,8,16,0.95)",
    inputBg: "rgba(255,255,255,0.05)",
  },
  sepia: {
    bg: "#f5e6d0",
    cardBg: "#fdf3e0",
    text: "#000000",
    subText: "#1a0a00",
    border: "rgba(0,0,0,0.15)",
    navBg: "rgba(245,230,208,0.97)",
    inputBg: "rgba(0,0,0,0.07)",
  },
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  setTheme: () => {},
  colors: themeColors.dark,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        colors: themeColors[theme],
      }}
    >
      <div
        style={{
          background: themeColors[theme].bg,
          minHeight: "100vh",
          transition: "all 0.3s ease",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);