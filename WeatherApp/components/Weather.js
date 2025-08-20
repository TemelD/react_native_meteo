import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ShowIcon from './ShowIcon';

export default function Weather({ forecast }) {
  const { dt_txt, main, weather } = forecast;

  return (
    <View style={styles.container}>
      <Text style={styles.heure}>{dt_txt.split(' ')[1]}</Text>
      <ShowIcon icon={weather[0].icon} size={40} />
      <Text style={styles.temperature}>{Math.round(main.temperature)}°C</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  heure: {
    fontSize: 14,
    color: '#000',
  },
  temperature: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
});
