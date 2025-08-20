import React, { useEffect, useState } from 'react';
import { SafeAreaView, Text, StyleSheet, ImageBackground } from 'react-native';
import * as Location from 'expo-location';
import axios from 'axios';
import CurrentWeather from '../CurrentWeather';

const API_KEY = 'd6def4924ad5f9a9b59f3ae895b234cb';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export default function HomeScreen() {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLocationAndWeather = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setError('Permission de localisation refusée.');
          return;
        }

        const currentLocation = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = currentLocation.coords;

        const response = await axios.get(WEATHER_API_URL, {
          params: {
            lat: latitude,
            lon: longitude,
            units: 'metric',
            lang: 'fr',
            appid: API_KEY,
          },
        });

        setWeatherData(response.data);
      } catch (err) {
        console.log(err);
        setError('Erreur lors de la récupération de la météo.');
      }
    };

    fetchLocationAndWeather();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('../../assets/background.jpg')}
        style={styles.background}
      >
        {error && <Text style={styles.error}>{error}</Text>}
        {weatherData && <CurrentWeather data={weatherData} />}
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
});
