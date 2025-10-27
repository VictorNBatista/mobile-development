import React from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';

export default function ReminderFormScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome do Medicamento:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Paracetamol 750mg"
      />
      <Text style={styles.label}>Intervalo (em horas):</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 8"
        keyboardType="numeric"
      />
      <Button title="Salvar Receita" onPress={() => {}} />
    </View>
  );
}

// Usando os mesmos estilos do Login para consistência
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 20,
  },
});