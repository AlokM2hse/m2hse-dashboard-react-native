import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

const ProgressBar = ({ progress }) => {
  return (
    <Animated.View style={styles.progressBar} entering={FadeInUp.duration(1000)}>
      <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  progressBar: {
    height: 8,
    flex: 1, // 👈 makes it expand in row layout
    borderRadius: 5,
    backgroundColor: "#E5E7EB",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#5CAECF", // nice blue
  },
});

export default ProgressBar;
