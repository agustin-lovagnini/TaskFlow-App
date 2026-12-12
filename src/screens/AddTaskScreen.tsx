import {
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
    KeyboardAvoidingView,
    FlatList,
    Pressable,
    View,
} from "react-native";
import { colors } from "../constants/colors";
import { useState } from "react";
import { spacing } from "../constants/spacing";
import EmptyState from "../components/EmptyState";
import TaskDetailScreen from "../screens/TaskDetailScreen"
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { TaskStackParamList } from "../navigation/TaskStackNavigator";

type Task = {
    id: number;
    title: string;
    description: string;
    category: string;
    createdAt: Date;
    completed: boolean;
};

export default function AddTaskScreen() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Personal");
    const [errors, setErrors] = useState({
        title: "",
        description: "",
        category: "",
    });
    const [submitted, setSubmitted] = useState(false); //* estado para controlar si el formulario lo enviamos

    const [touched, setTouched] = useState({
        //* estado para controlar si entra al título y después pasa a la descripción, podremos validar el titulo
        title: false,
        description: false,
    });
    const [focusedField, setFocusedField] = useState("");
    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    //* - Validacion del formulario
    function validateForm() {
        const cleanTitle = title.trim();
        const cleanDescription = description.trim();

        const newErrors = {
            title: "",
            description: "",
            category: "",
        };

        if (cleanTitle.length < 5) {
            newErrors.title = "El título debe tener al menos 5 caracteres.";
        }

        if (cleanDescription.length < 10) {
            newErrors.description =
                "La descripción debe tener al menos 10 caracteres.";
        }

        if (category.trim().length === 0) {
            newErrors.category = "Debes seleccionar una categoría.";
        }

        setErrors(newErrors);

        return (
            newErrors.title === "" &&
            newErrors.description === "" &&
            newErrors.category === ""
        );
    }

    //* - Validacion del formulario
    function handleAddTask() {
        setSubmitted(true);

        //? Validamos el formulario antes de continuar
        const isValid = validateForm();

        //? Si es invalido, no hacemos nada y salimos
        if (!isValid) {
            return;
        }

        const task = {
            id: Date.now(),
            title,
            description,
            category,
            createdAt: new Date(),
            completed: false,
        };

        //? caja
        setTasks((previousTasks) => [...previousTasks, task]);

        console.log(task);
        Alert.alert("Éxito", "Tarea capturada localmente");

        setTitle("");
        setDescription("");
        setCategory("Personal");
        setErrors({
            title: "",
            description: "",
            category: "",
        });
        setSubmitted(false);
        setTouched({
            title: false,
            description: false,
        });
    }

    function handleToggleCompleted(id: number) {
        setTasks((previousTasks) => {
            return previousTasks.map((task) => {
                if (task.id === id) {
                    return {
                        ...task,
                        completed: !task.completed,
                    };
                }
                return task;
            });
        });
    }

    if (selectedTask) {
        return <TaskDetailScreen task={selectedTask} onBack={() => setSelectedTask(null)} />
    }

    

    return (
        <KeyboardAvoidingView style={styles.screen} behavior="padding">
            
            {/* MOSTRAMOS LA LISTA O NO*/}
            <FlatList
                data={tasks}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={EmptyState}
                ListHeaderComponent={
                    <View style={styles.container}>
                        <Text style={styles.title}>Nueva tarea</Text>
                        <Text style={styles.label}>Título</Text>
                        <TextInput
                            style={[
                                styles.input,
                                focusedField === "title" && styles.inputFocused,
                                errors.title !== "" && styles.inputError,
                            ]}
                            placeholder="Escribí el título"
                            selectionColor={colors.primary}
                            keyboardType="default"
                            autoCapitalize="sentences"
                            returnKeyType="next"
                            value={title}
                            onFocus={() => setFocusedField("title")}
                            onBlur={() => {
                                setFocusedField("");
                                setTouched((previousTouched) => ({
                                    ...previousTouched,
                                    title: true,
                                }));
                                setErrors((previousErrors) => ({
                                    ...previousErrors,
                                    title:
                                        title.trim().length < 5
                                            ? "El título debe tener al menos 5 caracteres."
                                            : "",
                                }));
                            }}
                            onChangeText={(text) => {
                                setTitle(text);

                                //* Validación del título
                                if (submitted || touched.title) {
                                    //* llamamos con una funcion  que recibe el estado anterior
                                    setErrors((previousErrors) => ({
                                        ...previousErrors, //? copio el estando anterior para luego modificar solo el campo que quiero
                                        title:
                                            text.trim().length < 5
                                                ? "El título debe tener al menos 5 caracteres."
                                                : "",
                                    }));
                                }
                            }}
                        />
                        {errors.title !== "" && (
                            <Text style={styles.errorText}>{errors.title}</Text>
                        )}

                        <Text style={styles.label}>Descripción</Text>
                        <TextInput
                            style={[
                                styles.input,
                                styles.descriptionInput,
                                focusedField === "description" && styles.inputFocused,
                                errors.description !== "" && styles.inputError,
                            ]}
                            placeholder="Escribí la descripción"
                            value={description}
                            selectionColor={colors.primary}
                            keyboardType="default"
                            autoCapitalize="sentences"
                            returnKeyType="default"
                            onFocus={() => setFocusedField("description")}
                            onBlur={() => {
                                setFocusedField("");
                                setTouched((previousTouched) => ({
                                    ...previousTouched,
                                    description: true,
                                }));

                                setErrors((previousErrors) => ({
                                    ...previousErrors,
                                    description:
                                        description.trim().length < 10
                                            ? "La descripción debe tener al menos 10 caracteres."
                                            : "",
                                }));
                            }}
                            onChangeText={(text) => {
                                setDescription(text);

                                if (submitted || touched.description) {
                                    setErrors((previousErrors) => ({
                                        ...previousErrors,
                                        description:
                                            text.trim().length < 10
                                                ? "La descripción debe tener al menos 10 caracteres."
                                                : "",
                                    }));
                                }
                            }}
                            multiline
                        />
                        {errors.description !== "" && (
                            <Text style={styles.errorText}>{errors.description}</Text>
                        )}

                        <Text>Categoría seleccionada: {category}</Text>

                        <TouchableOpacity
                            style={[
                                styles.categoryButton,
                                category === "Personal" && styles.categoryButtonSelected,
                            ]}
                            onPress={() => setCategory("Personal")}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    category === "Personal" && styles.categoryTextSelected,
                                ]}
                            >
                                Personal
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.categoryButton,
                                category === "Trabajo" && styles.categoryButtonSelected,
                            ]}
                            onPress={() => setCategory("Trabajo")}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    category === "Trabajo" && styles.categoryTextSelected,
                                ]}
                            >
                                Trabajo
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.categoryButton,
                                category === "Estudio" && styles.categoryButtonSelected,
                            ]}
                            onPress={() => setCategory("Estudio")}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    category === "Estudio" && styles.categoryTextSelected,
                                ]}
                            >
                                Estudio
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.saveButton} onPress={handleAddTask}>
                            <Text style={styles.saveButtonText}>Guardar</Text>
                        </TouchableOpacity>
                    </View>
                }
                renderItem={({ item }) => (
                    <View style={styles.taskCard}>
                        <Pressable
                            style={styles.taskInfo}
                            onPress={() => setSelectedTask(item)}
                        >
                            <Text style={styles.taskTitle}>{item.title}</Text>
                            <Text style={styles.taskStatus}>
                                {item.completed ? "Completada" : "Pendiente"}
                            </Text>
                        </Pressable>

                        <Pressable
                            style={styles.completeButton}
                            onPress={() => handleToggleCompleted(item.id)}
                        >
                            <Text style={styles.completeButtonText}>
                                {item.completed ? "Marcar como pendiente" : "Marcar como completado"}
                            </Text>
                        </Pressable>
                    </View>
                )}

            />

        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        backgroundColor: colors.background,
        justifyContent: "center",
        paddingHorizontal: spacing.lg,
        gap: spacing.sm,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.primary,
        textAlign: "center",
        marginBottom: spacing.md,
    },
    label: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.text,
    },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: spacing.sm,
        padding: spacing.md,
        color: colors.text,
        fontSize: 16,
    },
    descriptionInput: {
        minHeight: 100,
        textAlignVertical: "top",
    },
    inputError: {
        borderColor: "#DC2626",
    },
    errorText: {
        color: "#DC2626",
        fontSize: 14,
    },
    categoryButton: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: spacing.sm,
        padding: spacing.sm,
        alignItems: "center",
    },
    categoryButtonSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    categoryText: {
        color: colors.text,
        fontWeight: "bold",
    },
    categoryTextSelected: {
        color: colors.surface,
    },
    saveButton: {
        backgroundColor: colors.primary,
        borderRadius: spacing.sm,
        padding: spacing.md,
        alignItems: "center",
        marginTop: spacing.sm,
    },
    saveButtonText: {
        color: colors.surface,
        fontSize: 16,
        fontWeight: "bold",
    },
    inputFocused: {
        borderColor: colors.primary,
    },
    taskCard: {
        backgroundColor: colors.surface,
        marginHorizontal: spacing.lg,
        marginVertical: spacing.sm,
        padding: spacing.md,
        borderRadius: spacing.md,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        gap: spacing.md,
    },
    taskInfo: {
        gap: spacing.sm,
        paddingVertical: spacing.sm,
    },
    taskTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: colors.text,
    },
    taskStatus: {
        fontSize: 16,
        color: colors.secondary,
    },
    completeButton: {
        minHeight: 48,
        backgroundColor: colors.primary,
        padding: spacing.md,
        borderRadius: spacing.sm,
        alignItems: "center",
        justifyContent: "center",
    },
    completeButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.surface,
    },
});
