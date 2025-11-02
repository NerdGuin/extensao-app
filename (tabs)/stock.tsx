import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Button,
    FlatList,
    StyleSheet,
    TextInput,
    View,
} from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";

type Produto = {
  id: string;
  nome: string;
  quantidade: string;
  preco: string;
};

export default function StockScreen() {
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    const data = await AsyncStorage.getItem("produtos");
    if (data) setProdutos(JSON.parse(data));
  }

  async function salvarProdutos(novosProdutos: Produto[]) {
    setProdutos(novosProdutos);
    await AsyncStorage.setItem("produtos", JSON.stringify(novosProdutos));
  }

  function adicionarProduto() {
    if (!nome || !quantidade || !preco) return;

    const novoProduto: Produto = {
      id: Date.now().toString(),
      nome,
      quantidade,
      preco,
    };

    const atualizados = [novoProduto, ...produtos];
    salvarProdutos(atualizados);

    setNome("");
    setQuantidade("");
    setPreco("");
  }

  function removerProduto(id: string) {
    Alert.alert("Remover produto", "Deseja realmente excluir este item?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: async () => {
          const atualizados = produtos.filter((p) => p.id !== id);
          salvarProdutos(atualizados);
        },
      },
    ]);
  }

  function limparEstoque() {
    Alert.alert("Limpar Estoque", "Deseja remover todos os produtos?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Limpar",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("produtos");
          setProdutos([]);
        },
      },
    ]);
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#CFE3DC", dark: "#1D3D47" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#5E8C6A"
          name="cube.box.fill"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Estoque</ThemedText>
        <ThemedText>Cadastre e acompanhe seus produtos.</ThemedText>
      </ThemedView>

      <ThemedView style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={styles.input}
          placeholder="Quantidade"
          keyboardType="numeric"
          value={quantidade}
          onChangeText={setQuantidade}
        />
        <TextInput
          style={styles.input}
          placeholder="Preço unitário (R$)"
          keyboardType="numeric"
          value={preco}
          onChangeText={setPreco}
        />
        <Button title="Adicionar Produto" onPress={adicionarProduto} />
        <Button title="Limpar Estoque" color="red" onPress={limparEstoque} />
      </ThemedView>

      <ThemedView style={styles.listContainer}>
        <ThemedText type="subtitle">Produtos em Estoque</ThemedText>

        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.produtoItem}>
              <ThemedText>
                📦 {item.nome} — {item.quantidade} un — R${item.preco}
              </ThemedText>
              <Button
                title="Excluir"
                color="#d9534f"
                onPress={() => removerProduto(item.id)}
              />
            </View>
          )}
          ListEmptyComponent={
            <ThemedText style={{ textAlign: "center", marginTop: 10 }}>
              Nenhum produto cadastrado.
            </ThemedText>
          }
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: "center",
    marginVertical: 16,
    gap: 4,
  },
  formContainer: {
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#f1f1f1",
    padding: 10,
    borderRadius: 8,
  },
  listContainer: {
    paddingHorizontal: 16,
    marginBottom: 60,
  },
  produtoItem: {
    backgroundColor: "#f3f8ff",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  headerImage: {
    color: "#5E8C6A",
    bottom: -80,
    left: -35,
    position: "absolute",
  },
});
