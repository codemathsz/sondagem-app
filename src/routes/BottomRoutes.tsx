import { createBottomTabNavigator, BottomTabScreenProps } from "@react-navigation/bottom-tabs"
import { MaterialIcons } from "@expo/vector-icons"

import { StackRoutes } from "./StackRoutes"
import Profile from "@/pages/Profile";
import Expenses from "@/pages/Expenses";

type BottomRouteList = {
    home: undefined;
    expenses: undefined;
    profile: undefined;
}

export type BottomRoutesProps<T extends keyof BottomRouteList> = BottomTabScreenProps<BottomRouteList, T>

const BottomTab = createBottomTabNavigator<BottomRouteList>()

export function BottomRoutes() {
    return(
        <BottomTab.Navigator 
            initialRouteName="home" 
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#ff0050",
                tabBarInactiveTintColor: "#444444",
                tabBarLabelPosition: "below-icon",
                tabBarStyle: {
                    backgroundColor: "#1f222a",
                    borderTopColor: "#222222",
                }
            }}
        >
            <BottomTab.Screen 
                name="home" 
                component={StackRoutes} 
                options={{
                    tabBarLabel: 'Início',
                    tabBarIcon: ({color, size}) => <MaterialIcons name="home" size={size} color={color} />
                }}
            />

            <BottomTab.Screen 
                name="expenses" 
                component={Expenses} 
                options={{
                    tabBarLabel: 'Despesas',
                    tabBarIcon: ({color, size}) => <MaterialIcons name="attach-money" size={size} color={color} />
                }}
            />

            <BottomTab.Screen 
                name="profile" 
                component={Profile} 
                options={{
                    tabBarLabel: 'Perfil',
                    tabBarIcon: ({color, size}) => <MaterialIcons name="person" size={size} color={color} />
                }}
            />
        </BottomTab.Navigator>
    )
}