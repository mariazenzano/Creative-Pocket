import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";
import { theme } from "../constants/theme";

export default function OnboardingHero() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>
        Creative <Text style={styles.destacado}>Pocket</Text>
      </Text>

      <Text style={styles.subtitulo}>
        Descubre las áreas que más te interesan en el diseño
      </Text>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    contenedor: {
      flexDirection: "column",
      gap: 15,
      paddingVertical: theme.spacing.md,
    },
    titulo: {
      fontSize: theme.text.display,
      color: colors.primarySoft,
      fontWeight: "900",
    },
    subtitulo: {
      color: colors.textMuted,
      fontSize: theme.text.subtitle,
      fontWeight: "500",
    },
    destacado: {
      color: colors.secondary,
    },
  });
}
