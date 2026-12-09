import { theme } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import { StyleSheet, View } from "react-native";

type Props = {
  total?: number;
  current?: number;
};

export default function PaginationDots({ total = 3, current = 0 }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View
      style={styles.contenedor}
      accessible
      accessibilityLabel={`Paso ${current + 1} de ${total}`}
    >
      {Array.from({ length: total }, (_, index) => (
        <View
          key={index}
          style={index === current ? styles.destacado : styles.circulo}
        />
      ))}
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    circulo: {
      width: 10,
      height: 10,
      borderRadius: 10,
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },

    destacado: {
      width: 10,
      height: 10,
      borderRadius: 10,
      backgroundColor: colors.primarySoft,
      borderWidth: 1,
      borderColor: colors.primarySoft,
      alignItems: "center",
      justifyContent: "center",
    },
    contenedor: {
      flexDirection: "row",
      gap: theme.spacing.sm,
      paddingTop: theme.spacing.xl,
    },
  });
}
