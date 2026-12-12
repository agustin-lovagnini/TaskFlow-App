import { View, Text, StyleSheet } from "react-native";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";



export default function EmptyState() {
    return (
        <View style={styles.container}>
            <Text style={styles.message}>¡No tienes tareas pendientes! Empieza por crear una arriba.</Text>
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        minHeight: 140,
        backgroundColor: colors.background,
        padding: spacing.lg,
        justifyContent: "center",
        alignItems: "center",
    },
    message: {
        fontSize: 18,
        lineHeight: 28,
        fontWeight: "500",
        color: colors.secondary,
        textAlign: "center",
    },
});