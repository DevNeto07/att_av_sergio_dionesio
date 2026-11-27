import * as Location from 'expo-location';

export async function getCurrentLocation() {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      return {
        success: false,
        error: 'Permissão negada. Autorize a localização nas configurações do aparelho para usar esta função.',
      };
    }

    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      success: true,
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
      timestamp: position.timestamp,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Não foi possível obter a localização. Verifique se o GPS está ligado e tente novamente.',
    };
  }
}
