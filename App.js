import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: '#F5F7FA' },
          headerTintColor: '#243B53',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#F5F7FA' }
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'MindEase' }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Create account' }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'MindEase Home', headerBackVisible: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}