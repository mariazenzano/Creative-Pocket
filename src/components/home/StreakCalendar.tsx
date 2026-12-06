import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";

const weekDays = [
  { label: "L", name: "Lunes" },
  { label: "M", name: "Martes" },
  { label: "M", name: "Miércoles" },
  { label: "J", name: "Jueves" },
  { label: "V", name: "Viernes" },
  { label: "S", name: "Sábado" },
  { label: "D", name: "Domingo" },
];

// Obtener una fecha en formato local
function getLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

type StreakCalendarProps = {
  practiceDates: string[];
  streakDays: number;
};

export default function StreakCalendar({
  practiceDates,
  streakDays,
}: StreakCalendarProps) {
  const { colors } = useAppTheme();

  const today = new Date();

  // Obtener el lunes de la semana actual
  const monday = new Date(today);
  const daysSinceMonday = (today.getDay() + 6) % 7;

  monday.setDate(today.getDate() - daysSinceMonday);

  // Generar los siete días de la semana
  const calendarDays = weekDays.map((day, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    const dateKey = getLocalDate(date);
    const isCompleted = practiceDates.includes(dateKey);
    const isToday = dateKey === getLocalDate(today);

    return {
      ...day,
      id: dateKey,
      completed: isCompleted,
      isToday,
    };
  });

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surfaceElevated }]}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>
            Tu racha de práctica
          </Text>

          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Tus días de actividad esta semana
          </Text>
        </View>
      </View>

      <View style={styles.streak}>
        <Ionicons name="flame" size={25} color="#FF9D3D" accessible={false} />

        <Text style={[styles.streakNumber, { color: colors.text }]}>
          {streakDays}
        </Text>

        <Text style={[styles.streakText, { color: colors.textMuted }]}>
          {streakDays === 1 ? "día de racha" : "días de racha"}
        </Text>
      </View>

      <View
        style={styles.calendar}
        role="list"
        aria-label="Días de práctica de esta semana"
      >
        {calendarDays.map((day) => (
          <View
            key={day.id}
            style={styles.day}
            role="listitem"
            aria-label={`${day.name}: ${day.completed ? "practicado" : "sin actividad"}`}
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
                day.completed &&
                  day.isToday && {
                    backgroundColor: colors.highlight,
                  },
              ]}
            >
              {day.completed ? (
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={day.isToday ? "#FFFFFF" : colors.text}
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
