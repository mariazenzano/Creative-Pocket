import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useAppTheme } from "../../context/ThemeContext";

type Props = { title: string; onBack: () => void };

export default function QuizHeader({ title, onBack }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <Animated.View entering={FadeInDown.duration(300)} style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Volver a cursos"
        onPress={onBack}
        hitSlop={8}
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
      >
        <Ionicons name="arrow-back" size={19} color={colors.primarySoft} />
      </Pressable>

      <Text numberOfLines={1} style={styles.title}>
        {title}
      </Text>
    </Animated.View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    header: {
      position: "relative",
      minHeight: 54,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 22,
    },
    backButton: {
      width: 34,
      height: 34,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    title: {
      position: "absolute",
      left: 58,
      right: 58,
      color: colors.text,
      fontSize: 18,
      fontWeight: "600",
      textAlign: "center",
    },
    pressed: {
      opacity: 0.7,
      transform: [{ scale: 0.94 }],
    },
  });
}
