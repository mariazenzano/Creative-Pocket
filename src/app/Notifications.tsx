import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ClearNotificationsButton from "@/components/notification/ClearNotificationsButton";
import NotificationsEmptyState from "@/components/notification/NotificationsEmptyState";
import NotificationSettingsModal from "@/components/notification/NotificationSettingsModal";
import NotificationsHeader from "@/components/notification/NotificationsHeader";
import NotificationsList from "@/components/notification/NotificationsList";
import type { NotificationItem } from "@/components/notification/types";
import { theme, touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import {
  loadNotifications,
  saveNotifications,
  subscribeToNotifications,
  syncPresentedNotifications,
} from "@/notifications/notificationStore";

export default function Notifications() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  // Título específico para la versión web
  useEffect(() => {
    if (Platform.OS === "web") {
      document.title = "Notificaciones | Creative Pocket";
    }
  }, []);

  const [notifications, setNotifications] = useState<NotificationItem[] | null>(
    null,
  );
  const [settingsVisible, setSettingsVisible] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = subscribeToNotifications((items) => {
      if (isMounted) setNotifications(items);
    });

    loadNotifications()
      .then((savedNotifications) => {
        if (isMounted) setNotifications(savedNotifications);
      })
      .catch(() => {
        if (isMounted) {
          setNotifications([]);
          Alert.alert(
            "Error",
            "No se pudieron cargar las notificaciones guardadas.",
          );
        }
      });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      syncPresentedNotifications()
        .then((items) => {
          if (isActive) setNotifications(items);
        })
        .catch(() => {
          // Keep saved notifications if the device tray cannot be read.
        });

      return () => {
        isActive = false;
      };
    }, []),
  );

  const persist = (items: NotificationItem[]) => {
    void saveNotifications(items).catch(() => {
      Alert.alert("Error", "No se pudieron guardar los cambios.");
    });
  };

  const deleteNotification = (id: string) => {
    setNotifications((current) => {
      if (current === null) return null;

      const next = current.filter((notification) => notification.id !== id);

      persist(next);
      return next;
    });
  };

  const clearNotifications = () => {
    setNotifications([]);
    persist([]);
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <NotificationsHeader onBack={() => router.back()} />

      <View style={styles.actionsRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Abrir configuración de avisos"
          hitSlop={touchSlop(48, 36)}
          onPress={() => setSettingsVisible(true)}
          style={({ pressed }) => [
            styles.settingsButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name="settings-outline"
            size={16}
            color={colors.primarySoft}
          />

          <Text style={styles.settingsTitle}>Configurar avisos</Text>
        </Pressable>

        {notifications && notifications.length > 0 && (
          <ClearNotificationsButton onPress={clearNotifications} />
        )}
      </View>

      <NotificationSettingsModal
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
      />

      {notifications === null ? null : notifications.length > 0 ? (
        <NotificationsList
          notifications={notifications}
          onDelete={deleteNotification}
        />
      ) : (
        <NotificationsEmptyState />
      )}
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    screen: {
      paddingTop: theme.spacing.xl,
      flex: 1,
      paddingHorizontal: 20,
      backgroundColor: colors.background,
    },
    actionsRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    settingsButton: {
      minHeight: 36,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: theme.radius.md,
      backgroundColor: colors.card,
    },
    settingsTitle: {
      color: colors.text,
      fontSize: theme.text.small,
      fontWeight: "700",
    },
    pressed: {
      opacity: 0.75,
    },
  });
}
