import React, { useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import PrimaryButton from '../components/PrimaryButton';
import { getCurrentLocation } from '../services/locationService';

export default function LocationScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [message, setMessage] = useState(
    'Toque no botão para consultar sua localização atual.'
  );
  const [loading, setLoading] = useState(false);

  async function handleGetLocation() {
    setLoading(true);
    setLocation(null);
    setMessage('');

    try {
      const result = await getCurrentLocation();

      if (result.success) {
        setLocation(result);
      } else {
        setMessage(result.error);
      }
    } catch (error) {
      setMessage('Ocorreu um erro inesperado. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  const time = location?.timestamp
    ? new Date(location.timestamp).toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Minha localização</Text>

        {loading && (
          <View style={styles.status}>
            <ActivityIndicator size="large" color="#1f4b6e" />
            <Text style={styles.message}>Buscando localização...</Text>
          </View>
        )}

        {!loading && location && (
          <View style={styles.resultBox}>
            <Text style={styles.label}>LATITUDE</Text>
            <Text style={styles.value}>
              {location.latitude.toFixed(6)}
            </Text>

            <Text style={styles.label}>LONGITUDE</Text>
            <Text style={styles.value}>
              {location.longitude.toFixed(6)}
            </Text>

            <View style={styles.details}>
              {location.accuracy != null && (
                <Text style={styles.detail}>
                  Precisão aproximada: {Math.round(location.accuracy)} m
                </Text>
              )}
              {time && (
                <Text style={styles.detail}>Consultado às {time}</Text>
              )}
            </View>
          </View>
        )}

        {!loading && message !== '' && (
          <Text style={styles.message}>{message}</Text>
        )}

        <PrimaryButton
          title={location ? 'Atualizar localização' : 'Obter localização'}
          onPress={handleGetLocation}
          disabled={loading}
        />

        <PrimaryButton
          title="Voltar ao início"
          onPress={navigation.goBack}
          disabled={loading}
        />

        <Text style={styles.note}>
          As coordenadas são exibidas apenas na tela e não são salvas.
        </Text>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1f4b6e',
    marginBottom: 24,
  },
  status: {
    alignItems: 'center',
  },
  resultBox: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#5d6b75',
    marginTop: 12,
  },
  value: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#24323d',
    marginTop: 4,
  },
  details: {
    marginTop: 20,
  },
  detail: {
    fontSize: 14,
    color: '#5d6b75',
    marginTop: 4,
  },
  message: {
    fontSize: 16,
    color: '#24323d',
    lineHeight: 24,
    textAlign: 'center',
  },
  note: {
    fontSize: 13,
    color: '#5d6b75',
    marginTop: 20,
    textAlign: 'center',
    lineHeight: 19,
  },
});
