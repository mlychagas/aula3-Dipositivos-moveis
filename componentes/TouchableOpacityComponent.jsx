import React, { useState } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import styles from "./styles";

export default function TouchableOpacityComponent({title, onPress}){

  return(
    <View>
      <TouchableOpacity style={styles.touchable}
      onPress={onPress}>
      <Text style={styles.texto}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
}