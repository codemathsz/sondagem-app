import axios from "axios";
import * as SecureStore from 'expo-secure-store';

const BASE_URL = 'https://app.sond.com.br/api/v1';

export const axiosInstace = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const axiosInstaceUpload = axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "multipart/form-data",
    },
    transformRequest: (data) => data,
});