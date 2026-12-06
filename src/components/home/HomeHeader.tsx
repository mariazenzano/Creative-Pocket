import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import { getXPProgress } from "../../storage/xpProgress";

type HomeHeaderProps = {
  onNotificationsPress?: () => void;
};

export default function HomeHeader({ onNotificationsPress }: HomeHeaderProps) {
  const router = useRouter();
  const { colors } = useAppTheme();

  const [totalXP, setTotalXP] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadXP = async () => {
        const progress = await getXPProgress();

        if (isActive) {
          setTotalXP(progress.totalXP);
        }
      };

      loadXP();

      return () => {
        isActive = false;
      };
    }, []),
  );

  const handleProfilePress = () => {
    router.push("/profile");
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Pressable
          style={[styles.profileButton, { backgroundColor: colors.primary }]}
          onPress={handleProfilePress}
          accessibilityRole="button"
          accessibilityLabel="Abrir perfil"
        >
          <Ionicons
            name="person-outline"
            size={theme.sizes.iconSmall}
            color={colors.text}
          />
        </Pressable>
      </View>

      <View style={[styles.xpContainer, { backgroundColor: colors.border }]}>
        <Ionicons name="star" size={17} color="#F4C542" />

        <Text style={[styles.xpText, { color: colors.text }]}>
          {totalXP} XP
        </Text>
      </View>

      <Pressable
        style={[styles.iconButton, { backgroundColor: colors.border }]}
        onPress={onNotificationsPress}
        accessibilityRole="button"
        accessibilityLabel="Ver notificaciones"
      >
        <Ionicons
          name="notifications-outline"
          size={theme.sizes.iconSmall}
          color={colors.text}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.lg,
    width: "100%",
  },

  searchContainer: {
    flex: 1,
    minWidth: 0,
    height: theme.sizes.avatar,
    flexDirection: "row",
    alignItems: "center",
  },

  xpContainer: {
    height: theme.sizes.touchTarget,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.md,
  },

  xpText: {
    fontSize: theme.text.small,
    fontWeight: "bold",
  },

  iconButton: {
    width: theme.sizes.avatar,
    height: theme.sizes.avatar,
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center",
  },

  profileButton: {
    width: theme.sizes.avatar,
    height: theme.sizes.avatar,
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
});
