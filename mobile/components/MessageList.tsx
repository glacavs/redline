// components/MessageList.tsx
import React from "react";
import * as RN from "react-native";
import MessageBubble from "./MessageBubble"; // NOTE: default import
import EmptyState from "./EmptyState";       // NOTE: default import

export type MsgUI = {
  id: string;
  mine: boolean;
  text: string;
  ts: number;
  status?: "sending" | "sent" | "delivered" | "read";
};

// NOTE: default export (import SEM chaves)
export default function MessageList({ data }: { data: MsgUI[] }) {
  const renderDay = (ts: number) => {
    const d1 = new Date(ts).toDateString();
    const d2 = new Date().toDateString();
    const label = d1 === d2 ? "Hoje" : new Date(ts).toLocaleDateString();

    return (
      <RN.View style={{ alignItems: "center", marginVertical: 8 }}>
        <RN.Text
          style={{
            color: "#aeb5bb",
            fontSize: 12,
            backgroundColor: "#262a2e",
            paddingVertical: 4,
            paddingHorizontal: 10,
            borderRadius: 10,
          }}
        >
          {label}
        </RN.Text>
      </RN.View>
    );
  };

  return (
    <RN.FlatList
      style={{ flex: 1 }}
      inverted
      data={data}
      keyExtractor={(m) => m.id}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={<EmptyState />}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "flex-end",
        paddingTop: 6,
        paddingBottom: 10,
      }}
      renderItem={({ item, index }) => {
        const prev = data[index + 1]; // lista invertida
        const needDay =
          !prev ||
          new Date(prev.ts).toDateString() !==
            new Date(item.ts).toDateString();

        // NOTE: não use Fragment aqui. Dê uma View com chave estável
        return (
          <RN.View key={item.id}>
            <MessageBubble
              mine={item.mine}
              text={item.text}
              time={new Date(item.ts).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
              status={item.status}
            />
            {needDay && renderDay(item.ts)}
          </RN.View>
        );
      }}
    />
  );
}
