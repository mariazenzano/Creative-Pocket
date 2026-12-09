import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
    Alert,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import NotificationSettingsModal from "@/components/notification/NotificationSettingsModal";
import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import type { ThemePreference } from "@/storage/theme";

const PRIVACY_URL =
  "https://mariazenzano.github.io/Creative-Pocket/privacidad.html";

const DELETE_ACCOUNT_URL =
  "https://mariazenzano.github.io/Creative-Pocket/eliminar-cuenta.html";

const themeOptions: {
  value: ThemePreference;
  label: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    value: "system",
    label: "Automático",
    description: "Seguir la configuración de tu dispositivo",
    icon: "phone-portrait-outline",
  },
  {
    value: "light",
    label: "Claro",
    description: "Utilizar siempre el tema claro",
    icon: "sunny-outline",
  },
  {
    value: "dark",
    label: "Oscuro",
    description: "Utilizar siempre el tema oscuro",
    icon: "moon-outline",
  },
];

export default function SettingsScreen() {
  const { colors, themePreference, setThemePreference } = useAppTheme();
  const [reminderVisible, setReminderVisible] = useState(false);

  const styles = createStyles(colors);

  async function handleThemeChange(preference: ThemePreference) {
    try {
      await setThemePreference(preference);
    } catch {
      Alert.alert(
        "No se pudo guardar",
        "No fue posible guardar tu preferencia de apariencia.",
      );
    }
  }

  async function openExternalPage(url: string) {
    try {
      const urlWithTheme = `${url}?theme=${themePreference}`;
      await Linking.openURL(urlWithTheme);
    } catch {
      Alert.alert(
        "No se pudo abrir la página",
        "Comprueba tu conexión e inténtalo nuevamente.",
      );
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Ajustes</Text>
          <Text style={styles.subtitle}>
            Personaliza tu experiencia en Creative Pocket.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>APARIENCIA</Text>

          <View style={styles.card}>
            {themeOptions.map((option, index) => {
              const isSelected = themePreference === option.value;

              return (
                <Pressable
                  key={option.value}
                  style={[
                    styles.themeOption,
                    index !== themeOptions.length - 1 && styles.optionBorder,
                  ]}
                  onPress={() => handleThemeChange(option.value)}
                  accessibilityRole="radio"
                  accessibilityLabel={`Apariencia: ${option.label}`}
                  accessibilityHint={option.description}
                  accessibilityState={{ checked: isSelected }}
                >
                  <View style={styles.optionIcon}>
                    <Ionicons
                      name={option.icon}
                      size={21}
                      color={colors.primary}
                    />
                  </View>

                  <View style={styles.optionInfo}>
                    <Text style={styles.optionTitle}>{option.label}</Text>
                    <Text style={styles.optionDescription}>
                      {option.description}
                    </Text>
                  </View>

                  <Ionicons
                    name={isSelected ? "radio-button-on" : "radio-button-off"}
                    size={21}
                    color={isSelected ? colors.primary : colors.textMuted}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NOTIFICACIONES</Text>

          <Pressable
            style={styles.actionCard}
            onPress={() => setReminderVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Recordatorios"
            accessibilityHint="Configura tus avisos de aprendizaje"
          >
            <View style={styles.optionIcon}>
              <Ionicons
                name="notifications-outline"
                size={21}
                color={colors.primary}
              />
            </View>

            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Recordatorios</Text>
              <Text style={styles.optionDescription}>
                Configura tus avisos de aprendizaje.
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PRIVACIDAD Y CUENTA</Text>

          <Pressable
            style={styles.actionCard}
            onPress={() => openExternalPage(PRIVACY_URL)}
            accessibilityRole="link"
            accessibilityLabel="Política de privacidad"
            accessibilityHint="Se abre en el navegador"
          >
            <View style={styles.optionIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={21}
                color={colors.primary}
              />
            </View>

            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Política de privacidad</Text>
              <Text style={styles.optionDescription}>
                Consulta cómo se gestionan tus datos.
              </Text>
            </View>

            <Ionicons name="open-outline" size={19} color={colors.textMuted} />
          </Pressable>

          <Pressable
            style={styles.actionCard}
            onPress={() => openExternalPage(DELETE_ACCOUNT_URL)}
            accessibilityRole="link"
            accessibilityLabel="Eliminar mi cuenta"
            accessibilityHint="Se abre en el navegador la información para solicitar la eliminación"
          >
            <View style={styles.optionIcon}>
              <Ionicons
                name="person-remove-outline"
                size={21}
                color={colors.error}
              />
            </View>

            <View style={styles.optionInfo}>
              <Text style={[styles.optionTitle, styles.deleteText]}>
                Eliminar mi cuenta
              </Text>
              <Text style={styles.optionDescription}>
                Consulta cómo solicitar la eliminación de tu cuenta.
              </Text>
            </View>

            <Ionicons name="open-outline" size={19} color={colors.textMuted} />
          </Pressable>
        </View>
      </ScrollView>

      <NotificationSettingsModal
        visible={reminderVisible}
        onClose={() => setReminderVisible(false)}
      />
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: theme.spacing.lg,
      paddingBottom: theme.spacing.xl,
      gap: 26,
    },
    header: {
      gap: 6,
    },
    title: {
      color: colors.text,
      fontSize: 26,
      fontWeight: "800",
    },
    subtitle: {
      color: colors.textMuted,
      fontSize: 13,
    },
    section: {
      gap: 12,
    },
    sectionTitle: {
      color: colors.textMuted,
      fontSize: 12,
      fontWeight: "700",
      letterSpacing: 1,
    },
    card: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 18,
      paddingHorizontal: 14,
    },
    themeOption: {
      minHeight: 72,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingVertical: 12,
    },
    optionBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    actionCard: {
      minHeight: 76,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      padding: 14,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 18,
    },
    optionIcon: {
      width: 40,
      height: 40,
      borderRadius: 13,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceMuted,
    },
    optionInfo: {
      flex: 1,
      gap: 4,
    },
    optionTitle: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "600",
    },
    optionDescription: {
      color: colors.textMuted,
      fontSize: 12,
    },
    deleteText: {
      color: colors.error,
    },
  });
}
