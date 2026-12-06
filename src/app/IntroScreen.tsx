import { useRouter } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

export default function IntroScreen() {
  const router = useRouter();

  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(60)).current;
  const backgroundColor = useRef(new Animated.Value(0)).current;
  const scaleX = useRef(new Animated.Value(0.7)).current;
  const scaleY = useRef(new Animated.Value(1.3)).current;

  const animatedBackground = backgroundColor.interpolate({
    inputRange: [0, 1],
    outputRange: ["rgba(0, 0, 0, 0.55)", "#30007D"],
  });

  const player = useVideoPlayer(
    require("../../assets/video/creative-pocket.mp4"),
    (player) => {
      player.loop = false;
      player.muted = true;
      player.playbackRate = 1.5;
      player.play();
    },
  );

  useEffect(() => {
    const subscription = player.addListener("playToEnd", () => {
      router.replace("/Login");
    });

    return () => subscription.remove();
  }, [player, router]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),

      Animated.spring(translateY, {
        toValue: 0,
        speed: 9,
        bounciness: 18,
        useNativeDriver: true,
      }),

      Animated.timing(backgroundColor, {
        toValue: 1,
        duration: 700,
        useNativeDriver: false,
      }),

      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleX, {
            toValue: 1.2,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(scaleY, {
            toValue: 0.75,
            duration: 250,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.spring(scaleX, {
            toValue: 1,
            speed: 12,
            bounciness: 18,
            useNativeDriver: true,
          }),
          Animated.spring(scaleY, {
            toValue: 1,
            speed: 12,
            bounciness: 18,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]).start();
  }, [opacity, translateY, backgroundColor, scaleX, scaleY]);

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
            backgroundColor: animatedBackground,
            transform: [{ translateY }, { scaleX }, { scaleY }],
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
    borderRadius: 24,
    overflow: "hidden",
  },
  pressable: {
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  skipText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
