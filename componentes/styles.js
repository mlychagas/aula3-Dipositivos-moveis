import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#ffffff",
        justifyContent: "center",
        alignItems: "center"
    },
    texto: {
        fontSize: 16,
        color: "#111111"
    },
    imagem: {
        width: 300,
        height: 300,
        borderRadius: 8,
        margin: 12,
        resizeMode: "cover"
    },
    input: {
        borderWidth: 1,
        borderColor: "#C7C7CC",
        padding: 12,
        borderRadius: 10,
        width: "100%",
        marginBottom: 12
      },
      touchable: {
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 8
      },
        item: {
        padding: 14
    }
});