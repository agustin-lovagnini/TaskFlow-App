import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TaskListScreen from "../screens/TaskListScreen";
import AddTaskScreen from "../screens/AddTaskScreen"
import TaskDetailScreen from "../screens/TaskDetailScreen"

export type TaskStackParamList = {
    TaskList: undefined;
    TaskForm: undefined;
    TaskDetail: { taskId: number };
};

const Stack = createNativeStackNavigator<TaskStackParamList>();

export default function TaskStackNavigator() {

    return (
            <Stack.Navigator>
                <Stack.Screen name="TaskList" options={{ title: "Mis tareas" }} component={TaskListScreen}></Stack.Screen>

                <Stack.Screen name="TaskForm" options={{ title: "Nueva tarea" }} component={AddTaskScreen}></Stack.Screen>
                
                <Stack.Screen name="TaskDetail" options={{ title: "Detalle de tarea" }} component={TaskDetailScreen}></Stack.Screen>
            </Stack.Navigator>
    )
}
