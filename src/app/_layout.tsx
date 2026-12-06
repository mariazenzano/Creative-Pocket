import { ThemeProvider } from "@/context/ThemeContext";
import {
  addDeviceNotifications,
  toNotificationItem,
} from "@/notifications/notificationStore";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === "web") return;

    const persistNotification = (notification: Notifications.Notification) => {
      void addDeviceNotifications([toNotificationItem(notification)]).catch(
        (error) =>
          console.warn("No se pudo guardar la notificación recibida.", error),
      );
    };

    const receivedSubscription =
      Notifications.addNotificationReceivedListener(persistNotification);
    const responseSubscription =
      Notifications.addNotificationResponseReceivedListener((response) => {
        persistNotification(response.notification);
      });
    const lastResponse = Notifications.getLastNotificationResponse();

    if (lastResponse) persistNotification(lastResponse.notification);

    return () => {
      receivedSubscription.remove();
      responseSubscription.remove();
    };
  }, []);

  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="IntroScreen" />
        <Stack.Screen name="Login" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ThemeProvider>
  );
}
