import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

type Props = { text: string; linkLabel: string; onPress: () => void };

export default function InlineLink({ text, linkLabel, onPress }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.text}>{text}</Text>
      <Pressable
        accessibilityRole="button"
        hitSlop={12}
        onPress={onPress}
        style={styles.pressable}
      >
        <Text style={styles.link}>{linkLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  pressable: {
    minHeight: theme.sizes.touchTarget,
    justifyContent: "center",
  },
  text: { fontSize: theme.text.body, color: theme.colors.textMuted },
  link: {
    fontSize: theme.text.body,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
});
