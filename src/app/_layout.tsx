import { Tabs } from 'expo-router';

// The root layout defines the navigation for the whole app.
// `Tabs` shows a bottom tab bar. Each `Tabs.Screen` maps to a file in src/app.
// `name` must match the file name (without the .tsx extension).
export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
