
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { login as loginApi, refreshToken as refreshTokenApi, getUser as getUserApi } from "@/api/auth.api";
import { saveSecureItem, getSecureItem, deleteSecureItem } from "@/utils/secureStore";
import * as Location from "expo-location";
import { Alert } from "react-native";

interface AuthContextType {
    handleLogin: (data: { email: string; password: string }) => Promise<void>;
    isLoggedIn: boolean;
    user: any | null;
    logout: () => Promise<void>;
    loading: boolean;
}

const AuthContext = createContext({} as AuthContextType)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [user, setUser] = useState<any | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const handleLogin = async ({ email, password }: { email: string; password: string }) => {
        setLoading(true);
        try {
            const { token, refresh_token } = await loginApi(email, password);
            await saveSecureItem("token", token);
            await saveSecureItem("refresh_token", refresh_token);
            setIsLoggedIn(true);
            const responseUserdata = await getUserApi(token);
            setUser(responseUserdata.data);
        } catch (error: unknown) {
            setIsLoggedIn(false);
            setUser(null);
            await deleteSecureItem("token");
            await deleteSecureItem("refresh_token");
            throw error;
        } finally {
            setLoading(false);
        }
    }


    const getToken = async () => {
        return await getSecureItem("token");
    }

    const getRefreshToken = async () => {
        return await getSecureItem("refresh_token");
    }

    const logout = async () => {
        try {
            await deleteSecureItem("token");
            await deleteSecureItem("refresh_token");
            setUser(null);
            setIsLoggedIn(false);
        } catch (error: unknown) {
            console.error("Error logging out:", error);
        }
    }

    const tryRefreshToken = useCallback(async () => {
        const refresh_token = await getRefreshToken();
        if (!refresh_token) return false;
        try {
            const { token: newToken, refresh_token: newRefreshToken } = await refreshTokenApi(refresh_token);
            await saveSecureItem("token", newToken);
            await saveSecureItem("refresh_token", newRefreshToken);
            return newToken;
        } catch {
            await logout();
            return false;
        }
    }, []);

    // Checa autenticação ao iniciar app
    useEffect(() => {
        const checkAuth = async () => {
            setLoading(true);
            try {
                let token = await getToken();
                console.log(token);
                
                if (!token) throw new Error('No token');
                try {
                    const userData = await getUserApi(token);
                    console.log("USER ", userData);
                    
                    setUser(userData.data);
                    setIsLoggedIn(true);
                } catch (err: any) {
                    token = await tryRefreshToken();
                    if (token) {
                        const userData = await getUserApi(token);
                        setUser(userData);
                        setIsLoggedIn(true);
                    } else {
                        setIsLoggedIn(false);
                        setUser(null);
                    }
                }
            } catch {
                setIsLoggedIn(false);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, [tryRefreshToken]);

    useEffect(() => {
        (async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permissão necessária', 'Permita o acesso à localização para registrar despesas.');
            }
        })();
    }, []);

    return (
        <AuthContext.Provider value={{ handleLogin, isLoggedIn, user, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);