import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

import { useAppTheme } from "@/context/ThemeContext";
import Heading from "../common/Heading";

export type Lesson = {
  id: string;
  title: string;
  questions: number;
  progress: number;
  image: string;
};

type LessonCardProps = {
  lesson: Lesson;
  onContinue: (id: string) => void;
};

export default function LessonCard({ lesson, onContinue }: LessonCardProps) {
  const [isPressed, setIsPressed] = useState(false);
  const { colors } = useAppTheme();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(isPressed ? 0.96 : 1) }],
  }));

  return (
    <Animated.View
      style={[
        styles.card,
        { backgroundColor: colors.surfaceElevated },
        animatedStyle,
      ]}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      onTouchCancel={() => setIsPressed(false)}
    >
      <View style={styles.content}>
        <View style={styles.information}>
          <Heading level={3} style={[styles.title, { color: colors.text }]}>
            {lesson.title}
          </Heading>

          <Text style={[styles.questions, { color: colors.textMuted }]}>
            {lesson.questions} preguntas
          </Text>
        </View>

        <View style={styles.progressContainer}>
          <View
            accessibilityRole="progressbar"
            accessibilityLabel={`Progreso de ${lesson.title}`}
            accessibilityValue={{ min: 0, max: 100, now: lesson.progress }}
            style={[
              styles.progressBackground,
              { backgroundColor: colors.surfaceMuted },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  width: `${lesson.progress}%`,
                  backgroundColor: colors.highlight,
                },
              ]}
            />
          </View>

          <Text style={[styles.progressText, { color: colors.textMuted }]}>
            {lesson.progress}%
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Continuar ${lesson.title}`}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: colors.highlight },
            pressed && styles.pressed,
          ]}
          onPress={() => onContinue(lesson.id)}
        >
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </Pressable>
      </View>

      <View
        style={[
          styles.imageContainer,
          { backgroundColor: colors.surfaceMuted },
        ]}
        aria-hidden
      >
        <Text style={styles.imagePlaceholder}>{lesson.image}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 300,
    minHeight: 190,
    borderRadius: 18,
    padding: 15,
    flexDirection: "row",
    gap: 10,
  },

  content: {
    flex: 1,
    justifyContent: "space-between",
    gap: 8,
  },

  information: {
    gap: 7,
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
  },

  questions: {
    fontSize: 12,
  },

  progressContainer: {
    gap: 2,
  },

  progressBackground: {
    width: "100%",
    height: 6,
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
  },

  progressText: {
    fontSize: 12,
  },

  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    width: 64,
    height: 48,
  },

  pressed: {
    opacity: 0.8,
  },

  imageContainer: {
    width: 95,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  imagePlaceholder: {
    fontSize: 45,
  },
});
