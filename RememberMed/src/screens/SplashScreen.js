import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

// "navigation" é recebido automaticamente do Stack.Screen
export default function SplashScreen({ navigation }) {

  // Este hook roda assim que a tela é montada
  useEffect(() => {
    setTimeout(() => {
      // "replace" troca a tela atual (Splash) pela de Login.
      // Isso impede o usuário de "voltar" para a Splash.
      navigation.replace('Login'); 
    }, 2000); // 2 segundos
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Remember Med</Text>
      <ActivityIndicator size="large" color="#FFFFFF" />
      <Text style={styles.subtitle}>Carregando...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00b8d4', // Cor base do design
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff',
  },
  subtitle: {
    fontSize: 18,
    marginTop: 10,
    color: '#fff',
  },
});