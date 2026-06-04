import { StyleSheet, Text, View } from 'react-native';

// This is the home screen. The file name `index` makes it the first screen.
// Try editing the text below and save to see it update instantly.
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, Looply 👋</Text>
      <Text style={styles.subtitle}>Edit src/app/index.tsx to get started.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
});
