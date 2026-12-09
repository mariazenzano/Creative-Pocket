import { useRouter } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

export default function IntroScreen() {
  const router = useRouter();

  // Valores para controlar la aparición del botón
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(40)).current;

  // Configuración y reproducción del video introductorio
  const player = useVideoPlayer(
    require("../../assets/video/creative-pocket.mp4"),
    (player) => {
      player.loop = false;
      player.muted = true;
      player.playbackRate = 1.5;
      player.play();
    },
  );

  // Cuando termina el video, navegar al inicio de sesión
  useEffect(() => {
    const subscription = player.addListener("playToEnd", () => {
      router.replace("/Login");
    });

    return () => subscription.remove();
  }, [player, router]);

  // Animación de aparición y movimiento del botón
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: false,
      }),

      Animated.timing(translateY, {
        toValue: 0,
        duration: 700,
        useNativeDriver: false,
      }),
    ]).start();
  }, [opacity, translateY]);

  // Saltar la introducción
  const handleSkip = () => {
    player.pause();
    router.replace("/Login");
  };

  return (
    <View style={styles.container}>
      <VideoView
        player={player}
        style={styles.video}
        contentFit="cover"
        nativeControls={false}
      />

      <Animated.View
        style={[
          styles.skipButton,
          {
            opacity,
            transform: [{ translateY }],
          },
        ]}
      >
        <Pressable
          onPress={handleSkip}
          accessibilityRole="button"
          accessibilityLabel="Saltar introducción"
          style={styles.pressable}
        >
          <Text style={styles.skipText}>Saltar</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#30007D",
    overflow: "hidden",
  },
  video: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  skipButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#30007D",
    borderRadius: 24,
    overflow: "hidden",
  },
  pressable: {
    // El contenedor recorta (overflow hidden), así que el área táctil
    // mínima se asegura con la altura y no con hitSlop
    minHeight: 48,
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  skipText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
