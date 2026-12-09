import Ionicons from "@expo/vector-icons/Ionicons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { theme, touchSlop } from "../../constants/theme";
import { useAppTheme } from "../../context/ThemeContext";
import type { MapNode as MapNodeData, MapNodeStatus } from "../../types/map";

type ChallengeCardProps = {
  node: MapNodeData | null;
  status: MapNodeStatus;
  onClose: () => void;
  onStart: (nodeId: string) => void;
};

// Traducimos el tipo de actividad para mostrarlo en pantalla
function getTypeLabel(type: MapNodeData["type"]) {
  switch (type) {
    case "lesson":
      return "Lección";
    case "exercise":
      return "Ejercicio";
    case "challenge":
      return "Desafío";
    case "project":
      return "Proyecto";
    default:
      return "Actividad";
  }
}

export default function ChallengeCard({
  node,
  status,
  onClose,
  onStart,
}: ChallengeCardProps) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  // Si no hay actividad seleccionada, no mostramos la tarjeta
  if (!node) {
    return null;
  }

  const isCompleted = status === "completed";

  const nodeIcon =
    node.type === "lesson"
      ? "book-outline"
      : node.type === "exercise"
        ? "pencil-outline"
        : node.type === "challenge"
          ? "star-outline"
          : "trophy-outline";

  return (
    <Modal
      visible={node !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Botón para cerrar */}
          <Pressable
            style={styles.closeButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cerrar"
            hitSlop={touchSlop(32)}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>

          {/* Icono de la actividad */}
          <View style={styles.iconContainer}>
            <Ionicons name={nodeIcon} size={36} color={colors.secondary} />
          </View>

          <Text style={styles.type}>{getTypeLabel(node.type)}</Text>

          <Text style={styles.title}>{node.title}</Text>

          <Text style={styles.description}>{node.description}</Text>

          {/* Estado de la actividad */}
          {isCompleted && (
            <View style={styles.completedContainer}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={colors.success}
              />
              <Text style={styles.completedText}>Actividad completada</Text>
            </View>
          )}

          {/* Botón principal */}
          <Pressable
            style={styles.startButton}
            onPress={() => onStart(node.id)}
            accessibilityRole="button"
            accessibilityLabel={`${
              isCompleted ? "Volver a practicar" : "Comenzar actividad"
            }: ${node.title}`}
          >
            <Text style={styles.startButtonText}>
              {isCompleted ? "Volver a practicar" : "Comenzar actividad"}
            </Text>

            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.75)",
      justifyContent: "center",
      alignItems: "center",
      padding: theme.spacing.lg,
    },

    card: {
      width: "100%",
      maxWidth: 400,
      backgroundColor: colors.card,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.lg,
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },

    closeButton: {
      alignSelf: "flex-end",
      padding: theme.spacing.xs,
    },

    iconContainer: {
      width: 76,
      height: 76,
      borderRadius: theme.radius.full,
      backgroundColor: colors.surfaceMuted,
      justifyContent: "center",
      alignItems: "center",
      marginVertical: theme.spacing.md,
    },

    type: {
      color: colors.secondary,
      fontSize: theme.text.small,
      fontWeight: "bold",
    },

    title: {
      color: colors.text,
      fontSize: theme.text.title,
      fontWeight: "bold",
      textAlign: "center",
      marginTop: theme.spacing.sm,
    },

    description: {
      color: colors.textMuted,
      fontSize: theme.text.body,
      textAlign: "center",
      lineHeight: 22,
      marginTop: theme.spacing.md,
    },

    completedContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
      marginTop: theme.spacing.md,
    },

    completedText: {
      color: colors.success,
      fontSize: theme.text.small,
    },

    startButton: {
      width: "100%",
      backgroundColor: colors.primary,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      marginTop: theme.spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm,
    },

    startButtonText: {
      color: "#FFFFFF",
      fontSize: theme.text.body,
      fontWeight: "bold",
    },
  });
}
