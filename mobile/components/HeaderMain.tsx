// components/HeaderMain.tsx
// components/HeaderMain.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { OverflowMenu } from "./OverflowMenu";

/**
 * AppBar da tela inicial:
 * - Respeita status bar (paddingTop = insets.top)
 * - Linha vermelha abaixo do título
 * - Menu overflow (três pontos) com opção Conta
 */
export function HeaderMain() {
  const insets = useSafeAreaInsets();
  const [menuVisible, setMenuVisible] = React.useState(false);

  return (
    <View style={{ backgroundColor: "#1a1c1f", paddingTop: insets.top }}>
      <View
        style={{
          height: 56,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 28, fontWeight: "800", flex: 1 }}>
          RedLine
        </Text>

        <TouchableOpacity style={{ marginRight: 14 }}>
          <Ionicons name="search" color="#fff" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <MaterialCommunityIcons name="dots-vertical" color="#fff" size={22} />
        </TouchableOpacity>
      </View>

      {/* linha vermelha */}
      <View style={{ height: 3, backgroundColor: "#d33c3c" }} />

      <OverflowMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        items={[
          { label: "Conta", route: "/conta" },                 // abre tela Conta
          { label: "Perfil" },
          { label: "Convidar amigos" },
          { label: "Filtrar chats não lidos" },
          { label: "Configurações" },
          { label: "Política" },
          { label: "Perfil de notificações" },
        ]}
      />
    </View>
  );
}
