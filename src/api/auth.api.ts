import axios from 'axios';

const API_URL = 'https://app.sond.com.br/api/v1';

export async function login(email: string, password: string) {
	const response = await axios.post(`${API_URL}/auth`, { email, password });
	return response.data; 
}

export async function refreshToken(refresh_token: string) {
	const response = await axios.post(`${API_URL}/auth/refresh`, { refresh_token });
    console.log("REFRESH", response.data);
    
	return response.data;
}

export async function getUser(token: string) {
	const response = await axios.get(`${API_URL}/user`, {
		headers: { Authorization: `Bearer ${token}` }
	});
	return response.data;
}
