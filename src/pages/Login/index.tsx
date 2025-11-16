
import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { darkTheme } from "@/theme";
import { MaterialIcons } from "@expo/vector-icons";

export default function Login() {
    const { handleLogin, loading } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const onLogin = async () => {
        setError("");
        try {
            await handleLogin({ email, password });
        } catch (err: any) {
            setError("Email ou senha inválidos");
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={styles.logoBox}>
                <MaterialIcons name="school" size={80} color={darkTheme.colors.primary} />
            </View>
            <View style={styles.formBox}>
                <View style={styles.inputWrapper}>
                    <MaterialIcons name="person" size={24} color={darkTheme.colors.primary} style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="sondador@testeapp.com.br"
                        placeholderTextColor={darkTheme.colors.text.gray}
                        autoCapitalize="none"
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>
                <View style={styles.inputWrapper}>
                    <MaterialIcons name="lock" size={24} color={darkTheme.colors.primary} style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Senha"
                        placeholderTextColor={darkTheme.colors.text.default}
                        secureTextEntry={!showPassword}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <MaterialIcons
                            name={showPassword ? "visibility" : "visibility-off"}
                            size={24}
                            color={darkTheme.colors.primary}
                        />
                    </TouchableOpacity>
                </View>
                {error ? <Text style={styles.error}>{error}</Text> : null}
                <TouchableOpacity
                    style={styles.button}
                    onPress={onLogin}
                    disabled={loading}
                    activeOpacity={0.8}
                >
                    {loading ? (
                        <ActivityIndicator color={darkTheme.colors.foreground} />
                    ) : (
                        <Text style={styles.buttonText}>ENTRAR</Text>
                    )}
                </TouchableOpacity>
                <TouchableOpacity style={styles.forgotButton}>
                    <Text style={{ color: darkTheme.colors.text.default }}>Esqueci minha senha</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    logoBox: {
        marginTop: 40,
        marginBottom: 32,
        alignItems: 'center',
    },
    formBox: {
        width: '100%',
        maxWidth: 400,
        alignItems: 'center',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: darkTheme.colors.foreground,
        borderRadius: darkTheme.borderRadius,
        marginBottom: 16,
        paddingHorizontal: 12,
        height: 56,
        width: '100%',
    },
    inputIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        color: darkTheme.colors.text.primary,
        fontSize: darkTheme.fontSizes.text,
        height: 56,
    },
    button: {
        backgroundColor: darkTheme.colors.primary,
        borderRadius: darkTheme.borderRadius,
        width: '100%',
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
        marginBottom: 16,
    },
    buttonText: {
        color: darkTheme.colors.foreground,
        fontWeight: 'bold',
        fontSize: darkTheme.fontSizes.button,
        letterSpacing: 1,
    },
    error: {
        color: darkTheme.colors.error,
        marginBottom: 8,
        alignSelf: 'flex-start',
    },
    forgotButton: {
        marginTop: 8,
    },
    forgotText: {
        color: darkTheme.colors.inputBorder,
        fontSize: 15,
    },
});