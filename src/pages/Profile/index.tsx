

import React from "react";
import { Text, View, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { darkTheme } from "@/theme";
import { MaterialIcons } from "@expo/vector-icons";


export default function Profile() {
    const { user, logout } = useAuth();
    const avatarUrl = user?.avatar || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y';

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Meu Perfil</Text>
                <MaterialIcons name="person" size={32} color={darkTheme.colors.primary} />
            </View>
            <View style={styles.card}>
                <View style={styles.avatarBox}>
                    <Image
                        source={{ uri: avatarUrl }}
                        style={styles.avatar}
                    />
                </View>
                {user ? (
                    <>
                        <Text style={styles.name}>{user.name || user.nome || "Usuário"}</Text>
                        <Text style={styles.email}>{user.email || "-"}</Text>
                        <View style={styles.infoRow}>
                            <MaterialIcons name="email" size={20} color={darkTheme.colors.primary} style={styles.icon} />
                            <Text style={styles.infoText}>{user.email || "-"}</Text>
                        </View>
                    </>
                ) : (
                    <Text style={styles.infoText}>Nenhum dado de usuário.</Text>
                )}
                <TouchableOpacity style={styles.button} onPress={logout}>
                    <MaterialIcons name="logout" size={22} color={darkTheme.colors.foreground} style={{ marginRight: 8 }} />
                    <Text style={styles.buttonText}>Sair</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: darkTheme.spacing.lg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: darkTheme.spacing.xl,
        gap: 8,
    },
    title: {
        fontSize: darkTheme.fontSizes.title,
        fontWeight: 'bold',
        color: darkTheme.colors.primary,
        marginRight: 8,
    },
    card: {
        backgroundColor: darkTheme.colors.foreground,
        borderRadius: darkTheme.borderRadius * 2,
        padding: darkTheme.spacing.xl,
        alignItems: 'center',
        width: 320,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    avatarBox: {
        marginBottom: darkTheme.spacing.lg,
        borderWidth: 3,
        borderColor: darkTheme.colors.primary,
        borderRadius: 60,
        padding: 4,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: darkTheme.colors.background,
    },
    name: {
        fontSize: darkTheme.fontSizes.subtitle,
        fontWeight: 'bold',
        color: darkTheme.colors.text.primary,
        marginBottom: 2,
    },
    email: {
        fontSize: darkTheme.fontSizes.text,
        color: darkTheme.colors.text.default,
        marginBottom: darkTheme.spacing.md,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: darkTheme.spacing.md,
    },
    icon: {
        marginRight: 6,
    },
    infoText: {
        color: darkTheme.colors.text.default,
        fontSize: darkTheme.fontSizes.text,
    },
    button: {
        flexDirection: 'row',
        backgroundColor: darkTheme.colors.primary,
        borderRadius: darkTheme.borderRadius,
        width: '100%',
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: darkTheme.spacing.lg,
    },
    buttonText: {
        color: darkTheme.colors.foreground,
        fontWeight: 'bold',
        fontSize: darkTheme.fontSizes.button,
        letterSpacing: 1,
    },
});