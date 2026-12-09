import { LuCircleArrowLeft } from "react-icons/lu";
import { Pressable, StyleSheet, View } from "react-native";

import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

type Props = {
  onPress: () => void;
};

export default function BackButton({ onPress }: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.contenedor}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Regresar"
        style={({ pressed }) => [styles.flecha, pressed && styles.pressed]}
      >
        <LuCircleArrowLeft size={45} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: "100%",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingLeft: 0,
    paddingVertical: theme.spacing.md,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  flecha: {
    padding: 4,
  },
});
