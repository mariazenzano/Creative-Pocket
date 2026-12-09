import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme, touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

type CourseLevel = "easy" | "intermediate" | "advanced";

type CourseCardProps = {
  title: string;
  branch: string;
  level: CourseLevel;
  duration: string;
  description: string;
  tags: string[];
  iconName: keyof typeof Ionicons.glyphMap;
  onContinue: () => void;
};

export default function CourseCard({
  title,
  branch,
  level,
  duration,
  description,
  tags,
  iconName,
  onContinue,
}: CourseCardProps) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>

          <Text style={[styles.branch, { color: colors.secondary }]}>
            {branch}
          </Text>
        </View>

        <View
          style={[styles.levelBadge, { backgroundColor: colors.primarySoft }]}
        >
          <Text style={[styles.levelText, { color: colors.textOnPrimary }]}>
            {level === "easy"
              ? "Fácil"
              : level === "intermediate"
                ? "Intermedio"
                : "Avanzado"}
          </Text>
        </View>
      </View>

      <View style={styles.durationContainer}>
        <Ionicons name="time-outline" size={15} color={colors.textMuted} />

        <Text style={[styles.duration, { color: colors.textMuted }]}>
          {duration}
        </Text>
      </View>

      <Text style={[styles.description, { color: colors.text }]}>
        {description}
      </Text>

      <View style={styles.tagsContainer}>
        {tags.map((tag, index) => (
          <Text
            key={`${tag}-${index}`}
            style={[styles.tag, { color: colors.secondary }]}
          >
            #{tag}
          </Text>
        ))}
      </View>

      <View style={styles.footer}>
        <Pressable
          style={[
            styles.continueButton,
            { backgroundColor: colors.buttonPrimary },
          ]}
          onPress={onContinue}
          accessibilityRole="button"
          accessibilityLabel={`Continuar curso: ${title}`}
          hitSlop={touchSlop(48, 32)}
        >
          <Text style={[styles.continueText, { color: colors.textOnPrimary }]}>
            Continuar
          </Text>

          <Ionicons
            name="arrow-forward"
            size={16}
            color={colors.textOnPrimary}
          />
        </Pressable>

        <View
          style={[
            styles.courseIcon,
            { backgroundColor: colors.surfaceElevated },
          ]}
        >
          <Ionicons name={iconName} size={22} color={colors.secondary} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radius.max1,
    borderWidth: 5,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: theme.spacing.sm,
  },

  titleContainer: {
    flex: 1,
  },

  title: {
    fontSize: theme.text.subtitle,
    fontWeight: "bold",
  },

  branch: {
    fontSize: theme.text.small,
    marginTop: theme.spacing.xs,
  },

  levelBadge: {
    borderRadius: theme.radius.full,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },

  levelText: {
    fontSize: theme.text.caption,
    fontWeight: "700",
  },

  durationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xs,
    marginTop: theme.spacing.md,
  },

  duration: {
    fontSize: theme.text.small,
  },

  description: {
    fontSize: theme.text.body,
    lineHeight: 21,
    marginTop: theme.spacing.md,
  },

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },

  tag: {
    fontSize: theme.text.small,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: theme.spacing.lg,
  },

  continueButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.sm,
    borderRadius: theme.radius.full,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
  },

  continueText: {
    fontSize: theme.text.small,
    fontWeight: "700",
  },

  courseIcon: {
    width: 42,
    height: 42,
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
});
