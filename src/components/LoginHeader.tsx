import { Image, StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";
import { useAppTheme } from "../context/ThemeContext";

type Props = { isRegistering?: boolean };

export default function LoginHeader({ isRegistering = false }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/conejologin.png")}
        alt="Mascota de Creative Pocket, un conejo"
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title} accessibilityRole="header" aria-level={1}>
        {isRegistering ? "Crea tu cuenta de " : "Ingresa a tu cuenta de "}
        <Text style={styles.brand}>Creative Pocket</Text>
      </Text>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: {
      alignItems: "center",
      gap: theme.spacing.lg,
    },

    logo: {
      width: 80,
      height: 112.7,
    },

    title: {
      fontSize: theme.text.subtitle,
      fontWeight: "600",
      color: colors.textMuted,
      textAlign: "center",
    },

    brand: {
      color: colors.primary,
    },
  });
}
