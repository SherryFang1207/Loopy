// components/Button.tsx
//
// PURPOSE: A reusable button used across many screens.
// A "component" is a piece of UI you can drop in anywhere, like your own <Button />.
//
// Usage:
//   import Button from '@/components/Button';
//   <Button label="Save" onPress={() => console.log('pressed')} />

import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/constants/colors';
import { fontSize, radius, spacing } from '@/constants/theme';

// `props` are the inputs a component receives. Here we read `label` and `onPress`.
// (When you learn TS later, you can describe the shape of props for autocomplete.)
export default function Button({ label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      // `style` can be a function to react to the pressed state.
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7, // dim slightly while held down
  },
  label: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
});
