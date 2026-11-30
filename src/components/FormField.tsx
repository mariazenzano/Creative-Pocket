import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { theme } from "../constants/theme";

type Props = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  isPassword?: boolean;
  error?: string;
  autoComplete?: "username" | "current-password" | "new-password" | "off";
};

export default function FormField({
  label,
  placeholder,
  value,
  onChangeText,
  isPassword,
  error,
  autoComplete,
}: Props) {
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPassword && hidden}
          autoCapitalize="none"
          accessibilityLabel={label}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
        />

        {isPassword && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Mostrar contraseña" : "Ocultar contraseña"}
            hitSlop={12}
            onPress={() => setHidden(!hidden)}
            style={styles.visibilityButton}
          >
            <View style={styles.eye}>
              <View style={styles.pupil} />
              {!hidden && <View style={styles.eyeSlash} />}
            </View>
          </Pressable>
        )}
      </View>

      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
  },
  label: {
    fontSize: theme.text.body,
    color: theme.colors.text,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    fontSize: theme.text.heading,
    color: theme.colors.text,
  },
  visibilityButton: {
    minWidth: theme.sizes.touchTarget,
    minHeight: theme.sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
  },
  eye: {
    width: 20,
    height: 13,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: theme.colors.textMuted,
    borderRadius: 10,
  },
  pupil: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: theme.colors.textMuted,
  },
  eyeSlash: {
    position: "absolute",
    width: 23,
    height: 1.5,
    backgroundColor: theme.colors.textMuted,
    transform: [{ rotate: "-35deg" }],
  },
  error: {
    fontSize: 12,
    color: "#FF6B6B",
  },
});