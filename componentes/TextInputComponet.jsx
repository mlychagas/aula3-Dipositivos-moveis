import React, { useState} from "react";
import { View, TextInput, Text } from "react-native"
import styles from "./styles";
import { Button } from "react-native-web";

export default function TextInputComponet(){
    const [valor, setValor] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite aqui"
        value={valor}
        onChangeText={setValor}
      />
      
    </View>
  );
}