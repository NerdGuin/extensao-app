import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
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

type Venda = {
  id: string;
  produto: string;
  quantidade: string;
  valorTotal: string;
  data: string;
};

export default function SalesScreen() {
  const [produtosEstoque, setProdutosEstoque] = useState<Produto[]>([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [valorTotal, setValorTotal] = useState("");
  const [vendas, setVendas] = useState<Venda[]>([]);

  useEffect(() => {
    carregarProdutosEstoque();
    carregarVendas();
  }, []);

  // Carrega produtos do estoque
  async function carregarProdutosEstoque() {
    const data = await AsyncStorage.getItem("produtos");
    if (data) setProdutosEstoque(JSON.parse(data));
  }

  // Carrega vendas existentes
  async function carregarVendas() {
    const data = await AsyncStorage.getItem("vendas");
    if (data) setVendas(JSON.parse(data));
  }

  // Salva vendas no AsyncStorage
  async function salvarVendas(novasVendas: Venda[]) {
    setVendas(novasVendas);
    await AsyncStorage.setItem("vendas", JSON.stringify(novasVendas));
  }

  // Atualiza valor total automaticamente
  useEffect(() => {
    const produto = produtosEstoque.find(p => p.id === produtoSelecionado);
    if (produto && quantidade) {
      setValorTotal((parseFloat(produto.preco) * parseInt(quantidade)).toFixed(2));
    } else {
      setValorTotal("");
    }
  }, [produtoSelecionado, quantidade]);

  function adicionarVenda() {
    const produto = produtosEstoque.find(p => p.id === produtoSelecionado);
    if (!produto || !quantidade) return;

    const novaVenda: Venda = {
      id: Date.now().toString(),
      produto: produto.nome,
      quantidade,
      valorTotal: (parseFloat(produto.preco) * parseInt(quantidade)).toFixed(2),
      data: new Date().toLocaleDateString(),
    };

    const atualizadas = [novaVenda, ...vendas];
    salvarVendas(atualizadas);

    // Reset form
    setProdutoSelecionado("");
    setQuantidade("");
    setValorTotal("");
  }

  function removerVenda(id: string) {
    Alert.alert("Remover venda", "Deseja realmente excluir esta venda?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: async () => {
          const atualizadas = vendas.filter((v) => v.id !== id);
          salvarVendas(atualizadas);
        },
      },
    ]);
  }

  function limparVendas() {
    Alert.alert("Limpar vendas", "Deseja remover todas as vendas?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Limpar",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("vendas");
          setVendas([]);
        },
      },
    ]);
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#FDE2E2", dark: "#4A1F1F" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#D9534F"
          name="cart.fill"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Vendas</ThemedText>
        <ThemedText>Cadastre e acompanhe suas vendas.</ThemedText>
      </ThemedView>

      <ThemedView style={styles.formContainer}>
        <Picker
          selectedValue={produtoSelecionado}
          onValueChange={(itemValue) => setProdutoSelecionado(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecione um produto" value="" />
          {produtosEstoque.map((p) => (
            <Picker.Item key={p.id} label={`${p.nome} — R$${p.preco}`} value={p.id} />
          ))}
        </Picker>

        <TextInput
          style={styles.input}
          placeholder="Quantidade"
          keyboardType="numeric"
          value={quantidade}
          onChangeText={setQuantidade}
        />

        <TextInput
          style={[styles.input, { backgroundColor: "#e0e0e0" }]}
          placeholder="Valor Total"
          value={valorTotal}
          editable={false} // só leitura
        />

        <Button title="Adicionar Venda" onPress={adicionarVenda} />
        <Button title="Limpar Vendas" color="red" onPress={limparVendas} />
      </ThemedView>

      <ThemedView style={styles.listContainer}>
        <ThemedText type="subtitle">Vendas Registradas</ThemedText>

        <FlatList
          data={vendas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.vendaItem}>
              <ThemedText>
                🛒 {item.produto} — {item.quantidade} un — R${item.valorTotal} — {item.data}
              </ThemedText>
              <Button
                title="Excluir"
                color="#d9534f"
                onPress={() => removerVenda(item.id)}
              />
            </View>
          )}
          ListEmptyComponent={
            <ThemedText style={{ textAlign: "center", marginTop: 10 }}>
              Nenhuma venda registrada.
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
  picker: {
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    marginBottom: 8,
  },
  listContainer: {
    paddingHorizontal: 16,
    marginBottom: 60,
  },
  vendaItem: {
    backgroundColor: "#fce5e5",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  headerImage: {
    color: "#D9534F",
    bottom: -80,
    left: -35,
    position: "absolute",
  },
});
