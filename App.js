import React, { useState, useEffect }from "react";
import {View, Text, TextInput, Button, StyleSheet} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from "react-native-web";

export default function App() {

  //Estados: o que o usuario digita e o nome salvo
  const [nome, setNome] = useState('');
  const [nomeSalvo, setNomeSalvo] = useState;

  useEffect(() => {
    async function busarNome() {
      const nomeGuardado = await AsyncStorage.getItem('nomeUsuario');
      if (nomeGuardado) {
        setNomeSalvo(nomeGuardado);
      }
    }
  })

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Digite seu nome:</Text>
      <TextInput 
        placeholder="Ex: Maria"
        style={styles.input}
        onChangeText={(texto) => setNome(texto)}
      />
      <Button 
        title="Salvar nome"
        onPress={async () => {
          await AsyncStorage.setItem('nomeUsuario', nome);
          setNomeSalvo(nome);
          setNome('');
        }}
      />
      {nomeSalvo.length > 0 && (
        <Text style={styles.texto}>Seu nome é: {nomeSalvo}</Text>
      )}
      <StatusBar style="auto" />
    </View>
  )
}

