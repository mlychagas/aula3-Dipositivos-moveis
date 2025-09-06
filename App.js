import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import SafeAreaViewComponents from './componentes/SafeAreaViewComponents';
import ImagemComponent from './componentes/ImagemComponent';
import TextInputComponet from './componentes/TextInputComponet';
import FlatListComponent from './componentes/FlatListComponent';
import { TextInput } from 'react-native-web';
import TouchableOpacityComponent from './componentes/TouchableOpacityComponent';

export default function App() {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState("");

  const addTexto = () => {
    setLista([...lista, {id:Date.now(), text:texto}]);
    setTexto("");
  }
  return (
    <View style={styles.container}>
      <TextInput
      style={styles.input}
      placeholder="Adicione uma tarefa:"
      value={texto}
      onChangeText={setTexto}
      />
      <TouchableOpacityComponent title="Adicionar" onPress={addTexto}/>
    <FlatListComponent data={lista}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
