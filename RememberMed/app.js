import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// 1. Importar todas as telas que criamos
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ReminderListScreen from './src/screens/ReminderListScreen';
import ReminderFormScreen from './src/screens/ReminderFormScreen';

// 2. Criar o "Navegador"
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // 3. O "Container" que envolve toda a navegação
    <NavigationContainer>
      {/* 4. O "Stack" (pilha) de telas */}
      <Stack.Navigator
        // Definimos a tela inicial do app
        initialRouteName="Splash"
      >
        {/*
          Cada "Stack.Screen" define uma rota (tela).
          Usamos "options" para customizar o header (cabeçalho).
        */}
        
        {/* A tela Splash não tem cabeçalho, conforme o design */}
        <Stack.Screen 
          name="Splash" 
          component={SplashScreen} 
          options={{ headerShown: false }}
        />

        {/* A tela Login também não tem cabeçalho */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />

        {/* A tela Home também não tem cabeçalho (pois tem um customizado) */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />

        {/* As telas de Receitas usam o título do design */}
        <Stack.Screen 
          name="ReminderList" 
          component={ReminderListScreen} 
          options={{ title: 'Minhas receitas' }}
        />
        <Stack.Screen 
          name="ReminderForm" 
          component={ReminderFormScreen} 
          options={{ title: 'Nova receita' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}