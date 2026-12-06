import { StyleSheet, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { palette } from "../../constants/colors";
import { useAppTheme } from "../../context/ThemeContext";

type Props = { current: number; total: number };

export default function QuizProgress({ current, total }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Pregunta ${current + 1} de ${total}`}
      style={styles.container}
    >
      {Array.from({ length: total }, (_, index) => (
        <Animated.View
          key={index}
          entering={FadeInDown.delay(index * 45).duration(250)}
          accessible={false}
          style={[
            styles.dot,
            index <= current ? styles.active : styles.inactive,
          ]}
        />
      ))}
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: {
      height: 42,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 7,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    active: {
      backgroundColor: palette.primary[300],
    },
    inactive: {
      backgroundColor: colors.surfaceMuted,
    },
  });
}
