// app/(tabs)/conversas.tsx
import React from "react";
import { View, FlatList, TouchableOpacity, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HeaderMain } from "../../components/HeaderMain";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

/**
 * Lista de conversas (estática por enquanto).
 * - Header fixo no topo.
 * - FABs posicionados acima dos tabs, usando insets.bottom.
 */
const CHATS = [
  { id: "1", name: "Renato Garcia", last: "Figurinha", time: "10:35" },
  { id: "2", name: "HUB Data Analytics", last: "Você: Consegue abrir do celular pra testar?", time: "10:41" },
];

export default function Conversas() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: "#121416" }}>
      <HeaderMain />

      <FlatList
        data={CHATS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/(chat)/chat/${item.id}`)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderBottomColor: "#1e2327",
              borderBottomWidth: 1,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: "#2a2f34",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 14,
                }}
              >
                <Text style={{ color: "#cdd3d8", fontWeight: "700", fontSize: 18 }}>
                  {item.name[0].toUpperCase()}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row" }}>
                  <Text style={{ color: "#fff", fontWeight: "700", fontSize: 16, flex: 1 }}>
                    {item.name}
                  </Text>
                  <Text style={{ color: "#9aa1a8", fontSize: 12 }}>{item.time}</Text>
                </View>
                <Text numberOfLines={1} style={{ color: "#9aa1a8", marginTop: 2 }}>
                  {item.last}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* FABs — ficam acima do tab bar usando insets.bottom */}
      <TouchableOpacity
        style={{
          position: "absolute",
          right: 20,
          bottom: (insets.bottom || 0) + 88, // 88 ≈ altura tab + margem
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: "#2a2f34",
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 6,
          marginBottom: 14,
        }}
      >
        <Ionicons name="camera-outline" size={24} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          position: "absolute",
          right: 20,
          bottom: (insets.bottom || 0) + 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: "#2a2f34",
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 6,
        }}
      >
        <Ionicons name="pencil-outline" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}
