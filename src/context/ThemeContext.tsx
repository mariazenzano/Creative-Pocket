import { createContext, useContext, type ReactNode } from "react";
import { useColorScheme } from "react-native";

import { darkColors, lightColors, type AppColors } from "@/constants/colors";

type ThemeContextType = {
  colors: AppColors;
  colorScheme: "light" | "dark";
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const deviceColorScheme = useColorScheme();

  const colorScheme = deviceColorScheme === "light" ? "light" : "dark";

  const colors = colorScheme === "light" ? lightColors : darkColors;

  return (
    <ThemeContext.Provider
      value={{
        colors,
        colorScheme,
        isDark: colorScheme === "dark",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useAppTheme debe utilizarse dentro de ThemeProvider.");
  }

  return context;
}
