// app/(chat)/index.tsx
import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useChatStore } from "../../store/chat";

type Row = { id: string; title: string; last: string };

export default function ChatsHome() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { conversations } = useChatStore();

  const data: Row[] = React.useMemo(() => {
    if (!conversations) return [];
    return Object.keys(conversations).map((peer) => ({
      id: peer,
      title: peer,
      last: conversations[peer]?.at(-1)?.text ?? "",
    }));
  }, [conversations]);

  const renderItem = ({ item }: { item: Row }) => (
    <TouchableOpacity
      onPress={() => router.push({ pathname: "/(chat)/chat/[id]", params: { id: item.id } })}
      style={{
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomColor: "#202326",
        borderBottomWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
      }}
    >
      <View
        style={{
          width: 44, height: 44, borderRadius: 22,
          backgroundColor: "#2a2f34",
          alignItems: "center", justifyContent: "center",
        }}
      >
        <Text style={{ color: "#cbd5e1", fontWeight: "700" }}>
          {item.title.replace("+", "").trim().charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={{ color: "#9aa0a6", marginTop: 2 }} numberOfLines={1}>
          {item.last || "Teste"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#121416", paddingTop: insets.top }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 6 }}>
        <Text style={{ color: "#ffffff", fontSize: 34, fontWeight: "800" }}>RedLine</Text>
      </View>
      <View
        style={{
          height: 3,
          backgroundColor: "#d63b3b",
          marginHorizontal: 16,
          borderRadius: 2,
          marginBottom: 6,
        }}
      />
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 12 }}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}
