// components/Composer.tsx
import React from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function Composer({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = React.useState("");
  const insets = useSafeAreaInsets();
  const canSend = text.trim().length > 0;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"} // ← evita sobreposição no Android
      keyboardVerticalOffset={Platform.select({ ios: 0, android: 8 })} // ajuste fino
    >
      <View style={{ backgroundColor: "#0f1113", paddingBottom: insets.bottom, paddingTop: 6, paddingHorizontal: 8 }}>
        <View style={{ backgroundColor: "#23272b", borderRadius: 24, flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 6 }}>
          <View style={{ backgroundColor: "#3a3f44", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, marginRight: 8 }}>
            <Text style={{ color: "#cfd3d7", fontWeight: "800", fontSize: 12 }}>GIF</Text>
          </View>

          <TextInput
            placeholder="Mensagem"
            placeholderTextColor="#9aa0a6"
            style={{ flex: 1, color: "#fff", paddingVertical: 6, fontSize: 16 }}
            value={text}
            onChangeText={setText}
            multiline
          />

          {!canSend && (
            <>
              <TouchableOpacity style={{ padding: 6, marginRight: 6 }}>
                <Ionicons name="attach" size={22} color="#d9dde1" />
              </TouchableOpacity>
              <TouchableOpacity style={{ padding: 6 }}>
                <Ionicons name="camera-outline" size={22} color="#d9dde1" />
              </TouchableOpacity>
            </>
          )}

          {canSend && (
            <TouchableOpacity onPress={() => { onSend(text.trim()); setText(""); }} style={{ paddingHorizontal: 10, paddingVertical: 6 }}>
              <Ionicons name="send" size={22} color="#4aa7ff" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
