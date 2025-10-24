// app/(chat)/chat/[id].tsx
import React from "react";
import * as RN from "react-native";
import { useLocalSearchParams } from "expo-router";
import MessageList, { MsgUI } from "../../../components/MessageList";
import { ChatHeader } from "../../../components/ChatHeader";
import { Composer } from "../../../components/Composer";

// NOTE: export default obrigatório
export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // mock local
  const [msgs, setMsgs] = React.useState<MsgUI[]>([]);

  const send = (text: string) => {
    const now = Date.now();
    setMsgs((old) => [
      { id: String(now), mine: true, text, ts: now, status: "sent" },
      ...old, // inverted list
    ]);
  };

  return (
    <RN.View style={{ flex: 1, backgroundColor: "#121416" }}>
      <ChatHeader name={String(id)} />
      <RN.KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={RN.Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={RN.Platform.OS === "ios" ? 0 : 0}
      >
        <MessageList data={msgs} />
        <Composer onSend={send} />
      </RN.KeyboardAvoidingView>
    </RN.View>
  );
}
