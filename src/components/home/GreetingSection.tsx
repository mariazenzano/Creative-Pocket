import { Image, StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";

type GreetingSectionProps = {
  name: string;
};

export default function GreetingSection({ name }: GreetingSectionProps) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { borderBottomColor: colors.border }]}>
      <View style={styles.textContainer}>
        <Text style={[styles.greeting, { color: colors.text }]}>
          ¡Hola, {name}!
        </Text>

        <Text style={[styles.description, { color: colors.textMuted }]}>
          Tus 3 retos diarios ya están listos.
        </Text>
      </View>

      <View style={styles.mascotContainer}>
        <Image
          source={require("../../../assets/images/Frame 79.png")}
          style={styles.mascot}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 18,
    borderBottomWidth: 1,
  },

  textContainer: {
    flex: 1,
    gap: 8,
  },

  greeting: {
    fontSize: 25,
    fontWeight: "bold",
  },

  description: {
    fontSize: 14,
  },

  mascotContainer: {
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },

  mascot: {
    width: 100,
    height: 100,
  },
});
