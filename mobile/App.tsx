import React from 'react';
import { SafeAreaView, Text, View, Button } from 'react-native';

export default function App() {
  const [messages, setMessages] = React.useState<string[]>([]);

  const sendTest = async () => {
    try {
      const res = await fetch('http://localhost:8080/health');
      const txt = await res.text();
      setMessages(m => [...m, `pong: ${txt}`]);
    } catch (e) {
      setMessages(m => [...m, 'erro ao conectar backend']);
    }
  };

  return (
    <SafeAreaView>
      <View style={{ padding: 24, gap: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Redline — MVP</Text>
        <Text>Chat E2EE 1:1 (placeholder). Toque para testar backend local.</Text>
        <Button title="Ping Backend" onPress={sendTest} />
        {messages.map((m, i) => (<Text key={i}>• {m}</Text>))}
      </View>
    </SafeAreaView>
  );
}
