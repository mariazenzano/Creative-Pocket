import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";

const weekDays = [
  { id: "monday", label: "L", name: "Lunes", completed: true },
  { id: "tuesday", label: "M", name: "Martes", completed: true },
  { id: "wednesday", label: "M", name: "Miércoles", completed: true },
  { id: "thursday", label: "J", name: "Jueves", completed: true },
  { id: "friday", label: "V", name: "Viernes", completed: true },
  { id: "saturday", label: "S", name: "Sábado", completed: true },
  { id: "sunday", label: "D", name: "Domingo", completed: false },
];

type StreakCalendarProps = {
  completedGoals: number;
  totalGoals: number;
  streakDays: number;
};

export default function StreakCalendar({
  completedGoals,
  totalGoals,
  streakDays,
}: StreakCalendarProps) {
  const { colors } = useAppTheme();

  const percentage =
    totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surfaceElevated }]}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>
            Mis retos de hoy
          </Text>

          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            {completedGoals} de {totalGoals} metas de esta semana
          </Text>
        </View>

        <View
          style={[
            styles.percentageContainer,
            { backgroundColor: colors.surfaceMuted },
          ]}
        >
          <Text style={[styles.percentage, { color: colors.text }]}>
            {percentage}%
          </Text>
        </View>
      </View>

      <View style={styles.streak}>
        <Ionicons name="flame" size={25} color="#FF9D3D" accessible={false} />

        <Text style={[styles.streakNumber, { color: colors.text }]}>
          {streakDays}
        </Text>

        <Text style={[styles.streakText, { color: colors.textMuted }]}>
          días de racha
        </Text>
      </View>

      <View style={styles.calendar} role="list" aria-label="Progreso semanal">
        {weekDays.map((day, index) => (
          <View
            key={day.id}
            style={styles.day}
            role="listitem"
            aria-label={`${day.name}: ${day.completed ? "completado" : "pendiente"}`}
          >
            <Text
              style={[styles.dayLabel, { color: colors.textMuted }]}
              aria-hidden
            >
              {day.label}
            </Text>

            <View
              style={[
                styles.dayCircle,
                { backgroundColor: colors.surfaceMuted },
                day.completed && {
                  backgroundColor: colors.surfaceCompleted,
                },
                index === 3 && {
                  backgroundColor: colors.highlight,
                },
              ]}
            >
              {day.completed ? (
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={index === 3 ? "#FFFFFF" : colors.text}
                />
              ) : (
                <View
                  style={[
                    styles.emptyDot,
                    { backgroundColor: colors.textMuted },
                  ]}
                />
              )}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    padding: 18,
    gap: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 19,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 12,
    marginTop: 5,
  },

  percentageContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },

  percentage: {
    fontSize: 18,
    fontWeight: "bold",
  },

  streak: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  streakNumber: {
    fontSize: 23,
    fontWeight: "bold",
  },

  streakText: {
    fontSize: 13,
  },

  calendar: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  day: {
    alignItems: "center",
    gap: 10,
  },

  dayLabel: {
    fontSize: 12,
    fontWeight: "600",
  },

  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyDot: {
    width: 5,
    height: 5,
    borderRadius: 50,
  },
});
