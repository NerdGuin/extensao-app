import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function AboutScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#CFE3DC', dark: '#1D3D47' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#5E8C6A"
          name="info.circle.fill"
          style={styles.headerImage}
        />
      }>

      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Sobre o Aplicativo
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText>
          O aplicativo <ThemedText type="defaultSemiBold">Comércio Fácil</ThemedText> foi desenvolvido
          como parte do projeto de extensão da disciplina{' '}
          <ThemedText type="defaultSemiBold">Programação para Dispositivos Móveis (Estácio)</ThemedText>.
        </ThemedText>

        <ThemedText style={{ marginTop: 10 }}>
          Seu objetivo é auxiliar microempreendedores e pequenos comerciantes locais no controle de
          vendas e estoque, oferecendo uma solução simples, gratuita e acessível diretamente pelo
          celular.
        </ThemedText>
      </ThemedView>

      <Collapsible title="🎯 Objetivos do Projeto">
        <ThemedText>
          • Facilitar o registro e acompanhamento das vendas diárias.{"\n"}
          • Permitir o gerenciamento do estoque de forma prática e intuitiva.{"\n"}
          • Oferecer um sistema offline (sem necessidade de internet).{"\n"}
          • Promover o uso de tecnologia como ferramenta de inclusão digital.
        </ThemedText>
      </Collapsible>

      <Collapsible title="⚙️ Tecnologias Utilizadas">
        <ThemedText>
          • <ThemedText type="defaultSemiBold">React Native</ThemedText> com Expo{"\n"}
          • <ThemedText type="defaultSemiBold">TypeScript</ThemedText>{"\n"}
          • <ThemedText type="defaultSemiBold">AsyncStorage</ThemedText> para armazenamento local{"\n"}
          • <ThemedText type="defaultSemiBold">Expo Router</ThemedText> para navegação{"\n"}
          • Componentes temáticos personalizados com suporte a tema claro e escuro
        </ThemedText>
      </Collapsible>

      <Collapsible title="👨‍💻 Desenvolvedor">
        <ThemedText>
          Desenvolvido por <ThemedText type="defaultSemiBold">Victor</ThemedText>, estudante de
          Análise e Desenvolvimento de Sistemas na Estácio.
        </ThemedText>
        <ThemedText style={{ marginTop: 8 }}>
          O projeto foi construído com foco em aprendizado prático e impacto social,
          contribuindo para a digitalização de pequenos negócios.
        </ThemedText>
      </Collapsible>

      <Collapsible title="📚 Licença e Uso">
        <ThemedText>
          Este aplicativo é de uso livre e educativo. O código-fonte está disponível para consulta e
          aprimoramento no repositório do desenvolvedor.
        </ThemedText>
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={{ width: 120, height: 80, alignSelf: 'center', marginTop: 10, opacity: 0.6 }}
        />
      </Collapsible>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#5E8C6A',
    bottom: -80,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  section: {
    gap: 8,
    marginBottom: 16,
  },
});
