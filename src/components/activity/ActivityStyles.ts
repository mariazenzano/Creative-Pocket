import { StyleSheet } from "react-native";
import { theme } from "../../constants/theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.xxl,
    flexGrow: 1,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing.md,
  },
  topBarTitle: {
    fontSize: theme.text.heading,
    fontWeight: "bold",
  },
  stepCounter: {
    fontSize: theme.text.small,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  progressTrack: {
    height: 8,
    borderRadius: theme.radius.full,
    overflow: "hidden",
    marginBottom: theme.spacing.xl,
  },
  progressFill: {
    height: "100%",
    borderRadius: theme.radius.full,
  },
  activityTitle: {
    fontSize: theme.text.title,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  introduction: {
    fontSize: theme.text.body,
    lineHeight: 23,
    textAlign: "center",
    marginBottom: theme.spacing.xl,
  },
  stepContainer: {
    flex: 1,
  },
  contentIcon: {
    width: 82,
    height: 82,
    borderRadius: 41,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: theme.spacing.lg,
  },
  stepTitle: {
    fontSize: theme.text.heading,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: theme.spacing.lg,
  },
  stepBody: {
    fontSize: theme.text.body,
    lineHeight: 25,
  },
  highlightCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.xl,
  },
  highlightText: {
    fontSize: theme.text.body,
    lineHeight: 22,
    flex: 1,
  },
  questionText: {
    fontSize: theme.text.heading,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 27,
    marginBottom: theme.spacing.xl,
  },
  optionsContainer: {
    gap: theme.spacing.md,
  },
  option: {
    borderWidth: 1,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing.sm,
  },
  correctOption: {
    borderWidth: 1,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing.sm,
  },
  incorrectOption: {
    borderWidth: 1,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing.sm,
  },
  optionLabel: {
    fontSize: theme.text.body,
    flex: 1,
  },
  selectedOptionLabel: {
    fontWeight: "bold",
  },
  feedbackCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.lg,
  },
  correctFeedback: {},
  incorrectFeedback: {},
  fireContainer: {
    width: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  fireEmoji: {
    fontSize: 32,
  },
  feedbackTextContainer: {
    flex: 1,
    gap: 4,
  },
  feedbackTitle: {
    fontSize: theme.text.body,
    fontWeight: "bold",
  },
  feedbackText: {
    fontSize: theme.text.body,
    lineHeight: 22,
    flex: 1,
  },
  completeButton: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xxl,
  },
  disabledButton: {
    opacity: 0.45,
  },
  completeButtonText: {
    fontSize: theme.text.heading,
    fontWeight: "bold",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: theme.text.title,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: theme.spacing.md,
  },
  button: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    marginTop: theme.spacing.lg,
  },
  buttonText: {
    fontWeight: "bold",
  },
  description: {
    fontSize: theme.text.body,
    textAlign: "center",
    lineHeight: 22,
  },
  activityIcon: {
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: theme.spacing.lg,
  },
  activityType: {
    fontSize: theme.text.heading,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.xxl,
  },
  infoText: {
    fontSize: theme.text.body,
    flex: 1,
    lineHeight: 21,
  },
});
