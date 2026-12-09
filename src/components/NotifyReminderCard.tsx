import Ionicons from "@expo/vector-icons/Ionicons";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAppTheme } from "@/context/ThemeContext";
import { useDailyReminder } from "@/notifications/useDailyReminder";

import { styles } from "./NotifyReminderCard.styles";

export default function NotifyReminderCard() {
  const { colors } = useAppTheme();

  const {
    errorMessage,
    handleReminderToggle,
    handleRequestPermission,
    handleSaveReminder,
    handleTestNotification,
    hourInput,
    isLoading,
    isSaving,
    isTimeValid,
    minuteInput,
    permissionGranted,
    permissionRequested,
    reminder,
    testMessage,
    timeValidationMessage,
    updateHourInput,
    updateMinuteInput,
  } = useDailyReminder();

  const busy = isSaving;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
      ]}
    >
      <View style={styles.heading}>
        <Ionicons
          name="notifications-outline"
          size={22}
          color={colors.primarySoft}
        />

        <View style={styles.headingText}>
          <Text style={[styles.title, { color: colors.text }]}>
            Recordatorio diario
          </Text>

          <Text style={[styles.description, { color: colors.textMuted }]}>
            Continúa aprendiendo diseño con un aviso a la hora que elijas.
          </Text>
        </View>
      </View>

      {isLoading ? (
        <ActivityIndicator color={colors.primarySoft} />
      ) : Platform.OS === "web" ? (
        <Text style={[styles.description, { color: colors.textMuted }]}>
          Los recordatorios funcionan desde la app en tu celular.
        </Text>
      ) : reminder ? (
        <View style={styles.activeRow}>
          <View style={styles.activeInfo}>
            <Text style={[styles.statusTitle, { color: colors.text }]}>
              {permissionGranted
                ? "Te avisamos todos los días a " +
                  [reminder.hour, reminder.minute]
                    .map((part) => String(part).padStart(2, "0"))
                    .join(":")
                : "Avisos desactivados en los ajustes del celular"}
            </Text>

            {!permissionGranted && (
              <Text style={[styles.description, { color: colors.textMuted }]}>
                Actívalos en los ajustes o apaga este recordatorio.
              </Text>
            )}
          </View>

          <Switch
            value
            onValueChange={handleReminderToggle}
            disabled={busy}
            accessibilityRole="switch"
            accessibilityLabel="Apagar recordatorio diario"
            trackColor={{
              false: colors.surfaceMuted,
              true: colors.primarySoft,
            }}
            thumbColor={colors.card}
          />
        </View>
      ) : !permissionGranted ? (
        <View style={styles.permissionSection}>
          <View style={styles.statusRow}>
            <Ionicons
              name={
                permissionRequested
                  ? "notifications-off-outline"
                  : "notifications-outline"
              }
              size={20}
              color={colors.primarySoft}
            />

            <Text style={[styles.description, { color: colors.textMuted }]}>
              {permissionRequested
                ? "Sin permiso. Puedes activarlo en los ajustes del celular."
                : "¿Te avisamos cada día para que no pierdas tu ritmo?"}
            </Text>
          </View>

          <Pressable
            style={[
              styles.button,
              { backgroundColor: colors.buttonPrimary },
              busy && styles.buttonDisabled,
            ]}
            onPress={handleRequestPermission}
            disabled={busy}
            accessibilityRole="button"
            accessibilityLabel={busy ? "Solicitando permiso" : "Avísame"}
            accessibilityState={{ disabled: busy }}
          >
            <Text style={[styles.buttonText, { color: "#FFFFFF" }]}>
              {busy ? "Solicitando permiso..." : "Avísame"}
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.form}>
          <Text style={[styles.statusTitle, { color: colors.text }]}>
            ¿A qué hora te avisamos?
          </Text>

          <View style={styles.timeFields}>
            <View style={styles.timeField}>
              <Text style={[styles.fieldLabel, { color: colors.textMuted }]}>
                Hora (0–23)
              </Text>

              <TextInput
                value={hourInput}
                onChangeText={updateHourInput}
                keyboardType="number-pad"
                maxLength={2}
                style={[
                  styles.timeInput,
                  {
                    backgroundColor: colors.card,
                    color: colors.text,
                    borderColor: colors.border,
                  },
                ]}
                placeholderTextColor={colors.textMuted}
                accessibilityLabel="Hora del recordatorio"
              />
            </View>

            <View style={styles.timeField}>
              <Text style={[styles.fieldLabel, { color: colors.textMuted }]}>
                Minuto (0–59)
              </Text>

              <TextInput
                value={minuteInput}
                onChangeText={updateMinuteInput}
                keyboardType="number-pad"
                maxLength={2}
                style={[
                  styles.timeInput,
                  {
                    backgroundColor: colors.card,
                    color: colors.text,
                    borderColor: colors.border,
                  },
                ]}
                placeholderTextColor={colors.textMuted}
                accessibilityLabel="Minuto del recordatorio"
              />
            </View>
          </View>

          {timeValidationMessage && (
            <Text style={[styles.error, { color: colors.error }]}>
              {timeValidationMessage}
            </Text>
          )}

          <Pressable
            style={[
              styles.button,
              { backgroundColor: colors.buttonPrimary },
              (!isTimeValid || busy) && styles.buttonDisabled,
            ]}
            onPress={handleSaveReminder}
            disabled={!isTimeValid || busy}
            accessibilityRole="button"
            accessibilityLabel={busy ? "Guardando" : "Guardar recordatorio"}
            accessibilityState={{ disabled: !isTimeValid || busy }}
          >
            <Text style={[styles.buttonText, { color: "#FFFFFF" }]}>
              {busy ? "Guardando..." : "Guardar recordatorio"}
            </Text>
          </Pressable>
        </View>
      )}

      {Platform.OS !== "web" && (
        <View style={[styles.testSection, { borderTopColor: colors.border }]}>
          <Pressable
            style={[
              styles.testButton,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.border,
              },
              busy && styles.buttonDisabled,
            ]}
            onPress={handleTestNotification}
            disabled={busy || Boolean(testMessage)}
            accessibilityRole="button"
            accessibilityLabel={
              busy ? "Preparando prueba" : "Probar aviso en 10 segundos"
            }
            accessibilityState={{ disabled: busy || Boolean(testMessage) }}
          >
            <Text style={[styles.testButtonText, { color: colors.text }]}>
              {busy ? "Preparando prueba..." : "Probar aviso en 10 segundos"}
            </Text>
          </Pressable>

          <Text style={[styles.description, { color: colors.textMuted }]}>
            Al tocarlo, permite las notificaciones y deja la app minimizada para
            ver el aviso en el celular.
          </Text>

          {testMessage && (
            <Text style={[styles.success, { color: colors.success }]}>
              {testMessage}
            </Text>
          )}
        </View>
      )}

      {errorMessage && (
        <Text style={[styles.error, { color: colors.error }]}>
          {errorMessage}
        </Text>
      )}
    </View>
  );
}
