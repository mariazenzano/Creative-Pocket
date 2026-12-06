import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";
import Heading from "../common/Heading";

type WeeklyMinutesProps = {
  minutes: number;
};

export default function WeeklyMinutes({ minutes }: WeeklyMinutesProps) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surfaceElevated }]}
    >
      <View
        style={[styles.iconContainer, { backgroundColor: colors.highlight }]}
      >
        <Ionicons name="time-outline" size={24} color="#FFFFFF" />
      </View>

      <View style={styles.information}>
        <Heading level={2} style={[styles.title, { color: colors.text }]}>
          Tu tiempo de aprendizaje
        </Heading>

        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Minutos acumulados esta semana
        </Text>
      </View>

      <Text style={[styles.minutes, { color: colors.text }]}>
        {minutes} min
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  information: {
    flex: 1,
    gap: 4,
  },

  title: {
    fontSize: 13,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 12,
  },

  minutes: {
    fontSize: 17,
    fontWeight: "bold",
  },
});
