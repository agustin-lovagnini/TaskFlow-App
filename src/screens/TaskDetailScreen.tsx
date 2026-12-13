import { View, Text, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { TaskStackParamList } from "../navigation/TaskStackNavigator";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

type TaskDetailScreenProps = NativeStackScreenProps<TaskStackParamList, "TaskDetail">;

export default function TaskDetailScreen({ route }: TaskDetailScreenProps) {
    const { taskId } = route.params;

    const tasks = [
        { id: 1, title: "Estudiar React Native" },
        { id: 2, title: "Hacer las compras" },
    ];

    const task = tasks.find((item) => item.id === taskId);

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Detalle de tarea</Text>

            <View style={styles.card}>
                <Text style={styles.label}>TÍTULO</Text>
                <Text style={styles.title}>{task ? task.title : "Tarea no encontrada"}</Text>

                <Text style={styles.label}>ID DE LA TAREA</Text>
                <Text style={styles.value}>{taskId}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
    },
    heading: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.primary,
        marginBottom: spacing.lg,
    },
    card: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: spacing.md,
        padding: spacing.lg,
        gap: spacing.sm,
    },
    label: {
        fontSize: 13,
        fontWeight: "bold",
        color: colors.secondary,
        marginTop: spacing.sm,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.text,
        marginBottom: spacing.md,
    },
    value: {
        fontSize: 16,
        color: colors.text,
    },
});