import React from "react";
import { View, TextInput, Button } from "react-native";

export function ChatInput({ onSend, disabled }: { onSend: (t: string) => void; disabled?: boolean }) {
  const [text, setText] = React.useState("");
  return (
    <View style={{ gap: 8 }}>
      <TextInput
        placeholder="Digite sua mensagem…"
        value={text}
        onChangeText={setText}
        style={{ borderWidth: 1, borderRadius: 8, padding: 8 }}
        editable={disabled ? false : true}
      />
      <Button
        title="Enviar"
        onPress={() => {
          if (!text.trim() || disabled) return;
          onSend(text.trim());
          setText("");
        }}
        disabled={disabled ? true : false}
      />
    </View>
  );
}
