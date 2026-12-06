import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemePreference = "system" | "light" | "dark";

const THEME_KEY = "theme-preference";

export async function loadThemePreference(): Promise<ThemePreference> {
  const savedPreference = await AsyncStorage.getItem(THEME_KEY);

  if (
    savedPreference === "system" ||
    savedPreference === "light" ||
    savedPreference === "dark"
  ) {
    return savedPreference;
  }

  return "system";
}

export async function saveThemePreference(
  preference: ThemePreference,
): Promise<void> {
  await AsyncStorage.setItem(THEME_KEY, preference);
}
