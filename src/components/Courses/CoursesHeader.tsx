import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

import { touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

type CoursesHeaderProps = {
  onNotificationsPress?: () => void;
  onProfilePress?: () => void;
  searchQuery: string;
  onSearchChange: (text: string) => void;
};

export default function CoursesHeader({
  searchQuery,
  onSearchChange,
}: CoursesHeaderProps) {
  const router = useRouter();
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      {/* Flecha para regresar */}
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Regresar"
        hitSlop={touchSlop(34, 42)}
      >
        <Ionicons name="arrow-back" size={22} color={colors.text} />
      </Pressable>

      {/* Barra de búsqueda */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: colors.surfaceElevated },
        ]}
      >
        <Ionicons name="search-outline" size={20} color={colors.textMuted} />

        <TextInput
          placeholder="Buscar cursos o lecciones..."
          accessibilityLabel="Buscar cursos o lecciones"
          accessibilityRole="search"
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.text }]}
          value={searchQuery}
          onChangeText={onSearchChange}
          returnKeyType="search"
          autoCorrect={false}
        />

        {searchQuery.length > 0 && (
          <Pressable
            onPress={() => onSearchChange("")}
            accessibilityRole="button"
            accessibilityLabel="Borrar búsqueda"
            hitSlop={touchSlop(18)}
          >
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>

      {/* Notificaciones */}
      <Pressable
        style={[styles.iconButton, { backgroundColor: colors.surfaceElevated }]}
        onPress={() => router.push("/Notifications")}
        accessibilityRole="button"
        accessibilityLabel="Abrir notificaciones"
        hitSlop={touchSlop(36)}
      >
        <Ionicons name="notifications-outline" size={22} color={colors.text} />
      </Pressable>

      {/* Perfil */}
      <Pressable
        style={[styles.profileButton, { backgroundColor: colors.primary }]}
        onPress={() => router.push("/profile")}
        accessibilityRole="button"
        accessibilityLabel="Abrir perfil"
        hitSlop={touchSlop(36)}
      >
        <Ionicons name="person-outline" size={22} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: "100%",
  },

  backButton: {
    width: 34,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    flex: 1,
    height: 42,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 6,
  },

  input: {
    flex: 1,
    fontSize: 12,
  },

  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },

  profileButton: {
    width: 36,
    height: 36,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
});
