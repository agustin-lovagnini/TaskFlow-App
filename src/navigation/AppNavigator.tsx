import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import ProfileScreen from "../screens/ProfileScreen";
import TaskStackNavigator from "../navigation/TaskStackNavigator";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Home" options={{
                    headerShown: false, tabBarIcon: ({ color, size }) =>
                        <Ionicons name="list" size={size} color={color} />
                }} component={TaskStackNavigator}>
                </Tab.Screen>

                <Tab.Screen name="Profile" options={{
                    title: "Perfil", tabBarIcon: ({ color, size }) =>
                        <Ionicons name="person" size={size} color={color} />
                }} component={ProfileScreen}>
                </Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    )
}
