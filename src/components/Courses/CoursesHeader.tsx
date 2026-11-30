import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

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

  return (
    <View style={styles.container}>
      {/* Flecha para regresar */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
      </Pressable>

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#A4A4A4" />

        <TextInput
          placeholder="Buscar cursos o lecciones..."
          accessibilityLabel="Buscar cursos o lecciones"
          placeholderTextColor="#A4A4A4"
          style={styles.input}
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
          >
            <Ionicons name="close-circle" size={18} color="#A4A4A4" />
          </Pressable>
        )}
      </View>

      {/* Notificaciones */}
      <Pressable
        style={styles.iconButton}
        onPress={() => router.push("/Notifications")}
        accessibilityRole="button"
        accessibilityLabel="Abrir notificaciones"
      >
        <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
      </Pressable>

      {/* Perfil */}
      <Pressable
        style={styles.profileButton}
        onPress={() => router.push("/profile")}
        accessibilityRole="button"
        accessibilityLabel="Abrir perfil"
      >
        <Ionicons name="person-outline" size={22} color="#FFFFFF" />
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
    backgroundColor: "#292929",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 6,
  },

  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 12,
  },

  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 50,
    backgroundColor: "#292929",
    alignItems: "center",
    justifyContent: "center",
  },

  profileButton: {
    width: 36,
    height: 36,
    borderRadius: 50,
    backgroundColor: "#6200EE",
    alignItems: "center",
    justifyContent: "center",
  },
});
