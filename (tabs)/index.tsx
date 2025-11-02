import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/log.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Comércio Fácil</ThemedText>
        <ThemedText type="defaultSemiBold">Seu sistema simples de vendas e estoque</ThemedText>
      </ThemedView>

      <ThemedView style={styles.contentContainer}>
        <ThemedText>
          O aplicativo <ThemedText type="defaultSemiBold">Comércio Fácil</ThemedText> foi criado
          para ajudar pequenos empreendedores a organizar suas vendas e o controle de estoque
          diretamente do celular.
        </ThemedText>

        <ThemedText style={styles.paragraph}>
          Use as abas abaixo para navegar:
        </ThemedText>

        <ThemedText style={styles.listItem}>🛍️ <ThemedText type="defaultSemiBold">Vendas:</ThemedText> registre e consulte suas vendas.</ThemedText>
        <ThemedText style={styles.listItem}>📦 <ThemedText type="defaultSemiBold">Estoque:</ThemedText> cadastre e atualize seus produtos.</ThemedText>
        <ThemedText style={styles.listItem}>ℹ️ <ThemedText type="defaultSemiBold">Sobre:</ThemedText> informações sobre o app e o projeto.</ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    marginTop: 16,
    alignItems: 'center',
    gap: 6,
    overflow: 'hidden',
  },
  contentContainer: {
    marginTop: 24,
    gap: 12,
    paddingHorizontal: 20,
  },
  listItem: {
    marginTop: 6,
  },
  paragraph: {
    marginTop: 10,
  },
  reactLogo: {
    height: '100%',
    width: '100%',
    bottom: 0,
    left: 0,
    position: 'absolute',
    opacity: 0.8,
  },
});
