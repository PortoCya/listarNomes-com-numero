import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const STORAGE_KEY = "@contatos_v1";

// Definimos um tipo único para o Contato
type Contato = {
  id: number;
  nome: string;
  telefone: string;
};

export default function Home() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState(""); // Novo estado para o telefone
  const [contatos, setContatos] = useState<Contato[]>([]);

  useEffect(() => {
    carregar();
  }, []);

  const carregar = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setContatos(JSON.parse(data));
      }
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os dados.");
    }
  };

  const salvar = async () => {
    // Validação simples: os dois campos devem estar preenchidos
    if (!nome.trim() || !telefone.trim()) {
      Alert.alert("Atenção", "Preencha o nome e o telefone.");
      return;
    }

    const novoContato: Contato = {
      id: Date.now(),
      nome,
      telefone,
    };

    const novaLista = [...contatos, novoContato];

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
      setContatos(novaLista);
      
      // Limpa os campos e fecha o teclado
      setNome("");
      setTelefone("");
      Keyboard.dismiss();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Agenda de Contatos</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Nome"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
        />

        <TextInput
          placeholder="Telefone (ex: 11 99999-9999)"
          value={telefone}
          onChangeText={setTelefone}
          style={styles.input}
          keyboardType="phone-pad" // Abre o teclado numérico
        />

        <TouchableOpacity style={styles.button} onPress={salvar}>
          <Text style={styles.buttonText}>Salvar Contato</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Text style={styles.itemName}>{item.nome}</Text>
            <Text style={styles.itemPhone}>{item.telefone}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: "#f5f5f5" 
  },
  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    marginBottom: 20, 
    textAlign: "center" 
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 16 
  },
  itemCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: "#2196F3",
    // Sombra para iOS/Android
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  itemName: { 
    fontSize: 18, 
    fontWeight: "bold" 
  },
  itemPhone: { 
    fontSize: 14, 
    color: "#666",
    marginTop: 4 
  },
});