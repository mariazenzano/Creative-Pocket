import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

export type IoniconName = ComponentProps<typeof Ionicons>["name"];

export type OnboardingInfoItem = {
  icon: IoniconName;
  title: string;
  description: string;
  // Color propio del elemento (por ejemplo, el de cada isla)
  accentColor?: string;
};

export type OnboardingInfo = {
  icon: IoniconName;
  title: string;
  highlight: string;
  subtitle: string;
  items: OnboardingInfoItem[];
};

type Props = {
  info: OnboardingInfo;
};

export default function OnboardingInfoStep({ info }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <View style={styles.iconoPrincipal}>
          <Ionicons name={info.icon} size={32} color={colors.primarySoft} />
        </View>

        <Text style={styles.titulo} accessibilityRole="header">
          {info.title} <Text style={styles.destacado}>{info.highlight}</Text>
        </Text>

        <Text style={styles.subtitulo}>{info.subtitle}</Text>
      </View>

      <View style={styles.lista}>
        {info.items.map((item) => {
          const accent = item.accentColor ?? colors.primarySoft;

          return (
            <View key={item.title} style={styles.card}>
              <View
                style={[
                  styles.icono,
                  { borderColor: accent, backgroundColor: `${accent}22` },
                ]}
              >
                <Ionicons name={item.icon} size={20} color={accent} />
              </View>

              <View style={styles.textos}>
                <Text style={styles.cardTitulo}>{item.title}</Text>
                <Text style={styles.cardDescripcion}>{item.description}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    contenedor: {
      width: "100%",
      paddingHorizontal: 20,
      gap: theme.spacing.lg,
    },
    encabezado: {
      gap: 15,
      paddingVertical: theme.spacing.md,
    },
    iconoPrincipal: {
      width: theme.sizes.iconLarge,
      height: theme.sizes.iconLarge,
      borderRadius: theme.radius.lg,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.primarySoft,
    },
    titulo: {
      fontSize: theme.text.display,
      color: colors.primarySoft,
      fontWeight: "900",
    },
    destacado: {
      color: colors.secondary,
    },
    subtitulo: {
      color: colors.textMuted,
      fontSize: theme.text.subtitle,
      fontWeight: "500",
    },
    lista: {
      gap: 15,
    },
    card: {
      flexDirection: "row",
      alignItems: "center",
      padding: 14,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.primarySoft,
      borderRadius: 8,
      gap: 14,
    },
    icono: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    textos: {
      flex: 1,
      gap: 2,
    },
    cardTitulo: {
      color: colors.text,
      fontSize: theme.text.heading,
      fontWeight: "600",
    },
    cardDescripcion: {
      color: colors.textMuted,
      fontSize: theme.text.body,
    },
  });
}
