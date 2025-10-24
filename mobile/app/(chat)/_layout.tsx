// app/(chat)/_layout.tsx
import React from "react";
import { Stack } from "expo-router";

/**
 * Grupo de rotas do chat.
 * Mantemos sem header do Stack porque usamos ChatHeader próprio.
 */
export default function ChatGroupLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "none",
        contentStyle: { backgroundColor: "#121416" },
      }}
    />
  );
}

