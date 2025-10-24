// components/ChatHeader.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { OverflowMenu } from "./OverflowMenu";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ChatHeader({ name }: { name: string }) {
  const [menu, setMenu] = useState(false);
  const insets = useSafeAreaInsets();

  return (
    <View style={{ backgroundColor: "#1a1c1f", paddingTop: insets.top }}>
      <View
        style={{
          height: 56,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 12,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 8 }}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 17 }}>{name}</Text>
          <Text style={{ color: "#9ca3af", fontSize: 12 }}>visto 18 de set., 11:41</Text>
        </View>

        <TouchableOpacity style={{ marginRight: 16 }}>
          <Ionicons name="call-outline" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMenu(true)}>
          <MaterialCommunityIcons name="dots-vertical" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <OverflowMenu
        visible={menu}
        onClose={() => setMenu(false)}
        items={[
          { label: "Conta", route: "/conta" },
          { label: "Configurações" },
          { label: "Ajuda" },
        ]}
      />
    </View>
  );
}
