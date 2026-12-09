import ActivityCardList from "@/components/ActivityCardList";
import OnboardingInfoStep from "@/components/onboarding/OnboardingInfoStep";
import { onboardingInfoSteps } from "@/components/onboarding/onboardingSteps";
import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import {
  saveOnboardingStatus,
  type OnboardingStatus,
} from "@/storage/onboarding";
import { loadUser } from "@/storage/user";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/common/BackButton";
import OnboardingHero from "../components/OnboardingHero";
import PaginationDots from "../components/PaginationDots";
import PrimaryButton from "../components/PrimaryButton";

// Paso 1: selección de áreas + pasos informativos (XP, retos, mapa)
const TOTAL_STEPS = 1 + onboardingInfoSteps.length;

export default function Index() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  const [step, setStep] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const isFinishingRef = useRef(false);

  const isFirstStep = step === 0;
  const isLastStep = step === TOTAL_STEPS - 1;

  // Botón físico de Android: vuelve al paso anterior dentro del onboarding
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (step === 0) return false;
        setStep((current) => current - 1);
        return true;
      },
    );

    return () => subscription.remove();
  }, [step]);

  const handleBack = () => {
    if (!isFirstStep) {
      setStep((current) => current - 1);
      return;
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/Login");
    }
  };

  // Guarda el estado para que el onboarding no vuelva a aparecer y va a Inicio
  const finishOnboarding = async (status: OnboardingStatus) => {
    // La ref evita guardar y navegar dos veces si se pulsa muy rápido
    if (isFinishingRef.current) return;
    isFinishingRef.current = true;
    setIsFinishing(true);

    try {
      const user = await loadUser();

      if (user) {
        await saveOnboardingStatus(user.name, status);
      }
    } catch (error) {
      console.warn("No se pudo guardar el estado del onboarding:", error);
    }

    router.replace("/(tabs)");
  };

  const handleNext = () => {
    if (isLastStep) {
      void finishOnboarding("completed");
      return;
    }

    setStep((current) => current + 1);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <BackButton onPress={handleBack} />

        {isFirstStep ? (
          <>
            <OnboardingHero />
            <ActivityCardList />
          </>
        ) : (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <OnboardingInfoStep info={onboardingInfoSteps[step - 1]} />
          </ScrollView>
        )}

        <PaginationDots total={TOTAL_STEPS} current={step} />

        <PrimaryButton
          label={isLastStep ? "Comenzar" : "Siguiente"}
          onPress={handleNext}
        />

        {!isLastStep && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Saltar onboarding"
            onPress={() => void finishOnboarding("skipped")}
            disabled={isFinishing}
            style={({ pressed }) => [
              styles.skipButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.skipText}>Saltar</Text>
          </Pressable>
        )}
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
    scroll: {
      flexGrow: 0,
      flexShrink: 1,
      width: "100%",
    },
    scrollContent: {
      paddingVertical: theme.spacing.md,
    },
    skipButton: {
      minHeight: theme.sizes.touchTarget,
      paddingHorizontal: theme.spacing.lg,
      alignItems: "center",
      justifyContent: "center",
    },
    skipText: {
      color: colors.textMuted,
      fontSize: theme.text.body,
      fontWeight: "600",
    },
    pressed: {
      opacity: 0.7,
    },
  });
}
