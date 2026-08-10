import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Home, Wallet } from 'lucide-react-native';

import DashboardScreen from './src/screens/DashboardScreen';
import WalletScreen from './src/screens/WalletScreen';

const Tab = createBottomTabNavigator();

const CampusTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#0a0a0a',
    card: '#111111',
    text: '#ffffff',
    border: '#222222',
    primary: '#4f46e5', // Indigo 600
  },
};

export default function App() {
  return (
    <NavigationContainer theme={CampusTheme}>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#111111', borderBottomWidth: 1, borderBottomColor: '#222' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '900' },
          tabBarStyle: { backgroundColor: '#111111', borderTopWidth: 1, borderTopColor: '#222', paddingBottom: 5, paddingTop: 5, height: 60 },
          tabBarActiveTintColor: '#4f46e5',
          tabBarInactiveTintColor: '#666',
        }}
      >
        <Tab.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={{
            title: 'CampusOS',
            tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          }}
        />
        <Tab.Screen 
          name="Wallet" 
          component={WalletScreen} 
          options={{
            title: 'Digital Wallet',
            tabBarIcon: ({ color, size }) => <Wallet color={color} size={size} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
