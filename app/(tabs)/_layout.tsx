import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Login Screen */}
      <Stack.Screen name="login" options={{ headerShown: false }} />

      {/* Tabs Layout */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
