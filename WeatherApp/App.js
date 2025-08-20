import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { IconButton, Provider as PaperProvider } from 'react-native-paper';
import { View } from 'react-native';

import HomeScreen from './components/screens/HomeScreen';
import RainForecastScreen from './components/screens/RainForecastScreen';
import SearchScreen from './components/screens/SearchScreen';
import { FontAwesome5 } from '@expo/vector-icons';


const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function Tabs({ navigation }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerLeft: () => (
          <IconButton
            icon="menu"
            size={24}
            onPress={() => navigation.openDrawer()}
          />
        ),
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Accueil') {
            iconName = 'home';
          } else if (route.name === 'Pluie') {
            iconName = 'cloud-rain';
          } else if (route.name === 'Recherche') {
            iconName = 'search';
          }

          return <FontAwesome5 name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007BFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Pluie" component={RainForecastScreen} />
      <Tab.Screen name="Recherche" component={SearchScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Drawer.Navigator screenOptions={{ headerShown: false }}>
          <Drawer.Screen name="Météo" component={Tabs} />
        </Drawer.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
