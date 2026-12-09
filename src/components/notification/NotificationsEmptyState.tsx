import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/context/ThemeContext";

export default function NotificationsEmptyState() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.illustration}>
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>Sin notificaciones</Text>
        </View>
      </View>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingBottom: 50,
    },
    illustration: {
      width: 240,
      height: 250,
      alignItems: "center",
      justifyContent: "center",
    },
    speechBubble: {
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: 18,
      borderBottomLeftRadius: 4,
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.border,
    },
    speechText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "600",
    },
  });
}
