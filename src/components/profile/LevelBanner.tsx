import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { touchSlop } from "../../constants/theme";
import { useAppTheme } from "../../context/ThemeContext";

type LevelBannerProps = {
  level: number;
  currentXP: number;
  nextLevelXP: number;
  onRankingPress: () => void;
};

export default function LevelBanner({
  level,
  currentXP,
  nextLevelXP,
  onRankingPress,
}: LevelBannerProps) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  const progress =
    nextLevelXP > 0 ? Math.min(Math.max(currentXP / nextLevelXP, 0), 1) : 0;

  const progressWidth = `${progress * 100}%` as `${number}%`;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>TU NIVEL</Text>
          <Text style={styles.level}>{level}</Text>
        </View>

        <View style={styles.medal}>
          <Ionicons name="trophy" size={34} color={colors.secondary} />
        </View>
      </View>

      <View style={styles.progressInfo}>
        <Text style={styles.progressLabel}>Progreso al siguiente nivel</Text>

        <Text style={styles.xpText}>
          {currentXP}/{nextLevelXP} XP
        </Text>
      </View>

      <View
        style={styles.progressBackground}
        accessibilityRole="progressbar"
        accessibilityValue={{
          min: 0,
          max: 100,
          now: Math.round(progress * 100),
        }}
      >
        <View style={[styles.progressFill, { width: progressWidth }]} />
      </View>

      <Pressable
        style={styles.rankingButton}
        onPress={onRankingPress}
        accessibilityRole="button"
        accessibilityLabel="Ver ranking"
        hitSlop={touchSlop(48, 35)}
      >
        <Ionicons name="podium-outline" size={17} color={colors.text} />

        <Text style={styles.rankingText}>Ver ranking</Text>

        <Ionicons name="arrow-forward" size={16} color={colors.text} />
      </Pressable>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: {
      width: "100%",
      padding: 18,
      borderRadius: 24,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.primarySoft,
      gap: 14,
    },

    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    label: {
      color: colors.textMuted,
      fontSize: 12,
      fontWeight: "700",
      letterSpacing: 1.5,
    },

    level: {
      color: colors.text,
      fontSize: 42,
      fontWeight: "800",
    },

    medal: {
      width: 62,
      height: 62,
      borderRadius: 31,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },

    progressInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 8,
    },

    progressLabel: {
      color: colors.textMuted,
      fontSize: 12,
      flexShrink: 1,
    },

    xpText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "700",
    },

    progressBackground: {
      width: "100%",
      height: 10,
      borderRadius: 99,
      backgroundColor: colors.background,
      overflow: "hidden",
    },

    progressFill: {
      height: "100%",
      borderRadius: 99,
      backgroundColor: colors.primary,
    },

    rankingButton: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: 7,
      paddingHorizontal: 14,
      paddingVertical: 9,
      borderRadius: 99,
      backgroundColor: colors.secondary,
    },

    rankingText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "700",
    },
  });
}
