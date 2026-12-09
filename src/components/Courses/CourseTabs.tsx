import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

// Tipo que limita las opciones posibles de las pestañas.
export type CourseTab = "my-courses" | "recent" | "map";

type CourseTabsProps = {
  activeTab: CourseTab;
  onTabChange: (tab: CourseTab) => void;
};

const tabs: { id: CourseTab; label: string }[] = [
  { id: "my-courses", label: "Mis cursos" },
  { id: "recent", label: "Recientes" },
  { id: "map", label: "Mi mapa" },
];

export default function CourseTabs({
  activeTab,
  onTabChange,
}: CourseTabsProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container} accessibilityRole="tablist">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            style={[
              styles.tab,
              {
                borderColor: colors.border,
                backgroundColor: isActive ? colors.primarySoft : "transparent",
              },
            ]}
            onPress={() => onTabChange(tab.id)}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color: isActive ? colors.text : colors.textMuted,
                },
              ]}
            >
              {tab.label}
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
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.lg,
  },

  tab: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.full,
    borderWidth: 1,
  },

  tabText: {
    fontSize: theme.text.small,
    fontWeight: "600",
  },
});
