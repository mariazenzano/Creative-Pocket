import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { palette, type AppColors } from "@/constants/colors";
import { touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

import type { NotificationItem } from "./types";

type Props = {
  notification: NotificationItem;
  onDelete: (id: string) => void;
};

export default function NotificationCard({ notification, onDelete }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.card}>
      <View style={styles.mascotWrap}>
        <Ionicons
          name={notification.icon}
          size={18}
          color="#FFFFFF"
          style={styles.iconBadge}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{notification.title}</Text>
        <Text style={styles.time}>{notification.time}</Text>
        <Text style={styles.message}>{notification.message}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Borrar notificación: ${notification.title}`}
        onPress={() => onDelete(notification.id)}
        hitSlop={touchSlop(30, 34)}
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons name="trash-outline" size={16} color={colors.primarySoft} />
      </Pressable>
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    card: {
      minHeight: 112,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      padding: 12,
      borderRadius: 16,
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.border,
    },
    mascotWrap: {
      width: 48,
      height: 54,
      alignItems: "center",
      justifyContent: "center",
    },
    iconBadge: {
      backgroundColor: palette.primary[300],
      borderRadius: 10,
      padding: 4,
    },
    content: {
      flex: 1,
      gap: 4,
    },
    title: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "700",
    },
    time: {
      color: colors.textMuted,
      fontSize: 12,
    },
    message: {
      color: colors.textMuted,
      fontSize: 12,
      lineHeight: 15,
    },
    deleteButton: {
      width: 30,
      height: 34,
      alignItems: "center",
      justifyContent: "center",
    },
    pressed: {
      opacity: 0.72,
    },
  });
}
