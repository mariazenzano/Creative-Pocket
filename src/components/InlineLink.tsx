import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";
import { useAppTheme } from "../context/ThemeContext";

type Props = {
  text: string;
  linkLabel: string;
  onPress: () => void;
};

export default function InlineLink({ text, linkLabel, onPress }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.row}>
      <Text style={styles.text}>{text}</Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={linkLabel}
        hitSlop={12}
        onPress={onPress}
        style={styles.pressable}
      >
        <Text style={styles.link}>{linkLabel}</Text>
      </Pressable>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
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

    text: {
      fontSize: theme.text.body,
      color: colors.textMuted,
    },

    link: {
      fontSize: theme.text.body,
      fontWeight: "bold",
      color: colors.primary,
    },
  });
}
