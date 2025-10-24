// components/EmptyState.tsx
import React from "react";
import * as RN from "react-native";

// NOTE: está invertido no FlatList, então desinvertemos aqui com scaleY:-1
export default function EmptyState() {
  return (
    <RN.View style={{ transform: [{ scaleY: -1 }], padding: 24 }}>
      <RN.View
        style={{
          backgroundColor: "#2b2f33",
          borderRadius: 16,
          paddingVertical: 20,
          paddingHorizontal: 16,
          alignSelf: "center",
        }}
      >
        <RN.Text style={{ color: "#e6ebef", fontWeight: "700", fontSize: 16, marginBottom: 6 }}>
          Ainda não há mensagens aqui…
        </RN.Text>
        <RN.Text style={{ color: "#b3bac1" }}>
          Envie uma mensagem ou toque no ícone abaixo.
        </RN.Text>
      </RN.View>
    </RN.View>
  );
}
