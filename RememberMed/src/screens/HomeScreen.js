import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

// "navigation" é recebido automaticamente
export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela Principal</Text>
      <Text style={styles.text}>Bem-vindo ao Remember Med!</Text>
      
      <View style={styles.buttonContainer}>
        <Button
          title="Ver Minhas Receitas"
          // "navigate" empilha a nova tela
          onPress={() => navigation.navigate('ReminderList')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Adicionar Nova Receita"
          onPress={() => navigation.navigate('ReminderForm')}
        />
      </View>
    </View>
  );
}

// (Os estilos podem ser os mesmos da sua versão anterior)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 50, // Adicionado espaço (já que removemos o header)
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    marginBottom: 30,
  },
  buttonContainer: {
    width: '80%',
    marginVertical: 10,
  },
});