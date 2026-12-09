import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text } from "react-native";

import { touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

type Props = {
  onPress: () => void;
};

export default function ClearNotificationsButton({ onPress }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Borrar todas las notificaciones"
      accessibilityHint="Elimina todas las notificaciones guardadas"
      accessible={true}
      hitSlop={touchSlop(48, 36)}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons
        name="trash-outline"
        size={15}
        color={colors.text}
        accessible={false}
      />

      <Text style={styles.label} accessible={false}>
        Borrar
      </Text>
    </Pressable>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    button: {
      minHeight: 36,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 7,
      paddingHorizontal: 14,
      borderRadius: 8,
      backgroundColor: colors.buttonPrimary,
    },
    label: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "700",
    },
    pressed: {
      opacity: 0.72,
    },
  });
}
