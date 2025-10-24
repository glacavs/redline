// app/(tabs)/_layout.tsx
import React from "react";
import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

function useTabBarStyle() {
  const insets = useSafeAreaInsets();
  const baseHeight = 58;
  return {
    tabBarStyle: {
      backgroundColor: "#121416",
      borderTopColor: "#1f2327",
      height: baseHeight + (Platform.OS === "android" ? insets.bottom : 0),
      paddingBottom: (Platform.OS === "android" ? insets.bottom : 0) + 6,
      paddingTop: 8,
    },
    tabBarActiveTintColor: "#ffffff",
    tabBarInactiveTintColor: "#a0a6ad",
    headerShown: false,
  } as const;
}

/**
 * Layout dos tabs inferiores: Conversas / Stories / Grupos / Chamadas
 * - Usa insets para nunca colidir com a barra de navegação do Android.
 */
export default function TabsLayout() {
  const opts = useTabBarStyle();
  return (
    <Tabs screenOptions={opts}>
      <Tabs.Screen
        name="conversas"
        options={{
          title: "Conversas",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubble-ellipses-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="stories"
        options={{
          title: "Stories",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="albums-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="grupos"
        options={{
          title: "Grupos",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="at" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="chamadas"
        options={{
          title: "Chamadas",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="call-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
