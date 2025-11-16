import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { darkTheme } from "@/theme";

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo ao Sondagem APP!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: darkTheme.colors.background,
        padding: darkTheme.spacing.lg,
    },
    title: {
        textAlign: "center",
        fontSize: darkTheme.fontSizes.title,
        fontWeight: "bold",
        color: darkTheme.colors.primary,
    },
});