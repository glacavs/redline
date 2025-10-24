// app/_layout.tsx
import React from "react";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

/**
 * Root da árvore de navegação.
 * - Nada de mexer na NavigationBar aqui (evita flicker/avisos).
 * - Define (tabs) como rota inicial, pois a home desejada é a lista com tabs.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor="#121416" />
      <Stack
        initialRouteName="(tabs)"
        screenOptions={{
          headerShown: false,
          animation: "none", // elimina piscadas ao trocar de tela
          contentStyle: { backgroundColor: "#121416" },
        }}
      />
    </SafeAreaProvider>
  );
}
