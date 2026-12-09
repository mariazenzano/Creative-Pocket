import Ionicons from "@expo/vector-icons/Ionicons";
import { Animated, Pressable, ScrollView, Text, View } from "react-native";

import { touchSlop } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import type { ActivityStep } from "../../types/activity";
import type { MapNode } from "../../types/map";
import { getActivityLabel } from "./ActivityLogic";
import { styles } from "./ActivityStyles";

type Props = {
  activity: MapNode;
  activityTitle: string;
  introduction: string;
  currentStep?: ActivityStep;
  currentStepIndex: number;
  totalSteps: number;
  progressPercentage: number;
  selectedOptionId: string | null;
  selectedOption?: { isCorrect: boolean };
  shakeX: Animated.Value;
  fireScale: Animated.Value;
  isSaving: boolean;
  isQuestion: boolean;
  isLastStep: boolean;
  onBack: () => void;
  onSelectOption: (optionId: string) => void;
  onNext: () => void;
};

export function ActivityLessonView({
  activity,
  activityTitle,
  introduction,
  currentStep,
  currentStepIndex,
  totalSteps,
  progressPercentage,
  selectedOptionId,
  selectedOption,
  shakeX,
  fireScale,
  isSaving,
  isQuestion,
  isLastStep,
  onBack,
  onSelectOption,
  onNext,
}: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Pressable
            style={styles.backButton}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Volver"
            accessibilityHint="Regresa a la pantalla anterior"
            hitSlop={touchSlop(44)}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={colors.text}
              accessible={false}
            />
          </Pressable>

          <Text style={[styles.topBarTitle, { color: colors.text }]}>
            {getActivityLabel(activity.type)}
          </Text>

          <Text style={[styles.stepCounter, { color: colors.textMuted }]}>
            {currentStepIndex + 1}/{totalSteps}
          </Text>
        </View>

        <View style={[styles.progressTrack, { backgroundColor: colors.card }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progressPercentage}%`,
                backgroundColor: colors.primary,
              },
            ]}
          />
        </View>

        <Text style={[styles.activityTitle, { color: colors.text }]}>
          {activityTitle}
        </Text>

        <Text style={[styles.introduction, { color: colors.textMuted }]}>
          {introduction}
        </Text>

        {currentStep?.type === "content" && (
          <View style={styles.stepContainer}>
            <View
              style={[
                styles.contentIcon,
                { backgroundColor: colors.surfaceMuted },
              ]}
            >
              <Ionicons
                name="bulb-outline"
                size={38}
                color={colors.primary}
                accessible={false}
              />
            </View>

            <Text style={[styles.stepTitle, { color: colors.text }]}>
              {currentStep.title}
            </Text>

            <Text style={[styles.stepBody, { color: colors.text }]}>
              {currentStep.body}
            </Text>

            {currentStep.highlight && (
              <View
                style={[styles.highlightCard, { backgroundColor: colors.card }]}
              >
                <Ionicons
                  name="sparkles-outline"
                  size={24}
                  color={colors.secondary}
                  accessible={false}
                />

                <Text style={[styles.highlightText, { color: colors.text }]}>
                  {currentStep.highlight}
                </Text>
              </View>
            )}
          </View>
        )}

        {currentStep?.type === "question" && (
          <Animated.View
            style={[
              styles.stepContainer,
              { transform: [{ translateX: shakeX }] },
            ]}
          >
            <View
              style={[
                styles.contentIcon,
                { backgroundColor: colors.surfaceMuted },
              ]}
            >
              <Ionicons
                name="help-circle-outline"
                size={38}
                color={colors.primary}
                accessible={false}
              />
            </View>

            <Text style={[styles.stepTitle, { color: colors.text }]}>
              Comprueba lo aprendido
            </Text>

            <Text style={[styles.questionText, { color: colors.text }]}>
              {currentStep.prompt}
            </Text>

            <View style={styles.optionsContainer}>
              {currentStep.options.map((option) => {
                const isSelected = selectedOptionId === option.id;
                const isRevealed =
                  selectedOptionId !== null && (option.isCorrect || isSelected);

                const optionStyle =
                  option.isCorrect && selectedOptionId !== null
                    ? [
                        styles.correctOption,
                        {
                          backgroundColor: colors.success,
                          borderColor: colors.success,
                        },
                      ]
                    : isSelected
                      ? [
                          styles.incorrectOption,
                          {
                            backgroundColor: colors.error,
                            borderColor: colors.error,
                          },
                        ]
                      : [
                          styles.option,
                          {
                            backgroundColor: colors.card,
                            borderColor: colors.border,
                          },
                        ];

                return (
                  <Pressable
                    key={option.id}
                    style={optionStyle}
                    disabled={selectedOptionId !== null}
                    onPress={() => onSelectOption(option.id)}
                    accessibilityRole="button"
                    accessibilityLabel={option.label}
                    accessibilityState={{
                      disabled: selectedOptionId !== null,
                      selected: isSelected,
                    }}
                  >
                    <Text
                      style={[
                        styles.optionLabel,
                        {
                          color: isRevealed ? "#FFFFFF" : colors.text,
                          fontWeight: isRevealed ? "bold" : "normal",
                        },
                      ]}
                    >
                      {option.label}
                    </Text>

                    {selectedOptionId !== null && option.isCorrect && (
                      <Ionicons
                        name="checkmark-circle"
                        size={22}
                        color="#FFFFFF"
                        accessible={false}
                      />
                    )}

                    {isSelected && !option.isCorrect && (
                      <Ionicons
                        name="close-circle"
                        size={22}
                        color="#FFFFFF"
                        accessible={false}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>

            {selectedOptionId !== null && (
              <View
                style={[
                  styles.feedbackCard,
                  {
                    backgroundColor: selectedOption?.isCorrect
                      ? `${colors.success}22`
                      : colors.card,
                  },
                ]}
              >
                {selectedOption?.isCorrect ? (
                  <Animated.View
                    style={[
                      styles.fireContainer,
                      { transform: [{ scale: fireScale }] },
                    ]}
                  >
                    <Text style={styles.fireEmoji}>🔥</Text>
                  </Animated.View>
                ) : (
                  <Ionicons
                    name="information-circle"
                    size={28}
                    color={colors.secondary}
                    accessible={false}
                  />
                )}

                <View style={styles.feedbackTextContainer}>
                  <Text style={[styles.feedbackTitle, { color: colors.text }]}>
                    {selectedOption?.isCorrect
                      ? "¡Excelente!"
                      : "¡Sigue aprendiendo!"}
                  </Text>

                  <Text style={[styles.feedbackText, { color: colors.text }]}>
                    {currentStep.explanation}
                  </Text>
                </View>
              </View>
            )}
          </Animated.View>
        )}

        <Pressable
          style={[
            styles.completeButton,
            { backgroundColor: colors.buttonPrimary },
            (isSaving || (isQuestion && selectedOptionId === null)) &&
              styles.disabledButton,
          ]}
          onPress={onNext}
          disabled={isSaving || (isQuestion && selectedOptionId === null)}
          accessibilityRole="button"
          accessibilityLabel={
            isSaving ? "Guardando" : isLastStep ? "Ver resultados" : "Continuar"
          }
          accessibilityState={{
            disabled: isSaving || (isQuestion && selectedOptionId === null),
          }}
        >
          <Text style={[styles.completeButtonText, { color: "#FFFFFF" }]}>
            {isSaving
              ? "Guardando..."
              : isLastStep
                ? "Ver resultados"
                : "Continuar"}
          </Text>

          <Ionicons
            name={isLastStep ? "trophy-outline" : "arrow-forward"}
            size={22}
            color="#FFFFFF"
            accessible={false}
          />
        </Pressable>
      </ScrollView>
    </View>
  );
}
