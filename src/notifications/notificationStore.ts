import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

import type { NotificationItem } from "@/components/notification/types";

const NOTIFICATIONS_KEY = "creative-pocket:notifications";
const notificationListeners = new Set<(items: NotificationItem[]) => void>();

const initialNotifications: NotificationItem[] = [
  {
    id: "xp",
    title: "+300 XP listos para reclamar",
    time: "Lunes, 20:31",
    message:
      'Tienes 3 retos nuevos disponibles. Completa “Cazador de Tipografías” antes de medianoche.',
    icon: "sparkles-outline",
  },
  {
    id: "lesson",
    title: "¡Estás a solo 2 minutos de terminar!",
    time: "Lunes, 18:30",
    message:
      'Dejaste “Jerarquía Tipográfica” al 80%. Entra y termina este concepto hoy.',
    icon: "book-outline",
  },
  {
    id: "tip",
    title: "Atajo de Figma del día",
    time: "Lunes, 10:03",
    message:
      "Presiona Shift + A para aplicar Auto Layout en un segundo. Ponlo a prueba en tu próximo reto.",
    icon: "bulb-outline",
  },
];

export async function loadNotifications(): Promise<NotificationItem[]> {
  const saved = await AsyncStorage.getItem(NOTIFICATIONS_KEY);

  if (saved === null) {
    await saveNotifications(initialNotifications);
    return initialNotifications;
  }

  try {
    const parsed: unknown = JSON.parse(saved);

    if (Array.isArray(parsed)) {
      return parsed as NotificationItem[];
    }
  } catch {
    // Replace invalid saved data with the initial notification list.
  }

  await saveNotifications(initialNotifications);
  return initialNotifications;
}

export function saveNotifications(
  notifications: NotificationItem[],
): Promise<void> {
  return AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications)).then(
    () => {
      notificationListeners.forEach((listener) => listener(notifications));
    },
  );
}

export function subscribeToNotifications(
  listener: (items: NotificationItem[]) => void,
): () => void {
  notificationListeners.add(listener);
  return () => notificationListeners.delete(listener);
}

export function toNotificationItem(
  notification: Notifications.Notification,
): NotificationItem {
  const content = notification.request.content;
  const receivedAt = new Date(notification.date);

  return {
    id: `device:${notification.request.identifier}`,
    title: content.title?.trim() || "Creative Pocket",
    time: receivedAt.toLocaleString("es-BO", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    }),
    message: content.body?.trim() || "Tienes una nueva notificación.",
    icon: "notifications-outline",
  };
}

export async function addDeviceNotifications(
  received: NotificationItem[],
): Promise<NotificationItem[]> {
  if (received.length === 0) return loadNotifications();

  const current = await loadNotifications();
  const knownIds = new Set(current.map((item) => item.id));
  const fresh = received.filter((item) => !knownIds.has(item.id));
  const merged = [...fresh.reverse(), ...current];

  if (fresh.length > 0) {
    await saveNotifications(merged);
  }

  return merged;
}

export async function syncPresentedNotifications(): Promise<NotificationItem[]> {
  if (Platform.OS === "web") return loadNotifications();

  const presented = await Notifications.getPresentedNotificationsAsync();
  return addDeviceNotifications(presented.map(toNotificationItem));
}
