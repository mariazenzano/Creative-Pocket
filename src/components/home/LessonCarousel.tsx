import { FlatList, StyleSheet, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";
import Heading from "../common/Heading";
import LessonCard, { Lesson } from "./LessonCard";

type LessonCarouselProps = {
  lessons: Lesson[];
  onContinue: (id: string) => void;
};

export default function LessonCarousel({
  lessons,
  onContinue,
}: LessonCarouselProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <Heading level={2} style={[styles.heading, { color: colors.text }]}>
        Continúa aprendiendo
      </Heading>

      <FlatList
        data={lessons}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <LessonCard lesson={item} onContinue={onContinue} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },

  heading: {
    fontSize: 19,
    fontWeight: "bold",
  },

  list: {
    gap: 12,
    paddingRight: 15,
  },
});
