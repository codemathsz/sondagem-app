import { createStackNavigator, StackNavigatorProps } from "@react-navigation/stack"

import Login from "@/pages/Login";
import Home from "@/pages/Home";

type StackRouteList = {
    home: undefined;
    product: undefined | { id: string };
}

export type StackRoutesProps = StackNavigatorProps

const Stack = createStackNavigator<StackRouteList>()

export function StackRoutes() {
    return(
        <Stack.Navigator initialRouteName="home" screenOptions={{headerShown: false}}>
            <Stack.Screen name="home" component={Home} />
            <Stack.Screen name="product" component={Login} />
        </Stack.Navigator>
    )
}