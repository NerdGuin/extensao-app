import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet } from "react-native";
import { BarChart, LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

type Venda = {
  id: string;
  produto: string;
  quantidade: string;
  valorTotal: string;
  data: string;
};

export default function AnalyticsScreen() {
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [totaisPorDia, setTotaisPorDia] = useState<{ [data: string]: number }>({});
  const [totaisPorProduto, setTotaisPorProduto] = useState<{ [produto: string]: number }>({});

  useEffect(() => {
    carregarVendas();
  }, []);

  async function carregarVendas() {
    const data = await AsyncStorage.getItem("vendas");
    if (!data) return;

    const vendasSalvas: Venda[] = JSON.parse(data);
    setVendas(vendasSalvas);
    gerarAnalises(vendasSalvas);
  }

  function gerarAnalises(vendas: Venda[]) {
    const porDia: { [data: string]: number } = {};
    const porProduto: { [produto: string]: number } = {};

    vendas.forEach((v) => {
      const valor = parseFloat(v.valorTotal);
      porDia[v.data] = (porDia[v.data] || 0) + valor;
      porProduto[v.produto] = (porProduto[v.produto] || 0) + valor;
    });

    setTotaisPorDia(porDia);
    setTotaisPorProduto(porProduto);
  }

  // Dados para os gráficos
  const labelsDias = Object.keys(totaisPorDia);
  const valoresDias = Object.values(totaisPorDia);

  const labelsProdutos = Object.keys(totaisPorProduto);
  const valoresProdutos = Object.values(totaisPorProduto);

  // Estatísticas simples
  const totalVendas = valoresDias.reduce((a, b) => a + b, 0);
  const mediaVendas =
    valoresDias.length > 0 ? (totalVendas / valoresDias.length).toFixed(2) : "0.00";
  const produtoMaisVendido =
    labelsProdutos.length > 0
      ? labelsProdutos[valoresProdutos.indexOf(Math.max(...valoresProdutos))]
      : "—";

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#CDE8E5", dark: "#132E35" }}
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
        <ThemedText type="title">Análises e Relatórios</ThemedText>
        <ThemedText type="defaultSemiBold">
          Acompanhe suas vendas reais e descubra seus produtos mais lucrativos
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.contentContainer}>
        {vendas.length === 0 ? (
          <ThemedText style={{ textAlign: "center", marginTop: 20 }}>
            Nenhuma venda registrada ainda.
          </ThemedText>
        ) : (
          <>
            <ThemedText type="subtitle">📈 Vendas diárias</ThemedText>
            <ThemedText>
              Veja o total de vendas diárias registradas no aplicativo:
            </ThemedText>

            <LineChart
              data={{
                labels: labelsDias,
                datasets: [{ data: valoresDias }],
              }}
              width={screenWidth - 40}
              height={220}
              yAxisLabel="R$"
              chartConfig={{
                backgroundGradientFrom: "#A1CEDC",
                backgroundGradientTo: "#1D3D47",
                decimalPlaces: 2,
                color: (opacity = 1) => `rgba(255,255,255,${opacity})`,
                labelColor: (opacity = 1) => `rgba(255,255,255,${opacity})`,
              }}
              bezier
              style={styles.chart}
            />

            <ThemedText type="subtitle" style={{ marginTop: 16 }}>
              🏆 Produtos mais vendidos
            </ThemedText>
            <ThemedText>
              Veja quais produtos geraram mais lucro em suas vendas:
            </ThemedText>

            <BarChart
              data={{
                labels: labelsProdutos,
                datasets: [{ data: valoresProdutos }],
              }}
              width={screenWidth}
              height={220}
              yAxisLabel="R$"
              yAxisSuffix="" // ✅ Corrige erro de tipagem
              chartConfig={{
                backgroundGradientFrom: "#A1CEDC",
                backgroundGradientTo: "#1D3D47",
                decimalPlaces: 2,
                color: (opacity = 1) => `rgba(255,255,255,${opacity})`,
                labelColor: (opacity = 1) => `rgba(255,255,255,${opacity})`,
              }}
              style={styles.chart}
            />

            <ThemedView style={styles.summaryBox}>
              <ThemedText type="defaultSemiBold">Resumo Estatístico:</ThemedText>
              <ThemedText>• Total de vendas: R$ {totalVendas.toFixed(2)}</ThemedText>
              <ThemedText>• Média diária: R$ {mediaVendas}</ThemedText>
              <ThemedText>• Produto mais vendido: {produtoMaisVendido}</ThemedText>
            </ThemedView>
          </>
        )}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#D9534F",
    bottom: -80,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    marginTop: 16,
    alignItems: "center",
    gap: 6,
    overflow: "hidden",
  },
  contentContainer: {
    marginTop: 24,
    gap: 18,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },
  summaryBox: {
    backgroundColor: "#dff6f0",
    padding: 12,
    borderRadius: 12,
    gap: 4,
    marginTop: 12,
  },
});
