import { Pressable, StyleSheet, Text } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";
import { theme } from "../constants/theme";

type Props = {
  label: string;
  onPress: () => void;
};

export default function PrimaryButton({ label, onPress }: Props) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.buttonPrimary },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.max1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: theme.sizes.touchTarget,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  label: {
    fontSize: theme.text.body,
    fontWeight: "500",
  },
});
