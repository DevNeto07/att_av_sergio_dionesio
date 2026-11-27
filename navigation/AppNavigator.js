import React, { useState } from 'react';
import HomeScreen from '../screens/HomeScreen';
import LocationScreen from '../screens/LocationScreen';

export default function AppNavigator() {
  const [screen, setScreen] = useState('home');

  if (screen === 'location') {
    return (
      <LocationScreen
        navigation={{
          goBack: () => setScreen('home'),
        }}
      />
    );
  }

  return (
    <HomeScreen
      navigation={{
        navigate: () => setScreen('location'),
      }}
    />
  );
}
