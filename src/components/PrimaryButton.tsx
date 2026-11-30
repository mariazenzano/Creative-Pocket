import { Pressable, StyleSheet, Text } from "react-native";
import { theme } from "../constants/theme";

type Props = { label: string; onPress: () => void };

export default function PrimaryButton({ label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    backgroundColor: "#AD43CA",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.max1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: theme.sizes.touchTarget,
  },
  pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
  label: {
    fontSize: theme.text.body,
    fontWeight: "500",
    color: theme.colors.text,
  },
});
