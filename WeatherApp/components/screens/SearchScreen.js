import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Keyboard, FlatList, TouchableOpacity } from 'react-native';
import axios from 'axios';
import ForecastWeather from '../ForecastWeather';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_KEY = 'd6def4924ad5f9a9b59f3ae895b234cb';
const GEO_API_URL = 'https://api.openweathermap.org/geo/1.0/direct';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export default function SearchScreen() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [error, setError] = useState(null);

  const STORAGE_KEY = '@recent_searches';

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const loadRecentSearches = async () => {
    try {
      const store = await AsyncStorage.getItem(STORAGE_KEY);
      if (store) {
        setRecentSearches(JSON.parse(store));
      }
    } catch (e) {
      console.log('Erreur de chargement des recherches :', e);
    }
  };

  const saveRecentSearch = async (cityName) => {
    try {
      const update = [cityName, ...recentSearches.filter(c => c !== cityName)].slice(0, 5);
      setRecentSearches(update);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.log('Erreur d’enregistrement de la recherche :', e);
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    try {
      const geo = await axios.get(GEO_API_URL, {
        params: {
          q: cityName,
          limit: 1,
          appid: API_KEY,
        },
      });

      if (!geo.data.length) {
        setError('Ville non trouvée');
        return;
      }

      const { lat, lon } = geo.data[0];

      const weather = await axios.get(WEATHER_API_URL, {
        params: {
          lat,
          lon,
          units: 'metric',
          lang: 'fr',
          appid: API_KEY,
        },
      });

      setWeatherData(weather.data);
      await saveRecentSearch(cityName);
      setCity('');
      setError(null);
      Keyboard.dismiss();
    } catch (e) {
      console.log(e);
      setError('Erreur de récupération météo');
    }
  };

  const handleSearch = () => {
    if (!city.trim()) return;
    fetchWeatherByCity(city.trim());
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Entrez une ville..."
        value={city}
        onChangeText={setCity}
      />
      <Pressable style={styles.searchButton} onPress={handleSearch}>
        <Text style={styles.searchText}>Rechercher</Text>
      </Pressable>

      {error && <Text style={styles.error}>{error}</Text>}

      <View style={styles.recentContainer}>
        <Text style={styles.recentTitle}>Dernières recherches :</Text>
        <FlatList
          data={recentSearches}
          keyExtractor={(item) => item}
          horizontal
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => fetchWeatherByCity(item)}>
              <Text style={styles.recentItem}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {weatherData && <ForecastWeather data={weatherData} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 10,
  },
  searchButton: {
    backgroundColor: '#007BFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  searchText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
  recentContainer: {
    marginVertical: 10,
  },
  recentTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  recentItem: {
    backgroundColor: '#eee',
    padding: 8,
    marginRight: 10,
    borderRadius: 5,
  },
});
