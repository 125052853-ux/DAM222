
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="detalle"
        options={{ title: "Detalle de usuario" }}
      />
      <Stack.Screen
        name="actualiza"
        options={{ title: "Actualizar usuario" }}
      />
    </Stack>
  );
}
