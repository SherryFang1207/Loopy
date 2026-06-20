// app/index.tsx — the Home tab ("/").
//
// This screen is a worked example that uses every folder we set up, so you can
// see how the pieces fit together:
//   - components/  -> <Button />, <Card />
//   - constants/   -> colors, spacing, fontSize
//   - hooks/       -> useCounter()
//   - utils/       -> formatDate()

import { StyleSheet, Text, View } from "react-native";

import Button from "@/components/Button";
import Card from "@/components/Card";
import { colors } from "@/constants/colors";
import { fontSize, spacing } from "@/constants/theme";
import { useCounter } from "@/hooks/useCounter";
import { formatDate } from "@/utils/formatDate";

export default function HomeScreen() {
  // Logic lives in the hook; the screen just uses what it returns.
  const { count, increment, reset } = useCounter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home 🏠</Text>
      <Text style={styles.subtitle}>Today is {formatDate(new Date())}</Text>

      <Card>
        <Text style={styles.count}>You tapped {count} times</Text>
        <View style={styles.row}>
          <Button label="Tap me" onPress={increment} />
          <Button label="Reset" onPress={reset} />
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md,
    gap: spacing.md,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
    color: colors.text,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
  count: {
    fontSize: fontSize.md,
    color: colors.text,
    marginBottom: spacing.md,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
  },
});
