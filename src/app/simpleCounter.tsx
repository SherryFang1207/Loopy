import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { fontSize, radius, spacing } from "@/constants/theme";
import { colors } from "@/constants/colors";
const SimpleCounter = () => {
  const [count, setCount] = useState(0);
  function increaseCount() {
    setCount((count) => count + 1);
  }
  function decreaseCount() {
    setCount((count) => count - 1);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>Current Count: {count}</Text>
      <View style={styles.buttonContainer}>
        <Pressable onPress={increaseCount} style={styles.button}>
          <Text>Increase Count</Text>
        </Pressable>
        <Pressable onPress={decreaseCount} style={styles.button}>
          <Text>Decrease Count</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default SimpleCounter;

const styles = StyleSheet.create({
  container: {
    flex: 0.5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  titleText: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
    backgroundColor: colors.surface,
    justifyContent: "center",
  },
  button: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: spacing.md,
    backgroundColor: colors.danger,
  },
});
