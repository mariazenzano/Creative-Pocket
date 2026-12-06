import { useFocusEffect, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Animated, { FadeInDown } from "react-native-reanimated";

import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import { getWeeklyLearningMinutes } from "@/storage/learningTime";
import { getCompletedNodeIds, getPracticeStreak } from "@/storage/mapProgress";
import { loadUser } from "@/storage/user";

import { activityContents } from "@/data/activityContent";
import { mapNodes } from "@/data/mapNodes";

import Heading from "@/components/common/Heading";
import DailyChallenges, {
  type Challenge,
} from "@/components/home/DailyChallenges";

import HomeHeader from "@/components/home/HomeHeader";
import type { Lesson } from "@/components/home/LessonCard";
import LessonCarousel from "@/components/home/LessonCarousel";
import StreakCalendar from "@/components/home/StreakCalendar";
import WeeklyMinutes from "@/components/home/WeeklyMinutes";

import BackgroundGlow from "../../components/home/BackgroundGlow";
import GreetingSection from "../../components/home/GreetingSection";

export default function Index() {
  const router = useRouter();
  const { colors } = useAppTheme();

  const [userName, setUserName] = useState("creativo");
  const [completedNodeIds, setCompletedNodeIds] = useState<string[]>([]);
  const [weeklyMinutes, setWeeklyMinutes] = useState(0);
  const [practiceDates, setPracticeDates] = useState<string[]>([]);
  const [streakDays, setStreakDays] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadHomeData = async () => {
        try {
          const [user, completedNodes, minutes, streakData] = await Promise.all(
            [
              loadUser(),
              getCompletedNodeIds(),
              getWeeklyLearningMinutes(),
              getPracticeStreak(),
            ],
          );

          if (isActive) {
            if (user) {
              setUserName(user.name);
            }

            setCompletedNodeIds(completedNodes);
            setWeeklyMinutes(minutes);
            setPracticeDates(streakData.practiceDates);
            setStreakDays(streakData.streakDays);
          }
        } catch (error) {
          console.warn("Error loading Home data:", error);
        }
      };

      loadHomeData();

      return () => {
        isActive = false;
      };
    }, []),
  );

  const availableNodes = mapNodes.filter((node) => {
    const hasContent = activityContents.some(
      (activity) => activity.nodeId === node.id,
    );

    const isUnlocked = node.requiredNodeIds.every((requiredId) =>
      completedNodeIds.includes(requiredId),
    );

    const isCompleted = completedNodeIds.includes(node.id);

    return hasContent && (isUnlocked || isCompleted);
  });

  const lessons: Lesson[] = availableNodes.map((node) => {
    const activity = activityContents.find((item) => item.nodeId === node.id);

    const questionCount =
      activity?.steps.filter((step) => step.type === "question").length ?? 0;

    const isCompleted = completedNodeIds.includes(node.id);

    const activityImages: Record<string, string> = {
      lesson: "📘",
      exercise: "✏️",
      challenge: "🎯",
      project: "🚀",
    };

    return {
      id: node.id,
      title: node.title,
      questions: questionCount,
      progress: isCompleted ? 100 : 0,
      image: activityImages[node.type] ?? "🎨",
    };
  });

  const challenges: Challenge[] = availableNodes
    .filter(
      (node) => node.type !== "lesson" && !completedNodeIds.includes(node.id),
    )
    .slice(0, 3)
    .map((node) => {
      const activity = activityContents.find((item) => item.nodeId === node.id);

      const questionCount =
        activity?.steps.filter((step) => step.type === "question").length ?? 0;

      return {
        id: node.id,
        title: node.title,
        description: node.description,
        points: questionCount * 10,
      };
    });

  const handleContinueLesson = (id: string) => {
    router.push({
      pathname: "/actividad/[nodeId]",
      params: { nodeId: id },
    });
  };

  const handleStartChallenge = (id: string) => {
    handleContinueLesson(id);
  };

  return (
    <>
      <Head>
        <title>Inicio | Creative Pocket</title>
        <meta
          name="description"
          content="Continúa tus lecciones de diseño, UI y UX, revisa tu racha semanal y completa tus retos diarios en Creative Pocket."
        />
      </Head>

      <SafeAreaView
        style={[styles.screen, { backgroundColor: colors.background }]}
      >
        <Heading level={1} style={styles.srOnly}>
          Inicio de Creative Pocket
        </Heading>

        <BackgroundGlow />

        <ScrollView contentContainerStyle={styles.content}>
          <Animated.View entering={FadeInDown.delay(0).duration(350)}>
            <HomeHeader
              onNotificationsPress={() => router.push("/Notifications")}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(100).duration(350)}>
            <GreetingSection name={userName} />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(350)}>
            <LessonCarousel
              lessons={lessons}
              onContinue={handleContinueLesson}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(300).duration(350)}>
            <StreakCalendar
              practiceDates={practiceDates}
              streakDays={streakDays}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(400).duration(350)}>
            <WeeklyMinutes minutes={weeklyMinutes} />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(500).duration(350)}>
            <DailyChallenges
              challenges={challenges}
              onStartChallenge={handleStartChallenge}
            />
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: theme.spacing.xl,
    gap: 25,
    paddingBottom: 35,
  },

  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
  },
});
