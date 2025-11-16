import axios from "axios";

/* 
    if api network error, change localhost to your local ip address
    const BASE_URL = 'http://192.168.x.x:3001';
*/
const BASE_URL = 'http://localhost:3001';


export const axiosInstace = axios.create({
        baseURL: BASE_URL,
        headers: {
                'Content-Type': 'application/json'
        }
});

// Interceptor para injetar Authorization
import * as SecureStore from 'expo-secure-store';
axiosInstace.interceptors.request.use(
    async (config) => {
        const token = await SecureStore.getItemAsync('token');
        if (token) {
            config.headers = config.headers || {};
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstace.interceptors.response.use(async (response) => {

    return response;
}, (error) => {
    return Promise.reject(error);
});