import { useRouter } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";

export default function IntroScreen() {
  const router = useRouter();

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

  return (
    <View style={styles.container}>
      <VideoView
        player={player}
        style={styles.video}
        contentFit="cover"
        nativeControls={false}
      />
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
});
