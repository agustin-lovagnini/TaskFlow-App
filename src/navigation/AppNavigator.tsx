import {NavigationContainer} from "@react-navigation/native";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import ProfileScreen from "../screens/ProfileScreen";
import TaskStackNavigator from "../navigation/TaskStackNavigator";

const Tab = createBottomTabNavigator();

export default function AppNavigator(){
    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Home" options={{ headerShown: false }} component={TaskStackNavigator}></Tab.Screen>
                <Tab.Screen name="Profile" options={{ title: "Perfil" }} component={ProfileScreen}></Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    )
}