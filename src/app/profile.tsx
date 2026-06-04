import { StyleSheet, Text, View } from 'react-native';

// Profile tab. This file lives at src/app/profile.tsx, so its route is "/profile".
export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile 👤</Text>
      <Text style={styles.subtitle}>Edit src/app/profile.tsx to change this screen.</Text>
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
    textAlign: 'center',
  },
});
