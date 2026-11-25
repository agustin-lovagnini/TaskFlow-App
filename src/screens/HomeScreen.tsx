import { View, Text, StyleSheet } from "react-native";
import ProfileCard from "../components/ProfileCard";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mis tareas</Text>
            <ProfileCard
                name="Lucía"
                role="Diseñadora"
                image="https://i.pravatar.cc/160?img=5"
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: "center",
        paddingHorizontal: spacing.lg,
        gap: spacing.lg,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.primary,
        textAlign: "center",
    },
});