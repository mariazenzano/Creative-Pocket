
import { StyleSheet } from "react-native";

import { theme } from "@/constants/theme";

export const styles = StyleSheet.create({
  card: {
    width: "100%",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
  },

  heading: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },

  headingText: {
    flex: 1,
    gap: theme.spacing.xs,
  },

  title: {
    fontSize: theme.text.heading,
    fontWeight: "700",
  },

  description: {
    fontSize: theme.text.small,
    lineHeight: 18,
    flexShrink: 1,
  },

  statusTitle: {
    fontSize: theme.text.body,
    fontWeight: "600",
    flexShrink: 1,
  },

  permissionSection: {
    gap: theme.spacing.md,
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },

  form: {
    gap: theme.spacing.md,
  },

  timeFields: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },

  timeField: {
    flex: 1,
    gap: theme.spacing.xs,
  },

  fieldLabel: {
    fontSize: theme.text.small,
  },

  timeInput: {
    minHeight: theme.sizes.touchTarget,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    fontSize: theme.text.body,
  },

  button: {
    minHeight: theme.sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    fontSize: theme.text.body,
    fontWeight: "700",
  },

  activeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },

  activeInfo: {
    flex: 1,
    gap: theme.spacing.xs,
  },

  error: {
    fontSize: theme.text.small,
  },

  testSection: {
    gap: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
  },

  testButton: {
    minHeight: theme.sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
  },

  testButtonText: {
    fontSize: theme.text.body,
    fontWeight: "700",
  },

  success: {
    fontSize: theme.text.small,
  },
});
