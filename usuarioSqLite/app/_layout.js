import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { inicializarBD } from "../database/database";

export default function RootLayout() {
  return (
    <SQLiteProvider
      databaseName="usuarios.db"
      onInit={inicializarBD}
    >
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
    </SQLiteProvider>
  );
}