import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Onde Estou?</Text>

        <Text style={styles.text}>
          Este aplicativo mostra a latitude e a longitude da sua localização atual.
        </Text>

        <Text style={styles.info}>
          Para funcionar, permita o acesso à localização quando o aplicativo solicitar.
        </Text>

        <PrimaryButton
          title="Ver minha localização"
          onPress={() => navigation.navigate('Minha localização')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7f9',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f4b6e',
    marginBottom: 16,
  },
  text: {
    fontSize: 17,
    color: '#24323d',
    lineHeight: 25,
  },
  info: {
    fontSize: 14,
    color: '#5d6b75',
    lineHeight: 21,
    marginTop: 16,
  },
});
