import React, { useState } from "react";
import { 
    View, 
    Text, 
    Button, 
    Image, 
    TouchableOpacity, 
    TextInput, 
    Platform, 
    ScrollView, 
    StyleSheet 
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import * as Battery from "expo-battery";
import NetInfo from "@react-native-community/netinfo";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";

import { uploadExpensePhoto } from "@/api/expenses.api";
import { getSecureItem } from "@/utils/secureStore";
import { formatDateOnly, formatUploadDate } from "@/utils/utils";
import { darkTheme } from "@/theme";

export default function ExpenseUploadScreen() {
    const [image, setImage] = useState<any>(null);
    const [amount, setAmount] = useState("");
    const [expenseDate, setExpenseDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    const [loading, setLoading] = useState(false);

    const expenseTypes = {
        1: "Almoço",
        2: "Combustível",
        3: "EPI",
        4: "Hospedagem",
        5: "Pedágio",
        6: "Veículo",
        7: "Outro",
        8: "Jantar",
        9: "Café da manhã",
        10: "Ativo",
    };

    const [expenseType, setExpenseType] = useState<string>("7"); // 7 = Outro

    async function pickImage() {
        const res = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.7,
        });
        if (!res.canceled) setImage(res.assets[0]);
    }

    async function handleUpload() {
        if (!image) {
            alert("Tire uma foto primeiro.");
            return;
        }
        const token = await getSecureItem("token");
        if(!token) throw new Error("Token não encontrado");
        if (expenseDate > new Date()) {
            alert("A data da despesa não pode ser no futuro.");
            return;
        }
        setLoading(true);

        try {
            const location = await Location.getCurrentPositionAsync({});
            const battery = await Battery.getBatteryLevelAsync();
            const netInfo = await NetInfo.fetch();
            const formData = new FormData();

            formData.append("photo", {
                uri: image.uri,
                name: "expense.jpg",
                type: "image/jpeg",
            } as any);
            formData.append("amount", String(amount));
            formData.append("latitude", String(location.coords.latitude));
            formData.append("longitude", String(location.coords.longitude));
            formData.append("battery_level", String(Math.round(battery * 100)));
            formData.append("network_type", netInfo.type || "unknown");
            formData.append("expense_type", expenseType);
            formData.append("upload_date", formatUploadDate());
            formData.append("expense_date", formatDateOnly(expenseDate));

            await uploadExpensePhoto(formData, token);
            alert("Upload realizado com sucesso!");
        } catch (error) {
            console.log("Erro upload image ", error);
            alert("Erro ao enviar despesa.");
        }
        setLoading(false);
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 20, paddingTop: 70 }}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.title}>Upload de Despesa</Text>

            <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
                {image ? (
                    <Image source={{ uri: image.uri }} style={styles.photo} />
                ) : (
                    <Text style={{ color: '#888' }}>Tirar Foto</Text>
                )}
            </TouchableOpacity>

            <TextInput
                placeholder="Valor (R$)"
                placeholderTextColor={'#888'}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                style={styles.input}
            />

            <Text style={{ marginBottom: 4, color: darkTheme.colors.text.default, fontWeight: '500' }}>Tipo de despesa</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={expenseType}
                    onValueChange={(value: any) => setExpenseType(value)}
                    style={{ width: '100%' }}
                    itemStyle={{ fontSize: 16 }}
                >
                    {Object.entries(expenseTypes).map(([key, label]) => (
                        <Picker.Item key={key} label={label} value={key} color={darkTheme.colors.text.default} />
                    ))}
                </Picker>
            </View>

            <TouchableOpacity
                onPress={() => setShowPicker(true)}
                style={styles.dateBox}
            >
                <Text style={{ color: darkTheme.colors.text.default }}>
                    Data da despesa: {expenseDate.toISOString().slice(0, 10)}
                </Text>
            </TouchableOpacity>

            {showPicker && Platform.OS === 'ios' && (
                <View style={styles.iosPickerContainer}>
                    <DateTimePicker
                        value={expenseDate}
                        mode="date"
                        display="spinner"
                        maximumDate={yesterday}
                        onChange={(event, selected) => {
                            if (selected) setExpenseDate(selected);
                        }}
                        style={{ width: '100%' }}
                    />
                    <Button title="OK" onPress={() => setShowPicker(false)} />
                </View>
            )}

            {showPicker && Platform.OS === 'android' && (
                <DateTimePicker
                    value={expenseDate}
                    mode="date"
                    display="default"
                    maximumDate={yesterday}
                    onChange={(event, selected) => {
                        setShowPicker(false);
                        if (selected) setExpenseDate(selected);
                    }}
                />
            )}

            <TouchableOpacity style={styles.button} onPress={handleUpload} disabled={loading}>
                <Text style={styles.buttonText}>
                    {loading ? "Enviando..." : "Enviar Despesa"}
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: darkTheme.spacing.lg,
        gap: 8,
    },
    title: {
        textAlign: 'center',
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
    
    photoBox: {
        backgroundColor: darkTheme.colors.text.default,
        height: 200,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        borderWidth: 0,
        borderColor: 'transparent',
        marginBottom: 18,
    },

    photo: {
        width: "100%",
        height: "100%",
        borderRadius: 12,
    },

    pickerContainer: {
        borderWidth: 1,
        borderColor: darkTheme.colors.text.default,
        borderRadius: 8,
        backgroundColor: darkTheme.colors.background,
        marginBottom: 14,
    },

    dateBox: {
        padding: 15,
        borderWidth: 1,
        borderColor: darkTheme.colors.inputBorder,
        borderRadius: 8,
        backgroundColor: darkTheme.colors.foreground,
        marginBottom: 14,
    },
    iosPickerContainer: {
        backgroundColor: darkTheme.colors.foreground,
        borderRadius: 12,
        padding: 10,
        marginBottom: 14,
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
    input: {
        borderWidth: 1,
        borderColor: darkTheme.colors.text.default,
        borderRadius: 8,
        padding: 12,
        backgroundColor: darkTheme.colors.background,
        marginBottom: 14,
    },
});
