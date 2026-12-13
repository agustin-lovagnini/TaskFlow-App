import { View, Text, Pressable, FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { TaskStackParamList } from "../navigation/TaskStackNavigator";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

export default function TaskListScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<TaskStackParamList>>();

    const tasks = [
        { id: 1, title: "Estudiar React Native" },
        { id: 2, title: "Hacer las compras" },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lista de tareas</Text>
            <Text style={styles.subtitle}>Seleccioná una tarea para ver su detalle.</Text>

            <Pressable
                style={styles.addButton}
                onPress={() => navigation.navigate("TaskForm")}
                accessibilityRole="button"
            >
                <Text style={styles.addButtonText}>+ Nueva tarea</Text>
            </Pressable>

            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <Pressable
                        style={styles.taskCard}
                        onPress={() => navigation.navigate("TaskDetail", { taskId: item.id })}
                        accessibilityRole="button"
                        accessibilityLabel={`Ver detalle de ${item.title}`}
                    >
                        <Text style={styles.taskTitle}>{item.title}</Text>
                        <Text style={styles.taskHint}>Ver detalle →</Text>
                    </Pressable>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.primary,
    },
    subtitle: {
        fontSize: 16,
        color: colors.text,
        marginTop: spacing.sm,
        marginBottom: spacing.lg,
    },
    addButton: {
        minHeight: 48,
        backgroundColor: colors.primary,
        borderRadius: spacing.sm,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.md,
    },
    addButtonText: {
        color: colors.surface,
        fontSize: 16,
        fontWeight: "bold",
    },
    list: {
        paddingTop: spacing.lg,
        gap: spacing.md,
    },
    taskCard: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: spacing.md,
        padding: spacing.md,
        gap: spacing.sm,
    },
    taskTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: "bold",
    },
    taskHint: {
        color: colors.secondary,
        fontSize: 14,
    },
});