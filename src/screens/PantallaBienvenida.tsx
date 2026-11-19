import { View, Text, StyleSheet } from "react-native";

export default function PantallaBienvenida() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>TaskFlow</Text>
            <Text style={styles.subtitulo}>Checkpoint 1: Estructrua Base</Text>
            <Text >Estructrua base lista</Text>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#725dfc",
        paddingHorizontal: 20,

    },
    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#fdfdfd",
        textAlign: "center",
    },
    subtitulo: {
        fontSize: 18,
        color: "#fdfdfd",
    },
});