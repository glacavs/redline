// components/OverflowMenu.tsx
import React from "react";
import {
  Modal,
  View,
  Pressable,
  Text,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

/**
 * Menu flutuante simples, sem dependências externas.
 * - Usa Modal com backdrop clicável.
 * - Posiciona abaixo do header, respeitando a status bar.
 * - Animação "fade" nativa, sem flicker.
 */
export function OverflowMenu({
  visible,
  onClose,
  items,
}: {
  visible: boolean;
  onClose: () => void;
  items: { label: string; route?: string; onPress?: () => void }[];
}) {
  const insets = useSafeAreaInsets();

  if (!visible) return null;

  const handleItem = (it: { label: string; route?: string; onPress?: () => void }) => {
    onClose();
    if (it.onPress) it.onPress();
    if (it.route) router.push(it.route);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent={Platform.OS === "android"}
    >
      {/* Backdrop - fecha ao tocar fora */}
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.25)",
        }}
      >
        {/* Caixa do menu (posicionada no canto superior direito, abaixo do header) */}
        <View
          pointerEvents="box-none"
          style={{
            position: "absolute",
            right: 12,
            top: insets.top + 56, // 56 = altura do header
          }}
        >
          <View
            style={{
              width: 280,
              backgroundColor: "#272b30",
              borderRadius: 12,
              paddingVertical: 6,
              // sombra
              shadowColor: "#000",
              shadowOpacity: 0.3,
              shadowRadius: 12,
              elevation: 10,
            }}
          >
            {items.map((it, i) => (
              <Pressable
                key={i}
                onPress={() => handleItem(it)}
                android_ripple={{ color: "rgba(255,255,255,0.08)" }}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                }}
              >
                <Text style={{ color: "#fff", fontSize: 16 }}>{it.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Pressable>
    </Modal>
  );
}
