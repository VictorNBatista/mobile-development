import React from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';

// "navigation" é recebido automaticamente
export default function LoginScreen({ navigation }) {

  const handleLogin = () => {
    //
    // Aqui aconteceria a lógica de login (API, etc.)
    //
    
    // "reset" limpa o histórico de navegação e define 'Home' como a
    // nova tela raiz. Isso impede o usuário de "voltar" para o Login.
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entrar</Text>
      <Text style={styles.label}>Email:</Text>
      <TextInput
        style={styles.input}
        placeholder="seuemail@exemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Text style={styles.label}>Senha:</Text>
      <TextInput
        style={styles.input}
        placeholder="Sua senha"
        secureTextEntry
      />
      {/* O botão agora chama a função handleLogin */}
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
// (Os estilos podem ser os mesmos da sua versão anterior)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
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
  },
});