import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";
import Heading from "../common/Heading";

export type Challenge = {
  id: string;
  title: string;
  description: string;
  points: number;
};

type DailyChallengesProps = {
  challenges: Challenge[];
  onStartChallenge: (id: string) => void;
};

export default function DailyChallenges({
  challenges,
  onStartChallenge,
}: DailyChallengesProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <Heading level={2} style={[styles.heading, { color: colors.text }]}>
        Tus retos diarios
      </Heading>

      {challenges.map((challenge) => (
        <View
          key={challenge.id}
          style={[styles.card, { backgroundColor: colors.surfaceElevated }]}
        >
          <View style={styles.information}>
            <Heading level={3} style={[styles.title, { color: colors.text }]}>
              {challenge.title}
            </Heading>

            <Text style={[styles.description, { color: colors.textMuted }]}>
              {challenge.description}
            </Text>

            <View style={styles.points}>
              <Ionicons name="star" size={15} color="#FFCA3A" />
              <Text style={styles.pointsText}>+{challenge.points} puntos</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Iniciar reto: ${challenge.title}`}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: colors.highlight },
              pressed && styles.pressed,
            ]}
            onPress={() => onStartChallenge(challenge.id)}
          >
            <Text style={styles.buttonText}>Iniciar reto</Text>
            <Ionicons name="arrow-forward" size={15} color="#FFFFFF" />
          </Pressable>
        </View>
      ))}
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

  card: {
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  information: {
    flex: 1,
    gap: 6,
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
  },

  description: {
    fontSize: 12,
  },

  points: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  pointsText: {
    color: "#FFCA3A",
    fontSize: 12,
    fontWeight: "bold",
  },

  button: {
    paddingHorizontal: 12,
    minHeight: 48,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  pressed: {
    opacity: 0.8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
});
