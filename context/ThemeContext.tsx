"use client";
import { useTheme as useNextTheme } from "next-themes";
import { createContext, useContext, type ReactNode } from "react";

interface ThemeContextType {
  dark: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextType>({ dark: true, toggle: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme, setTheme } = useNextTheme();
  const dark = resolvedTheme !== "light";
  const toggle = () => setTheme(dark ? "light" : "dark");

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
