import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";

import CourseCard from "./CourseCard";
import type { CourseLevel } from "./LevelFilter";

// Información que tendrá cada curso.
export type Course = {
  id: string;
  title: string;
  branch: string;
  level: Exclude<CourseLevel, "all">;
  duration: string;
  description: string;
  tags: string[];
  iconName: keyof typeof Ionicons.glyphMap;
};

// Información que recibirá CourseList.
type CourseListProps = {
  courses: Course[];
  activeLevel: CourseLevel;
  onContinue: (courseId: string) => void;
};

export default function CourseList({
  courses,
  activeLevel,
  onContinue,
}: CourseListProps) {
  const { colors } = useAppTheme();

  // Filtramos los cursos según el nivel seleccionado.
  const filteredCourses =
    activeLevel === "all"
      ? courses
      : courses.filter((course) => course.level === activeLevel);

  return (
    <View style={styles.container}>
      {filteredCourses.length > 0 ? (
        filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            branch={course.branch}
            level={course.level}
            duration={course.duration}
            description={course.description}
            tags={course.tags}
            iconName={course.iconName}
            onContinue={() => onContinue(course.id)}
          />
        ))
      ) : (
        <Text style={[styles.emptyText, { color: colors.textMuted }]}>
          No hay cursos disponibles en este nivel.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },

  emptyText: {
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 24,
  },
});
