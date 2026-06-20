// components/Card.tsx
//
// PURPOSE: A simple rounded container to group content together.
// Notice it renders `children` — whatever you put *between* the tags shows up inside.
//
// Usage:
//   import Card from '@/components/Card';
//   <Card>
//     <Text>Anything in here sits inside the card</Text>
//   </Card>

import { StyleSheet, View } from "react-native";

import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/theme";

export default function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
