import { View, Text, StyleSheet, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { TaskStackParamList } from "../navigation/TaskStackNavigator";


export default function TaskListScreen(){

    const navigation = useNavigation<NativeStackNavigationProp<TaskStackParamList>>();

    return (
        <View>
            <Text>Lista de tareas</Text>
            <Pressable onPress={()=> navigation.navigate("TaskForm")}>
                <Text>Nueva Tarea</Text>
            </Pressable>
        </View>
    )
}