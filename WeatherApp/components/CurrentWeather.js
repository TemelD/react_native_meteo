import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ShowIcon from './ShowIcon';

export default function CurrentWeather({ data }) {
  const [currentWeather, setCurrentWeather] = useState(null);

  useEffect(() => {
    if (data && data.list) {
      setCurrentWeather(data.list[0]);
    }
  }, [data]);

  if (!currentWeather) return null;

  const { main, weather } = currentWeather;
  const { name } = data.city;

  return (
    <View style={styles.container}>
      <Text style={styles.city}>{name}</Text>
      <Text style={styles.date}>{new Date().toLocaleDateString()}</Text>
      <ShowIcon icon={weather[0].icon} size={80} />
      <Text style={styles.temp}>{Math.round(main.temp)}°C</Text>
      <Text style={styles.description}>{weather[0].description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  city: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 16,
    color: '#555',
  },
  temp: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#000',
  },
  description: {
    fontSize: 16,
    color: '#555',
  },
});
