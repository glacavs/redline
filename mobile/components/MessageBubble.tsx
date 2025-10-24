// components/MessageBubble.tsx
import React from "react";
import * as RN from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  mine: boolean;
  text: string;
  time: string;
  status?: "sending" | "sent" | "delivered" | "read";
};

// NOTE: default export (import SEM chaves)
export default function MessageBubble({ mine, text, time, status }: Props) {
  return (
    <RN.View
      style={{
        transform: [{ scaleY: -1 }],
        alignSelf: mine ? "flex-end" : "flex-start",
        maxWidth: "80%",
        marginVertical: 4,
      }}
    >
      <RN.View
        style={{
          backgroundColor: mine ? "#1f5f3f" : "#2a2e32",
          paddingVertical: 8,
          paddingHorizontal: 12,
          borderRadius: 12,
          borderTopLeftRadius: mine ? 12 : 4,
          borderTopRightRadius: mine ? 4 : 12,
        }}
      >
        <RN.Text style={{ color: "#e8ecef", fontSize: 16 }}>{text}</RN.Text>
        <RN.View style={{ flexDirection: "row", gap: 4, alignSelf: "flex-end", marginTop: 4 }}>
          <RN.Text style={{ color: "#b7bdc3", fontSize: 11 }}>{time}</RN.Text>
          {mine && (
            <Ionicons
              name={status === "delivered" || status === "read" ? "checkmark-done" : "checkmark"}
              size={14}
              color={status === "read" ? "#66b2ff" : "#b7bdc3"}
            />
          )}
        </RN.View>
      </RN.View>
    </RN.View>
  );
}
