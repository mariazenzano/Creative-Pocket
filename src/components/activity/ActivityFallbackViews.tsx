import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, View } from "react-native";

import { touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import type { MapNode } from "../../types/map";
import { getActivityLabel } from "./ActivityLogic";
import { styles } from "./ActivityStyles";

type EmptyProps = {
  activity: MapNode;
  onBack: () => void;
};

export function ActivityEmptyView({ activity, onBack }: EmptyProps) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Pressable
          style={styles.backButton}
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Regresar"
          hitSlop={touchSlop(44)}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>

        <View
          style={[
            styles.activityIcon,
            { backgroundColor: colors.surfaceMuted },
          ]}
        >
          <Ionicons name="book-outline" size={48} color={colors.primary} />
        </View>

        <Text style={[styles.activityType, { color: colors.secondary }]}>
          {getActivityLabel(activity.type)}
        </Text>

        <Text style={[styles.title, { color: colors.text }]}>
          {activity.title}
        </Text>

        <Text style={[styles.description, { color: colors.textMuted }]}>
          {activity.description}
        </Text>

        <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
          <Ionicons
            name="construct-outline"
            size={24}
            color={colors.secondary}
          />

          <Text style={[styles.infoText, { color: colors.text }]}>
            Estamos preparando el contenido de esta actividad. Próximamente
            podrás comenzar a aprender aquí.
          </Text>
        </View>
      </View>
    </View>
  );
}

type ErrorProps = {
  onBack: () => void;
};

export function ActivityErrorView({ onBack }: ErrorProps) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[styles.errorContainer, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Actividad no encontrada
      </Text>

      <Pressable
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Volver"
      >
        <Text style={[styles.buttonText, { color: colors.text }]}>Volver</Text>
      </Pressable>
    </View>
  );
}
