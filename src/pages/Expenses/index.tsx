import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import * as Battery from "expo-battery";
import NetInfo from "@react-native-community/netinfo";

import { darkTheme } from "@/theme";
import { uploadExpensePhoto } from "@/api/expenses.api";
import { ExpensePhotoUploadDTO } from "@/types/expense";

export default function Expenses() {
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permissão necessária", "Autorize o acesso à câmera.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled && result.assets?.length > 0) {
      setImage(result.assets[0]);
    }
  };

  const handleSubmit = async () => {
    if (!image || !amount) {
      Alert.alert("Atenção", "Preencha o valor e tire a foto.");
      return;
    }

    setLoading(true);
    try {
      const location = await Location.getCurrentPositionAsync({});
      const battery = await Battery.getBatteryLevelAsync();
      const netInfo = await NetInfo.fetch();

      const data: ExpensePhotoUploadDTO = {
        amount: parseFloat(amount),
        photo: image,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        battery_level: Math.round(battery * 100),
        network_type: netInfo.type,
        upload_date: new Date().toISOString(),
        expense_type: "generic",      // backend exige
        expense_date: new Date().toISOString().slice(0, 10),
      };

      await uploadExpensePhoto(data);

      Alert.alert("Sucesso", "Foto enviada com sucesso!");
      setAmount("");
      setImage(null);

    } catch (e) {
      Alert.alert("Erro", "Não foi possível enviar a foto.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Registrar Despesa</Text>

      {/* Botão da Câmera */}
      <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image.uri }} style={styles.preview} />
        ) : (
          <Text style={styles.photoText}>Tirar Foto</Text>
        )}
      </TouchableOpacity>

      {/* Valor */}
      <TextInput
        placeholder="Valor da despesa (R$)"
        placeholderTextColor="#888"
        style={styles.input}
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      {/* Botão Enviar */}
      <TouchableOpacity
        style={[styles.submitButton, loading && { opacity: 0.6 }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitText}>Enviar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.colors.background,
    padding: 24,
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: darkTheme.colors.primary,
    marginTop: 30,
    marginBottom: 40,
  },

  photoButton: {
    width: 200,
    height: 200,
    backgroundColor: "#1c1c1c",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: 26,
  },

  photoText: {
    color: "#777",
    fontSize: 16,
  },

  preview: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
  },

  input: {
    width: "100%",
    height: 50,
    paddingHorizontal: 14,
    fontSize: 16,
    borderRadius: 12,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#333",
    color: "#fff",
  },

  submitButton: {
    width: "100%",
    height: 54,
    backgroundColor: darkTheme.colors.primary,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },

  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
