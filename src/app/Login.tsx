import { useAppTheme } from "@/context/ThemeContext";
import { signInWithGoogle } from "@/services/googleAuth";
import { useRouter } from "expo-router";
import Head from "expo-router/head";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";

import FormField from "../components/FormField";
import InlineLink from "../components/InlineLink";
import LoginHeader from "../components/LoginHeader";
import PrimaryButton from "../components/PrimaryButton";
import SocialButton from "../components/SocialButton";
import { theme } from "../constants/theme";
import { hasFinishedOnboarding } from "../storage/onboarding";
import { loadUser, saveUser } from "../storage/user";

type FieldErrors = {
  username?: string;
  password?: string;
  confirmPassword?: string;
};

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  const getUsernameError = (value: string) => {
    if (!value.trim()) return "Este campo es obligatorio.";
    if (value.trim().length < 4) {
      return "Tu nombre debe tener al menos 4 caracteres.";
    }
    return "";
  };

  const getPasswordError = (value: string) => {
    if (!value) return "Este campo es obligatorio.";
    if (value.length < 5) return "Usa al menos 5 caracteres.";
    if (!/[A-Z]/.test(value)) return "Incluye al menos una letra mayúscula.";
    if (!/[0-9]/.test(value)) return "Incluye al menos un número.";
    return "";
  };

  const handleUsernameChange = (value: string) => {
    setUsername(value);
    setErrors((prev) => ({
      ...prev,
      username: value ? getUsernameError(value) : undefined,
    }));
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setErrors((prev) => ({
      ...prev,
      password: value ? getPasswordError(value) : undefined,
      confirmPassword:
        confirmPassword && value !== confirmPassword
          ? "Las contraseñas no coinciden."
          : undefined,
    }));
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);
    setErrors((prev) => ({
      ...prev,
      confirmPassword:
        value && value !== password
          ? "Las contraseñas no coinciden."
          : undefined,
    }));
  };

  const toggleMode = () => {
    setIsRegistering((current) => !current);
    setPassword("");
    setConfirmPassword("");
    setErrors({});
    setSuccessMessage("");
  };

  const handleRegister = async () => {
    const newErrors: FieldErrors = {
      username: getUsernameError(username),
      password: getPasswordError(password),
      confirmPassword: !confirmPassword
        ? "Confirma tu contraseña."
        : password !== confirmPassword
          ? "Las contraseñas no coinciden."
          : "",
    };

    setErrors(newErrors);

    if (newErrors.username || newErrors.password || newErrors.confirmPassword) {
      return;
    }

    try {
      await saveUser({ name: username.trim() });

      const message =
        "Tu cuenta se guardó correctamente. Ahora puedes iniciar sesión.";

      setIsRegistering(false);
      setPassword("");
      setConfirmPassword("");
      setErrors({});
      setSuccessMessage(message);
      Alert.alert("¡Cuenta creada!", message);
    } catch (error) {
      setErrors({ username: "No pudimos guardar tus datos." });
      Alert.alert("Error", "No pudimos guardar tus datos.");
      console.warn("Error saving user:", error);
    }
  };

  // Un usuario nuevo pasa por el onboarding; si ya lo completó o lo saltó, va a Inicio
  const goToNextScreen = async (userName: string) => {
    let finishedOnboarding = true;

    try {
      finishedOnboarding = await hasFinishedOnboarding(userName);
    } catch (error) {
      console.warn("No se pudo consultar el estado del onboarding:", error);
    }

    router.replace(finishedOnboarding ? "/(tabs)" : "/onboarding");
  };

  const handleGoogleLogin = async () => {
    try {
      const userCredential = await signInWithGoogle();

      if (!userCredential) {
        return;
      }

      const userName =
        userCredential.user.displayName ||
        userCredential.user.email ||
        "Usuario";

      await saveUser({ name: userName });

      await goToNextScreen(userName);
    } catch (error: any) {
      console.warn("Google login error:", error);

      Alert.alert(
        "Error al iniciar sesión",
        `Código: ${error.code || "Desconocido"}\nMensaje: ${error.message || "Sin detalles"}`,
      );
    }
  };

  const handleLogin = async () => {
    const newErrors: FieldErrors = {
      username: getUsernameError(username),
      password: getPasswordError(password),
    };

    setErrors(newErrors);
    setSuccessMessage("");

    if (newErrors.username || newErrors.password) {
      return;
    }

    try {
      const user = await loadUser();

      if (!user) {
        setErrors({ username: "Primero debes crear una cuenta." });
        return;
      }

      if (user.name.trim().toLowerCase() !== username.trim().toLowerCase()) {
        setErrors({ username: "El usuario no es correcto." });
        return;
      }

      await goToNextScreen(user.name);
    } catch (error) {
      setErrors({ username: "No pudimos recuperar tus datos." });
      Alert.alert("Error", "No pudimos recuperar tus datos.");
      console.warn("Login error:", error);
    }
  };

  return (
    <>
      <Head>
        <title>
          {isRegistering
            ? "Crear cuenta | Creative Pocket"
            : "Iniciar sesión | Creative Pocket"}
        </title>
        <meta
          name="description"
          content={
            isRegistering
              ? "Crea tu cuenta en Creative Pocket y aprende fundamentos de diseño, UI y UX con cursos y prácticas."
              : "Inicia sesión en Creative Pocket para continuar aprendiendo fundamentos de diseño, UI y UX."
          }
        />
      </Head>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <LoginHeader isRegistering={isRegistering} />

        {successMessage ? (
          <Text style={styles.success} accessibilityRole="alert">
            {successMessage}
          </Text>
        ) : null}

        <View style={styles.form}>
          <FormField
            label={isRegistering ? "Nombre" : "Usuario"}
            placeholder={isRegistering ? "Tu nombre" : "Nombre de usuario"}
            value={username}
            onChangeText={handleUsernameChange}
            error={errors.username}
            autoComplete="username"
          />

          <FormField
            label="Contraseña"
            placeholder="Contraseña"
            value={password}
            onChangeText={handlePasswordChange}
            isPassword
            error={errors.password}
            autoComplete={isRegistering ? "new-password" : "current-password"}
          />

          {isRegistering && (
            <FormField
              label="Confirmar contraseña"
              placeholder="Repite tu contraseña"
              value={confirmPassword}
              onChangeText={handleConfirmPasswordChange}
              isPassword
              error={errors.confirmPassword}
              autoComplete="new-password"
            />
          )}
        </View>

        <InlineLink
          text={isRegistering ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}
          linkLabel={isRegistering ? "Inicia sesión" : "Regístrate"}
          onPress={toggleMode}
        />

        <PrimaryButton
          label={isRegistering ? "Crear cuenta" : "Iniciar sesión"}
          onPress={isRegistering ? handleRegister : handleLogin}
        />

        {!isRegistering && (
          <View style={styles.social}>
            <SocialButton
              label="Login with Google"
              onPress={handleGoogleLogin}
            />
          </View>
        )}
      </ScrollView>
    </>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: {
      flexGrow: 1,
      gap: theme.spacing.lg,
      justifyContent: "center",
      paddingHorizontal: theme.spacing.xxl,
      paddingVertical: theme.spacing.sm,
      backgroundColor: colors.background,
    },
    form: {
      gap: theme.spacing.lg,
    },
    social: {
      gap: theme.spacing.md,
    },
    success: {
      textAlign: "center",
      fontSize: theme.text.body,
      color: colors.success,
    },
  });
}
