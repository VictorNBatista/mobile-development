import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

// Dados fictícios por enquanto
const MOCK_DATA = [
  { id: '1', name: 'Receita de Paracetamol' },
  { id: '2', name: 'Receita de Losartana' },
  { id: '3', name: 'Receita de Amoxicilina' },
];

export default function ReminderListScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 1, // Sombra para Android
  },
  itemText: {
    fontSize: 18,
  },
});