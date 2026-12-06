import { StyleSheet } from "react-native";
import type { AppColors } from "../../constants/colors";
import { theme } from "../../constants/theme";

export function createPracticeStyles(colors: AppColors) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: theme.spacing.xl,
    },
    content: {
      padding: theme.spacing.lg,
      paddingBottom: theme.spacing.xl,
      gap: theme.spacing.xl,
    },
    heading: {
      gap: theme.spacing.sm,
    },
    title: {
      fontSize: theme.text.title,
      fontWeight: "bold",
      color: colors.text,
    },
    subtitle: {
      fontSize: theme.text.body,
      lineHeight: 21,
      color: colors.textMuted,
    },
    section: {
      gap: theme.spacing.md,
    },
    sectionHeading: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    sectionTitle: {
      fontSize: theme.text.subtitle,
      fontWeight: "bold",
      color: colors.text,
    },
    sectionDescription: {
      fontSize: theme.text.small,
      color: colors.textMuted,
      marginTop: -theme.spacing.sm,
    },
    challengeCard: {
      backgroundColor: colors.card,
      borderRadius: theme.radius.max2,
      borderWidth: 1,
      borderColor: colors.primarySoft,
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
    },
    challengeTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    challengeTag: {
      backgroundColor: colors.primarySoft,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.radius.full,
    },
    challengeTagText: {
      color: "#FFFFFF",
      fontSize: theme.text.caption,
      fontWeight: "bold",
      letterSpacing: 1,
    },
    challengeTitle: {
      color: colors.text,
      fontSize: theme.text.heading,
      fontWeight: "bold",
    },
    challengeDescription: {
      color: colors.textMuted,
      fontSize: theme.text.small,
      lineHeight: 20,
    },
    challengeDetails: {
      flexDirection: "row",
      gap: theme.spacing.lg,
      marginTop: theme.spacing.xs,
    },
    detailItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
    },
    detailText: {
      color: colors.text,
      fontSize: theme.text.small,
      fontWeight: "600",
    },
    challengeButton: {
      backgroundColor: colors.buttonPrimary,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      marginTop: theme.spacing.xs,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: theme.spacing.sm,
    },
    challengeButtonText: {
      color: "#FFFFFF",
      fontSize: theme.text.body,
      fontWeight: "bold",
    },
    areasGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacing.sm,
    },
    areaCard: {
      width: "48%",
      flexGrow: 1,
      backgroundColor: colors.card,
      borderRadius: theme.radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: theme.spacing.md,
      gap: theme.spacing.sm,
    },
    areaCardPressed: {
      opacity: 0.75,
      transform: [{ scale: 0.98 }],
    },
    areaIconContainer: {
      width: theme.spacing.xxl,
      height: theme.spacing.xxl,
      borderRadius: theme.radius.md,
      backgroundColor: colors.surfaceMuted,
      justifyContent: "center",
      alignItems: "center",
    },
    areaTitle: {
      color: colors.text,
      fontSize: theme.text.body,
      fontWeight: "bold",
    },
    areaDescription: {
      color: colors.textMuted,
      fontSize: theme.text.caption,
      lineHeight: 16,
      minHeight: 32,
    },
    areaFooter: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: theme.spacing.xs,
    },
    exploreText: {
      color: colors.text,
      fontSize: theme.text.small,
      fontWeight: "600",
    },
    statsMessage: {
      color: colors.textMuted,
      fontSize: theme.text.small,
    },
    statsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacing.sm,
    },
    statCard: {
      flex: 1,
      minWidth: "30%",
      backgroundColor: colors.card,
      borderRadius: theme.radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: theme.spacing.md,
      gap: theme.spacing.xs,
    },
    statValue: {
      color: colors.text,
      fontSize: theme.text.subtitle,
      fontWeight: "bold",
    },
    statLabel: {
      color: colors.textMuted,
      fontSize: theme.text.caption,
    },
    latestPractice: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      padding: theme.spacing.md,
      borderRadius: theme.radius.md,
      borderWidth: 1,
      borderColor: colors.border,
    },
    latestPracticeInfo: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    latestPracticeLabel: {
      color: colors.textMuted,
      fontSize: theme.text.caption,
    },
    latestPracticeTitle: {
      color: colors.text,
      fontSize: theme.text.small,
      fontWeight: "600",
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    mascot: {
      width: 100,
      height: 100,
    },
  });
}
