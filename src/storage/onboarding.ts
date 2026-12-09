import AsyncStorage from "@react-native-async-storage/async-storage";

export type OnboardingStatus = "completed" | "skipped";

const ONBOARDING_KEY_PREFIX = "@creative-pocket/onboarding";

// La clave se basa en el nombre del usuario porque el inicio con Google
// vuelve a generar el ID en cada sesión, mientras que el nombre se mantiene.
function getOnboardingKey(userName: string): string {
  const normalizedName = userName.trim().toLowerCase();

  return `${ONBOARDING_KEY_PREFIX}/${encodeURIComponent(normalizedName)}`;
}

// Consultar si el usuario ya completó o saltó el onboarding
export async function getOnboardingStatus(
  userName: string,
): Promise<OnboardingStatus | null> {
  const saved = await AsyncStorage.getItem(getOnboardingKey(userName));

  if (saved === "completed" || saved === "skipped") {
    return saved;
  }

  return null;
}

export async function hasFinishedOnboarding(
  userName: string,
): Promise<boolean> {
  return (await getOnboardingStatus(userName)) !== null;
}

// Guardar que el usuario completó o saltó el onboarding
export async function saveOnboardingStatus(
  userName: string,
  status: OnboardingStatus,
): Promise<void> {
  await AsyncStorage.setItem(getOnboardingKey(userName), status);
}
