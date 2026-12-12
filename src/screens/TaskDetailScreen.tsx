import { View, Text, StyleSheet, Pressable } from "react-native";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

type Task = {
    id: number;
    title: string;
    description: string;
    category: string;
    createdAt: Date;
    completed: boolean;
};

type TaskDetailScreenProps = {
    task: Task;
    onBack: () => void;
};

export default function TaskDetailScreen({ task, onBack }: TaskDetailScreenProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{task.title}</Text>

            <Text style={styles.label}>Descripción</Text>
            <Text style={styles.text}>{task.description}</Text>

            <Text style={styles.label}>Categoría</Text>
            <Text style={styles.text}>{task.category}</Text>

            <Text style={styles.label}>Estado</Text>
            <Text style={styles.text}>{task.completed ? "Completada" : "Pendiente"}</Text>

            <Text style={styles.label}>Fecha de creación</Text>
            <Text style={styles.text}>{task.createdAt.toLocaleDateString()}</Text>

            <Pressable style={styles.backButton} onPress={onBack}>
                <Text style={styles.backButtonText}>Volver</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
        gap: spacing.sm,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.primary,
        marginBottom: spacing.md,
    },
    label: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.secondary,
        marginTop: spacing.sm,
    },
    text: {
        fontSize: 16,
        lineHeight: 24,
        color: colors.text,
    },
    backButton: {
        minHeight: 48,
        backgroundColor: colors.primary,
        padding: spacing.md,
        marginTop: spacing.lg,
        borderRadius: spacing.sm,
        alignItems: "center",
        justifyContent: "center",
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.surface,
    },
});
