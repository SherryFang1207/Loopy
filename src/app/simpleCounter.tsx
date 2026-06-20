import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { fontSize, radius, spacing } from "@/constants/theme";
import { colors } from "@/constants/colors";
import { useSimpleCounter } from "@/hooks/useSimpleCounter";
const SimpleCounter = () => {
  const [initialCount, setInitialCount] = useState("");
  const { count, increaseCount, decreaseCount, resetCount } = useSimpleCounter(
    Number(initialCount),
  );
  function isValidNumber(text: string) {
    const number = Number(text);
    return text.trim() !== "" && !isNaN(number) && Number.isInteger(number);
  }
  const isDisabled = !isValidNumber(initialCount);
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>Current Count: {count}</Text>
      <TextInput
        placeholder="Enter initial count"
        value={initialCount}
        onChangeText={setInitialCount}
        keyboardType="numeric"
        style={styles.input}
      />
      <View style={styles.buttonContainer}>
        <Pressable
          onPress={increaseCount}
          style={({ pressed }) => [
            styles.button,
            styles.halfButton,
            isDisabled && styles.disabledButton,
            { opacity: pressed ? 0.5 : 1 },
          ]}
          disabled={isDisabled}
        >
          <Text>Increase Count</Text>
        </Pressable>
        <Pressable
          onPress={decreaseCount}
          style={({ pressed }) => [
            styles.button,
            styles.halfButton,
            isDisabled && styles.disabledButton,
            { opacity: pressed ? 0.5 : 1 },
          ]}
          disabled={isDisabled}
        >
          <Text>Decrease Count</Text>
        </Pressable>
        <Pressable
          onPress={() => resetCount(Number(initialCount))}
          style={({ pressed }) => [
            styles.button,
            styles.fullButton,
            { opacity: pressed ? 0.5 : 1 },
          ]}
        >
          <Text>Reset Initial Count (default: 0)</Text>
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
  halfButton: {
    flexBasis: "40%",
    flexGrow: 1,
  },
  fullButton: {
    flexBasis: "100%",
  },
  disabledButton: {
    opacity: 0.5,
    backgroundColor: colors.textMuted,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: spacing.md,
    backgroundColor: colors.danger,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginVertical: spacing.md,
    width: "100%",
  },
});
