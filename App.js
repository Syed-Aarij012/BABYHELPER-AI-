import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './src/screens/HomeScreen';
import CryAnalysisScreen from './src/screens/CryAnalysisScreen';
import GrowthTrackingScreen from './src/screens/GrowthTrackingScreen';
import NutritionGuideScreen from './src/screens/NutritionGuideScreen';
import SleepMonitoringScreen from './src/screens/SleepMonitoringScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Cry Analysis') iconName = focused ? 'mic' : 'mic-outline';
          else if (route.name === 'Growth') iconName = focused ? 'trending-up' : 'trending-up-outline';
          else if (route.name === 'Nutrition') iconName = focused ? 'nutrition' : 'nutrition-outline';
          else if (route.name === 'Sleep') iconName = focused ? 'moon' : 'moon-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF6B9D',
        tabBarInactiveTintColor: '#95A5A6',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          height: 60,
          paddingBottom: 8,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cry Analysis" component={CryAnalysisScreen} />
      <Tab.Screen name="Growth" component={GrowthTrackingScreen} />
      <Tab.Screen name="Nutrition" component={NutritionGuideScreen} />
      <Tab.Screen name="Sleep" component={SleepMonitoringScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
