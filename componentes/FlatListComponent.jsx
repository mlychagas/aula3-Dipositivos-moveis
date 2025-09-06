import React from "react";
import { View, Text, FlatList } from "react-native";
import styles from "./styles";

export default function FlatListComponent({data}){
    return(
        <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item}) => (
            <View style={style.item}>
                <Text style={style.texto}>{item.text}</Text>
            </View>
    )}
        >

        </FlatList>
    );
}