import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

type Props = {
  label: string;
  onPress: () => void;
  icon?: ReactNode;
};

export default function SocialButton({ label, onPress, icon }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <View aria-hidden accessibilityElementsHidden>
        {icon ?? <Text style={styles.googleMark}>G</Text>}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    minHeight: theme.sizes.touchTarget,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.textMuted,
  },
  pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
  googleMark: {
    color: "#4285F4",
    fontSize: theme.text.heading,
    fontWeight: "800",
  },
  label: {
    fontSize: theme.text.heading,
    fontWeight: "bold",
    color: theme.colors.text,
  },
});
