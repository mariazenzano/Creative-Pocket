
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "../../context/ThemeContext";

type AccountActionsProps = {
  onLogout: () => void;
  onChangeAccount: () => void;
  onSettings: () => void;
};

export default function AccountActions({
  onLogout,
  onChangeAccount,
  onSettings,
}: AccountActionsProps) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={onSettings}
        accessibilityRole="button"
        accessibilityLabel="Ajustes"
      >
        <Ionicons
          name="settings-outline"
          size={20}
          color={colors.primarySoft}
        />
        <Text style={styles.buttonText}>Ajustes</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={onLogout}
        accessibilityRole="button"
        accessibilityLabel="Cerrar sesión"
      >
        <Ionicons name="log-out-outline" size={20} color={colors.primarySoft} />
        <Text style={styles.buttonText}>Cerrar sesión</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={onChangeAccount}
        accessibilityRole="button"
        accessibilityLabel="Cambiar de cuenta"
      >
        <Ionicons
          name="person-circle-outline"
          size={20}
          color={colors.primarySoft}
        />
        <Text style={styles.buttonText}>Cambiar de cuenta</Text>
      </Pressable>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: {
      width: "100%",
      gap: 12,
    },
    button: {
      width: "100%",
      minHeight: 52,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
    },
    buttonText: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "600",
    },
  });
}
