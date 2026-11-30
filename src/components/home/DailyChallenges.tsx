import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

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
  return (
    <View style={styles.container}>
      <Heading level={2} style={styles.heading}>
        Tus retos diarios
      </Heading>

      {challenges.map((challenge) => (
        <View key={challenge.id} style={styles.card}>
          <View style={styles.information}>
            <Heading level={3} style={styles.title}>
              {challenge.title}
            </Heading>

            <Text style={styles.description}>{challenge.description}</Text>

            <View style={styles.points}>
              <Ionicons name="star" size={15} color="#FFCA3A" />
              <Text style={styles.pointsText}>+{challenge.points} puntos</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Iniciar reto: ${challenge.title}`}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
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
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#292929",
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
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  description: {
    color: "#BDBDBD",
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
    backgroundColor: "#6200EE",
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
