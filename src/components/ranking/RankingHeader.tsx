
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";
import { theme } from "@/constants/theme";

export default function RankingHeader() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.header}>
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>CREATIVE POCKET</Text>
        <Text style={styles.title}>Ranking</Text>
        <Text style={styles.subtitle}>
          Compara tu XP con participantes de ejemplo.
        </Text>
      </View>

      <View style={styles.trophy}>
        <Ionicons
          name="trophy"
          size={theme.sizes.iconMedium}
          color={colors.primarySoft}
        />
      </View>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    header: {
      minHeight: theme.sizes.rankingHeader,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: theme.spacing.sm,
    },
    copy: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    eyebrow: {
      color: colors.primarySoft,
      fontSize: theme.text.caption,
      fontWeight: "800",
      letterSpacing: 2,
    },
    title: {
      color: colors.text,
      fontSize: theme.text.title,
      fontWeight: "800",
    },
    subtitle: {
      color: colors.textMuted,
      fontSize: theme.text.small,
    },
    trophy: {
      width: theme.sizes.iconLarge,
      height: theme.sizes.iconLarge,
      borderRadius: theme.radius.lg,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
    },
  });
}
