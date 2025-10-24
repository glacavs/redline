// components/FloatingButtons.tsx
import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function FloatingButtons({
  onCamera,
  onCompose,
}: {
  onCamera?: () => void;
  onCompose?: () => void;
}) {
  const insets = useSafeAreaInsets();

  const btnStyle = {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2a2d2f",
    alignItems: "center" as const,
    justifyContent: "center" as const,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  };

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        right: 16,
        bottom: 24 + insets.bottom, // <- respeita a área segura
        rowGap: 14,
      }}
    >
      <TouchableOpacity onPress={onCamera} style={btnStyle}>
        <Ionicons name="camera-outline" size={28} color="#d9dde1" />
      </TouchableOpacity>
      <TouchableOpacity onPress={onCompose} style={btnStyle}>
        <Ionicons name="pencil" size={28} color="#d9dde1" />
      </TouchableOpacity>
    </View>
  );
}
