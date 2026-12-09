import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { BounceIn, FadeInDown } from "react-native-reanimated";

import { useAppTheme } from "../../context/ThemeContext";

type Props = {
  score: number;
  total: number;
  onContinue: () => void;
  onRetry: () => void;
};

export default function QuizResult({
  score,
  total,
  onContinue,
  onRetry,
}: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <ScrollView
      contentContainerStyle={styles.screen}
      showsVerticalScrollIndicator={false}
    >
      <Animated.Text
        entering={FadeInDown.delay(80).duration(300)}
        style={styles.title}
      >
        Quiz completado
      </Animated.Text>

      <Animated.View entering={BounceIn.delay(120)} style={styles.resultCard}>
        <View style={styles.trophy}>
          <Ionicons name="trophy" size={62} color={colors.primarySoft} />
        </View>

        <Text style={styles.percentageLabel}>Porcentaje de aciertos</Text>

        <Animated.View entering={BounceIn.delay(250)} style={styles.scoreRing}>
          <Text style={styles.scoreText}>{percentage}%</Text>
          <Text style={styles.fraction}>
            {score}/{total}
          </Text>
        </Animated.View>

        <Text style={styles.message}>
          {score === total
            ? "¡Perfecto! Dominas estos conceptos."
            : "Buen trabajo. Sigue practicando para mejorar."}
        </Text>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(260).duration(350)}
        style={styles.actions}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Continuar"
          onPress={onContinue}
          style={({ pressed }) => [
            styles.continueButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.continueText}>Continuar</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Repetir quiz"
          hitSlop={{ top: 2, bottom: 2 }}
          onPress={onRetry}
          style={({ pressed }) => [
            styles.retryButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.retryText}>Repetir quiz</Text>
        </Pressable>
      </Animated.View>
    </ScrollView>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    screen: {
      flexGrow: 1,
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      backgroundColor: colors.background,
    },
    title: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "800",
      marginBottom: 24,
    },
    resultCard: {
      width: "100%",
      maxWidth: 330,
      minHeight: 335,
      borderRadius: 20,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    },
    trophy: {
      width: 96,
      height: 96,
      borderRadius: 30,
      backgroundColor: colors.surfaceMuted,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 15,
    },
    percentageLabel: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      marginBottom: 14,
    },
    scoreRing: {
      width: 102,
      height: 102,
      borderRadius: 51,
      borderWidth: 5,
      borderColor: colors.primarySoft,
      alignItems: "center",
      justifyContent: "center",
    },
    scoreText: {
      color: colors.text,
      fontSize: 25,
      fontWeight: "800",
    },
    fraction: {
      color: colors.textMuted,
      fontSize: 14,
      marginTop: 2,
    },
    message: {
      color: colors.textMuted,
      fontSize: 14,
      textAlign: "center",
      marginTop: 18,
    },
    actions: {
      width: "100%",
      maxWidth: 330,
      gap: 12,
      marginTop: 24,
    },
    continueButton: {
      minHeight: 48,
      borderRadius: 24,
      backgroundColor: colors.buttonPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    continueText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
    },
    retryButton: {
      minHeight: 45,
      borderRadius: 23,
      backgroundColor: colors.surfaceMuted,
      alignItems: "center",
      justifyContent: "center",
    },
    retryText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
    },
    pressed: {
      opacity: 0.78,
      transform: [{ scale: 0.98 }],
    },
  });
}
