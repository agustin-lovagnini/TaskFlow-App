import { View, Text, StyleSheet } from "react-native";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

export default function PantallaBienvenida() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>TaskFlow</Text>
            <Text style={styles.subtitulo}>Checkpoint 1: Estructura Base</Text>
            <Text style={styles.descripcion}>Estructura base lista</Text>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
        paddingHorizontal: spacing.lg,

    },
    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        color: colors.primary,
        textAlign: "center",
    },
    subtitulo: {
        fontSize: 18,
        color: colors.text,
    },
    descripcion: {
        color: colors.text,
        marginTop: spacing.sm,
    },
});