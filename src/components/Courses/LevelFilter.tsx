import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

export type CourseLevel = "all" | "easy" | "intermediate" | "advanced";

type LevelFilterProps = {
  activeLevel: CourseLevel;
  onLevelChange: (level: CourseLevel) => void;
};

// Colección de niveles disponibles.
const levels: { id: CourseLevel; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "easy", label: "Fácil" },
  { id: "intermediate", label: "Intermedio" },
  { id: "advanced", label: "Avanzado" },
];

export default function LevelFilter({
  activeLevel,
  onLevelChange,
}: LevelFilterProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      {levels.map((level) => {
        const isActive = activeLevel === level.id;

        return (
          <Pressable
            key={level.id}
            style={[
              styles.filter,
              {
                borderColor: isActive ? colors.secondary : colors.border,
                backgroundColor: isActive ? colors.secondary : "transparent",
              },
            ]}
            onPress={() => onLevelChange(level.id)}
            accessibilityRole="button"
            accessibilityLabel={`Filtrar por nivel: ${level.label}`}
            accessibilityState={{ selected: isActive }}
            hitSlop={{ top: 8, bottom: 8 }}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color: isActive ? colors.background : colors.textMuted,
                },
              ]}
            >
              {level.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: theme.spacing.xs,
    marginTop: theme.spacing.lg,
  },

  filter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: 4,
    borderRadius: theme.radius.full,
    borderWidth: 1,
  },

  filterText: {
    fontSize: theme.text.caption,
    fontWeight: "600",
  },
});
