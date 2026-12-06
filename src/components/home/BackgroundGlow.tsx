import { StyleSheet, View } from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

import { useAppTheme } from "@/context/ThemeContext";

export default function BackgroundGlow() {
  const { colors, isDark } = useAppTheme();

  const primaryOpacity = isDark ? 0.55 : 0.18;
  const secondaryOpacity = isDark ? 0.2 : 0.07;

  return (
    <View pointerEvents="none" style={styles.container}>
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient
            id="glow"
            cx="0"
            cy="-60"
            r="380"
            gradientUnits="userSpaceOnUse"
          >
            <Stop
              offset="0%"
              stopColor={colors.primarySoft}
              stopOpacity={primaryOpacity}
            />

            <Stop
              offset="45%"
              stopColor={colors.primary}
              stopOpacity={secondaryOpacity}
            />

            <Stop offset="100%" stopColor={colors.primary} stopOpacity={0} />
          </RadialGradient>
        </Defs>

        <Rect x="0" y="0" width="100%" height="100%" fill="url(#glow)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
});
