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

  )
}

