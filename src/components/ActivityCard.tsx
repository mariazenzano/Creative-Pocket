import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme, touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

type Props = {
  titulo: string;
  icono: string;
};

export default function ActivityCard({ titulo, icono }: Props) {
  const [marcado, setMarcado] = useState(false);

  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.card}>
      <View style={styles.icono}>
        <Text>{icono}</Text>
      </View>

      <Text style={styles.titulo}>{titulo}</Text>

      <Pressable
        onPress={() => setMarcado(!marcado)}
        style={[styles.checkbox, marcado && styles.checkboxMarcado]}
        accessibilityRole="checkbox"
        accessibilityLabel={titulo}
        accessibilityState={{ checked: marcado }}
        hitSlop={touchSlop(20)}
      >
        {marcado && <Text style={styles.check}>✓</Text>}
      </Pressable>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      padding: 14,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.primarySoft,
      borderRadius: 8,
      gap: 20,
    },
    icono: {
      marginRight: 12,
    },
    titulo: {
      color: colors.text,
      fontSize: theme.text.heading,
      flex: 1,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    checkboxMarcado: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    check: {
      color: "#FFFFFF",
      fontSize: 13,
      fontWeight: "bold",
      lineHeight: 17,
    },
  });
}
