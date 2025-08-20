import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Weather from './Weather';

export default function ForecastWeather({ data }) {
  const [forecastList, setForecastList] = useState([]);

  useEffect(() => {
    if (data && data.list) {
      const groupedByDay = data.list.reduce((acc, forecast) => {
        const date = forecast.dt_txt.split(' ')[0];
        if (!acc[date]) acc[date] = [];
        acc[date].push(forecast);
        return acc;
      }, {});

      const dailyForecasts = Object.values(groupedByDay).slice(0, 5); // Garde 5 jours
      setForecastList(dailyForecasts);
    }
  }, [data]);

  return (
    <ScrollView horizontal style={styles.container}>
      {forecastList.map((day, index) => (
        <Weather key={index} forecast={day[0]} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    paddingHorizontal: 10,
  },
});
