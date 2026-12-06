import ActivityCardList from "@/components/ActivityCardList";
import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/common/BackButton";
import OnboardingHero from "../components/OnboardingHero";
import PaginationDots from "../components/PaginationDots";
import PrimaryButton from "../components/PrimaryButton";

export default function Index() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <BackButton onPress={() => router.back()} />
        <OnboardingHero />
        <ActivityCardList />
        <PaginationDots />

        <PrimaryButton
          label="Continuar"
          onPress={() => router.replace("/(tabs)")}
        />
      </View>
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      flexGrow: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingBottom: theme.spacing.xl,
    },
  });
}
