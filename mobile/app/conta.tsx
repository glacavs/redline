import * as React from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as SecureStore from "expo-secure-store";
import { router } from "expo-router";

export default function Conta() {
  const insets = useSafeAreaInsets();
  const [nome, setNome] = React.useState("");
  const [numero, setNumero] = React.useState("");
  const [cpf, setCpf] = React.useState("");

  React.useEffect(() => {
    (async () => {
      const saved = await SecureStore.getItemAsync("conta");
      if (saved) {
        const { nome, numero, cpf } = JSON.parse(saved);
        setNome(nome || "");
        setNumero(numero || "");
        setCpf(cpf || "");
      }
    })();
  }, []);

  async function salvar() {
    await SecureStore.setItemAsync(
      "conta",
      JSON.stringify({ nome, numero, cpf })
    );
    Alert.alert("Conta", "Dados salvos com sucesso!");
    router.back();
  }

  return (
    <View
      style={{
        flex: 1,
        paddingTop: insets.top,
        backgroundColor: "#111315",
      }}
    >
      {/* header simples */}
      <View
        style={{
          height: 56,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#2a2f34",
        }}
      >
        <Pressable onPress={() => router.back()} style={{ marginRight: 12 }}>
          <Text style={{ color: "#fff", fontSize: 16 }}>Voltar</Text>
        </Pressable>
        <Text style={{ color: "#fff", fontWeight: "700", fontSize: 18 }}>
          Conta
        </Text>
      </View>

      {/* form */}
      <View style={{ padding: 16, gap: 12 }}>
        <Text style={{ color: "#b8c2cc" }}>Nome</Text>
        <TextInput
          value={nome}
          onChangeText={setNome}
          placeholder="Seu nome"
          placeholderTextColor="#6b7280"
          style={{
            backgroundColor: "#1a1c1f",
            borderRadius: 10,
            padding: 12,
            color: "#fff",
          }}
        />

        <Text style={{ color: "#b8c2cc", marginTop: 8 }}>Número de celular</Text>
        <TextInput
          value={numero}
          onChangeText={setNumero}
          placeholder="+55..."
          keyboardType="phone-pad"
          placeholderTextColor="#6b7280"
          style={{
            backgroundColor: "#1a1c1f",
            borderRadius: 10,
            padding: 12,
            color: "#fff",
          }}
        />

        <Text style={{ color: "#b8c2cc", marginTop: 8 }}>CPF</Text>
        <TextInput
          value={cpf}
          onChangeText={setCpf}
          placeholder="000.000.000-00"
          keyboardType="number-pad"
          placeholderTextColor="#6b7280"
          style={{
            backgroundColor: "#1a1c1f",
            borderRadius: 10,
            padding: 12,
            color: "#fff",
            marginBottom: 20,
          }}
        />

        <Pressable
          onPress={salvar}
          style={{
            backgroundColor: "#e93b3b",
            borderRadius: 10,
            paddingVertical: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>Salvar</Text>
        </Pressable>
      </View>
    </View>
  );
}
