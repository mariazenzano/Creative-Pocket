import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { darkColors, lightColors, type AppColors } from "@/constants/colors";
import {
    loadThemePreference,
    saveThemePreference,
    type ThemePreference,
} from "@/storage/theme";
import { useColorScheme } from "react-native";

type ThemeContextType = {
  colors: AppColors;
  colorScheme: "light" | "dark";
  isDark: boolean;
  themePreference: ThemePreference;
  setThemePreference: (preference: ThemePreference) => Promise<void>;
  isThemeLoaded: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const deviceColorScheme = useColorScheme();

  const [themePreference, setThemePreferenceState] =
    useState<ThemePreference>("system");

  const [isThemeLoaded, setIsThemeLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function initializeTheme() {
      try {
        const savedPreference = await loadThemePreference();

        if (isMounted) {
          setThemePreferenceState(savedPreference);
        }
      } catch (error) {
        console.warn("No se pudo cargar la preferencia de tema:", error);
      } finally {
        if (isMounted) {
          setIsThemeLoaded(true);
        }
      }
    }

    void initializeTheme();

    return () => {
      isMounted = false;
    };
  }, []);

  async function updateThemePreference(
    preference: ThemePreference,
  ): Promise<void> {
    setThemePreferenceState(preference);
    await saveThemePreference(preference);
  }

  const colorScheme =
    themePreference === "system"
      ? deviceColorScheme === "light"
        ? "light"
        : "dark"
      : themePreference;

  const colors = colorScheme === "light" ? lightColors : darkColors;

  return (
    <ThemeContext.Provider
      value={{
        colors,
        colorScheme,
        isDark: colorScheme === "dark",
        themePreference,
        setThemePreference: updateThemePreference,
        isThemeLoaded,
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
