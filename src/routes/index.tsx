import { NavigationContainer } from "@react-navigation/native";
import { BottomRoutes } from "./BottomRoutes";
import Login from "@/pages/Login";
import { useAuth } from "@/contexts/AuthContext";
import { ActivityIndicator, View } from "react-native";

export function Routes() {
    const { isLoggedIn, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#2C46B1" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {isLoggedIn ? <BottomRoutes /> : <Login />}
        </NavigationContainer>
    );
}